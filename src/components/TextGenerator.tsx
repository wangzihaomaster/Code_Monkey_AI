import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RefreshCw, Copy, Check, BookOpen, Feather, Scroll } from 'lucide-react';
import { generateText } from '../lib/ai-engine';

type TextType = 'story' | 'poem' | 'essay';

const textTypes = [
  { id: 'story' as TextType, label: '故事', icon: BookOpen, color: 'from-purple-500 to-pink-500' },
  { id: 'poem' as TextType, label: '诗歌', icon: Feather, color: 'from-cyan-500 to-blue-500' },
  { id: 'essay' as TextType, label: '散文', icon: Scroll, color: 'from-amber-500 to-orange-500' },
];

export default function TextGenerator() {
  const [textType, setTextType] = useState<TextType>('story');
  const [generatedText, setGeneratedText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGeneratedText('');
    
    // Simulate generation delay with typewriter effect
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const text = generateText(textType);
    setHistory(prev => [text, ...prev].slice(0, 10));
    
    // Typewriter effect
    let currentText = '';
    for (let i = 0; i < text.length; i++) {
      currentText += text[i];
      setGeneratedText(currentText);
      await new Promise(resolve => setTimeout(resolve, 30));
    }
    
    setIsGenerating(false);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Controls */}
      <div className="lg:col-span-1 space-y-4">
        <div className="rounded-2xl bg-gray-900/50 border border-white/10 p-5">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            生成设置
          </h3>
          
          <div className="space-y-3">
            <label className="text-sm text-gray-400">文本类型</label>
            <div className="grid grid-cols-3 gap-2">
              {textTypes.map((type) => (
                <motion.button
                  key={type.id}
                  onClick={() => setTextType(type.id)}
                  className={`p-3 rounded-xl flex flex-col items-center gap-2 transition-all ${
                    textType === type.id
                      ? 'bg-white/10 border border-purple-500/30'
                      : 'bg-white/5 border border-white/5 hover:bg-white/10'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${type.color} flex items-center justify-center`}>
                    <type.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs">{type.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          <motion.button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full mt-6 px-4 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 font-medium flex items-center justify-center gap-2 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                生成中...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                开始生成
              </>
            )}
          </motion.button>
        </div>

        {/* History */}
        {history.length > 0 && (
          <div className="rounded-2xl bg-gray-900/50 border border-white/10 p-5">
            <h3 className="text-sm font-semibold text-gray-400 mb-3">生成历史</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {history.map((item, i) => (
                <motion.button
                  key={i}
                  onClick={() => setGeneratedText(item)}
                  className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gray-400 truncate transition-all"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {item.slice(0, 50)}...
                </motion.button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Output */}
      <div className="lg:col-span-2">
        <div className="rounded-2xl bg-gray-900/50 border border-white/10 p-6 min-h-[400px] flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              生成结果
            </h3>
            {generatedText && (
              <motion.button
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-400 hover:text-white flex items-center gap-1.5 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    已复制
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    复制
                  </>
                )}
              </motion.button>
            )}
          </div>

          <div className="flex-1 rounded-xl bg-gray-950/50 border border-white/5 p-5 overflow-y-auto">
            {generatedText ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="prose prose-invert max-w-none"
              >
                {generatedText.split('\n').map((line, i) => (
                  <p key={i} className="text-gray-300 leading-relaxed mb-2">
                    {line}
                  </p>
                ))}
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
                <Sparkles className="w-12 h-12 mb-3 opacity-30" />
                <p>点击"开始生成"来创作独特的文本</p>
                <p className="text-sm mt-1">每次生成都是独一无二的</p>
              </div>
            )}
          </div>

          {/* Stats */}
          {generatedText && (
            <motion.div
              className="mt-4 flex gap-4 text-xs text-gray-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <span>字数: {generatedText.length}</span>
              <span>行数: {generatedText.split('\n').length}</span>
              <span>类型: {textTypes.find(t => t.id === textType)?.label}</span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
