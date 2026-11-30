import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Copy, Check, RefreshCw, FileCode, Zap } from 'lucide-react';
import { codeTemplates } from '../lib/ai-engine';

export default function CodeGenerator() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [displayedCode, setDisplayedCode] = useState(codeTemplates[0].generate());

  const handleSelect = async (index: number) => {
    setSelectedIndex(index);
    setIsGenerating(true);
    setDisplayedCode('');
    
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const code = codeTemplates[index].generate();
    
    // Typewriter effect for code
    let current = '';
    const chunkSize = 5;
    for (let i = 0; i < code.length; i += chunkSize) {
      current += code.slice(i, i + chunkSize);
      setDisplayedCode(current);
      await new Promise(resolve => setTimeout(resolve, 10));
    }
    
    setIsGenerating(false);
  };

  const handleRegenerate = async () => {
    setIsGenerating(true);
    setDisplayedCode('');
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const code = codeTemplates[selectedIndex].generate();
    
    let current = '';
    const chunkSize = 5;
    for (let i = 0; i < code.length; i += chunkSize) {
      current += code.slice(i, i + chunkSize);
      setDisplayedCode(current);
      await new Promise(resolve => setTimeout(resolve, 10));
    }
    
    setIsGenerating(false);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(displayedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Template List */}
      <div className="lg:col-span-1">
        <div className="rounded-2xl bg-gray-900/50 border border-white/10 p-5">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FileCode className="w-5 h-5 text-emerald-400" />
            代码模板
          </h3>
          
          <div className="space-y-2">
            {codeTemplates.map((template, i) => (
              <motion.button
                key={i}
                onClick={() => handleSelect(i)}
                className={`w-full p-3 rounded-xl text-left transition-all ${
                  selectedIndex === i
                    ? 'bg-white/10 border border-emerald-500/30'
                    : 'bg-white/5 border border-white/5 hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Code className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-sm font-medium text-white">{template.name}</span>
                </div>
                <p className="text-xs text-gray-500">{template.description}</p>
                <span className="inline-block mt-1.5 px-2 py-0.5 rounded text-[10px] bg-white/5 text-gray-400">
                  {template.language}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Code Output */}
      <div className="lg:col-span-3">
        <div className="rounded-2xl bg-gray-900/50 border border-white/10 overflow-hidden">
          {/* Code Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-gray-900/80">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-sm text-gray-400">
                {codeTemplates[selectedIndex].name}.ts
              </span>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                onClick={handleRegenerate}
                disabled={isGenerating}
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-400 hover:text-white flex items-center gap-1.5 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isGenerating ? (
                  <RefreshCw className="w-3 h-3 animate-spin" />
                ) : (
                  <Zap className="w-3 h-3" />
                )}
                重新生成
              </motion.button>
              <motion.button
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-400 hover:text-white flex items-center gap-1.5 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-green-400" />
                    已复制
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    复制代码
                  </>
                )}
              </motion.button>
            </div>
          </div>

          {/* Code Content */}
          <div className="p-5 overflow-auto max-h-[500px] bg-gray-950/50">
            <pre className="text-sm leading-relaxed">
              <code className="text-gray-300 font-mono">
                {displayedCode.split('\n').map((line, i) => (
                  <div key={i} className="flex">
                    <span className="w-8 text-right mr-4 text-gray-600 select-none text-xs leading-relaxed">
                      {i + 1}
                    </span>
                    <span className="flex-1">
                      {highlightSyntax(line)}
                    </span>
                  </div>
                ))}
              </code>
            </pre>
            {isGenerating && (
              <motion.span
                className="inline-block w-2 h-4 bg-emerald-400 ml-1"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              />
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-500">
            <span>语言: {codeTemplates[selectedIndex].language}</span>
            <span>{displayedCode.split('\n').length} 行代码</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple syntax highlighting
function highlightSyntax(line: string): JSX.Element {
  const parts: JSX.Element[] = [];
  let remaining = line;
  let key = 0;

  // Keywords
  const keywords = /\b(function|const|let|var|return|if|else|for|while|class|interface|type|import|export|from|async|await|new|try|catch|throw|switch|case|default|break|continue|typeof|instanceof|void|null|undefined|true|false)\b/g;
  // Strings
  const strings = /(['"`])(?:(?!\1).)*\1/g;
  // Comments
  const comments = /(\/\/.*$|\/\*[\s\S]*?\*\/)/g;
  // Numbers
  const numbers = /\b(\d+\.?\d*)\b/g;
  // Types
  const types = /\b(string|number|boolean|any|void|never|unknown|Record|Set|Map|Promise|Array)\b/g;

  // Simple approach: just colorize the whole line based on patterns
  if (remaining.trim().startsWith('//')) {
    return <span key={key} className="text-gray-500 italic">{line}</span>;
  }

  // Process the line with basic highlighting
  const tokens: { start: number; end: number; className: string }[] = [];

  // Find strings
  let match;
  const strRegex = /(['"`])(?:(?!\1).)*\1/g;
  while ((match = strRegex.exec(line)) !== null) {
    tokens.push({ start: match.index, end: match.index + match[0].length, className: 'text-amber-300' });
  }

  // Find keywords
  const kwRegex = /\b(function|const|let|var|return|if|else|for|while|class|interface|type|import|export|from|async|await|new|try|catch|throw|typeof|instanceof|void)\b/g;
  while ((match = kwRegex.exec(line)) !== null) {
    tokens.push({ start: match.index, end: match.index + match[0].length, className: 'text-purple-400' });
  }

  // Find types
  const typeRegex = /\b(string|number|boolean|any|void|never|unknown|Record|Set|Map|Promise|Array)\b/g;
  while ((match = typeRegex.exec(line)) !== null) {
    tokens.push({ start: match.index, end: match.index + match[0].length, className: 'text-cyan-400' });
  }

  // Find numbers
  const numRegex = /\b(\d+\.?\d*)\b/g;
  while ((match = numRegex.exec(line)) !== null) {
    tokens.push({ start: match.index, end: match.index + match[0].length, className: 'text-orange-300' });
  }

  // Sort tokens by start position
  tokens.sort((a, b) => a.start - b.start);

  // Remove overlapping tokens
  const filtered: typeof tokens = [];
  let lastEnd = 0;
  for (const token of tokens) {
    if (token.start >= lastEnd) {
      filtered.push(token);
      lastEnd = token.end;
    }
  }

  // Build the result
  if (filtered.length === 0) {
    return <span>{line}</span>;
  }

  let pos = 0;
  for (const token of filtered) {
    if (token.start > pos) {
      parts.push(<span key={key++}>{line.slice(pos, token.start)}</span>);
    }
    parts.push(
      <span key={key++} className={token.className}>
        {line.slice(token.start, token.end)}
      </span>
    );
    pos = token.end;
  }
  if (pos < line.length) {
    parts.push(<span key={key++}>{line.slice(pos)}</span>);
  }

  return <>{parts}</>;
}
