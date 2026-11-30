import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageSquare, Palette, Code, Brain, Zap } from 'lucide-react';
import TextGenerator from './components/TextGenerator';
import ChatBot from './components/ChatBot';
import ArtGenerator from './components/ArtGenerator';
import CodeGenerator from './components/CodeGenerator';

type Tab = 'chat' | 'text' | 'art' | 'code';

const tabs = [
  { id: 'chat' as Tab, label: 'AI 对话', icon: MessageSquare, desc: '智能聊天助手' },
  { id: 'text' as Tab, label: '文本生成', icon: Sparkles, desc: '创意文本生成' },
  { id: 'art' as Tab, label: '生成艺术', icon: Palette, desc: 'AI 艺术创作' },
  { id: 'code' as Tab, label: '代码生成', icon: Code, desc: '智能代码助手' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('chat');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-xl bg-gray-950/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="relative">
              <Brain className="w-8 h-8 text-purple-400" />
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                GenAI Studio
              </h1>
              <p className="text-xs text-gray-500">生成式AI工作台</p>
            </div>
          </motion.div>
          <motion.div
            className="flex items-center gap-2 text-sm text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Zap className="w-4 h-4 text-yellow-400" />
            <span>模型已就绪</span>
          </motion.div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="max-w-7xl mx-auto px-4 pt-6">
        <div className="flex gap-2 flex-wrap">
          {tabs.map((tab, i) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-5 py-3 rounded-xl flex items-center gap-2 transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-white/10 text-white shadow-lg shadow-purple-500/10'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <tab.icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div
                  className="absolute inset-0 rounded-xl border border-purple-500/30"
                  layoutId="activeTab"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'chat' && <ChatBot />}
            {activeTab === 'text' && <TextGenerator />}
            {activeTab === 'art' && <ArtGenerator />}
            {activeTab === 'code' && <CodeGenerator />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
