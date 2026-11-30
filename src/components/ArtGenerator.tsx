import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Palette, RefreshCw, Download, Sparkles } from 'lucide-react';

type ArtStyle = 'particles' | 'waves' | 'fractal' | 'nebula' | 'geometric';

const styles = [
  { id: 'particles' as ArtStyle, label: '粒子流', color: 'from-purple-500 to-pink-500' },
  { id: 'waves' as ArtStyle, label: '波浪', color: 'from-cyan-500 to-blue-500' },
  { id: 'fractal' as ArtStyle, label: '分形', color: 'from-amber-500 to-red-500' },
  { id: 'nebula' as ArtStyle, label: '星云', color: 'from-violet-500 to-indigo-500' },
  { id: 'geometric' as ArtStyle, label: '几何', color: 'from-emerald-500 to-teal-500' },
];

function drawParticles(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#0a0a0f';
  ctx.fillRect(0, 0, w, h);
  
  const particles = 200;
  for (let i = 0; i < particles; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const size = Math.random() * 3 + 0.5;
    const hue = Math.random() * 60 + 260; // purple to pink
    const alpha = Math.random() * 0.8 + 0.2;
    
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${hue}, 80%, 60%, ${alpha})`;
    ctx.fill();
    
    // Draw connections
    for (let j = 0; j < 3; j++) {
      const tx = x + (Math.random() - 0.5) * 100;
      const ty = y + (Math.random() - 0.5) * 100;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(tx, ty);
      ctx.strokeStyle = `hsla(${hue}, 60%, 50%, ${alpha * 0.2})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
  }
}

function drawWaves(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#050510';
  ctx.fillRect(0, 0, w, h);
  
  const layers = 8;
  for (let layer = 0; layer < layers; layer++) {
    const hue = 180 + layer * 20;
    const amplitude = 30 + layer * 10;
    const frequency = 0.005 + Math.random() * 0.005;
    const offset = Math.random() * Math.PI * 2;
    const yBase = h * 0.3 + layer * (h * 0.08);
    
    ctx.beginPath();
    ctx.moveTo(0, h);
    
    for (let x = 0; x <= w; x += 2) {
      const y = yBase + 
        Math.sin(x * frequency + offset) * amplitude +
        Math.sin(x * frequency * 2 + offset * 1.5) * (amplitude * 0.5);
      ctx.lineTo(x, y);
    }
    
    ctx.lineTo(w, h);
    ctx.closePath();
    
    const gradient = ctx.createLinearGradient(0, yBase - amplitude, 0, h);
    gradient.addColorStop(0, `hsla(${hue}, 70%, 50%, 0.3)`);
    gradient.addColorStop(1, `hsla(${hue}, 70%, 30%, 0.05)`);
    ctx.fillStyle = gradient;
    ctx.fill();
  }
}

function drawFractal(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#0a0505';
  ctx.fillRect(0, 0, w, h);
  
  const iterations = 50000;
  let x = 0;
  let y = 0;
  
  const centerX = w / 2;
  const centerY = h / 2;
  const scale = Math.min(w, h) / 8;
  
  for (let i = 0; i < iterations; i++) {
    const newX = y * Math.sign(x) + Math.sin(i * 0.001) * 0.5;
    const newY = Math.sin(x * 0.5) * Math.cos(y * 0.3) + Math.cos(i * 0.002);
    x = newX;
    y = newY;
    
    const px = centerX + x * scale;
    const py = centerY + y * scale;
    const hue = (i / iterations) * 60 + 10; // warm colors
    const alpha = 0.02 + (i / iterations) * 0.05;
    
    ctx.beginPath();
    ctx.arc(px, py, 1, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${hue}, 90%, 55%, ${alpha})`;
    ctx.fill();
  }
}

function drawNebula(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#05050f';
  ctx.fillRect(0, 0, w, h);
  
  // Draw stars
  for (let i = 0; i < 300; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const size = Math.random() * 1.5;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.8})`;
    ctx.fill();
  }
  
  // Draw nebula clouds
  const clouds = 15;
  for (let c = 0; c < clouds; c++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const radius = Math.random() * 150 + 50;
    const hue = Math.random() * 60 + 250; // purple-blue range
    
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    gradient.addColorStop(0, `hsla(${hue}, 80%, 50%, 0.15)`);
    gradient.addColorStop(0.5, `hsla(${hue + 20}, 70%, 40%, 0.05)`);
    gradient.addColorStop(1, 'transparent');
    
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
  }
  
  // Bright center stars
  for (let i = 0; i < 10; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, 5);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
    gradient.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
  }
}

function drawGeometric(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#050a0a';
  ctx.fillRect(0, 0, w, h);
  
  const shapes = 30;
  for (let i = 0; i < shapes; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const size = Math.random() * 80 + 20;
    const sides = Math.floor(Math.random() * 4) + 3; // 3-6 sides
    const rotation = Math.random() * Math.PI * 2;
    const hue = Math.random() * 60 + 140; // green-teal range
    const alpha = Math.random() * 0.3 + 0.05;
    
    ctx.beginPath();
    for (let s = 0; s <= sides; s++) {
      const angle = (s / sides) * Math.PI * 2 + rotation;
      const x = cx + Math.cos(angle) * size;
      const y = cy + Math.sin(angle) * size;
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    
    if (Math.random() > 0.5) {
      ctx.strokeStyle = `hsla(${hue}, 70%, 50%, ${alpha + 0.2})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else {
      ctx.fillStyle = `hsla(${hue}, 60%, 40%, ${alpha})`;
      ctx.fill();
    }
  }
  
  // Add grid lines
  ctx.strokeStyle = 'rgba(100, 200, 180, 0.05)';
  ctx.lineWidth = 0.5;
  for (let x = 0; x < w; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
}

export default function ArtGenerator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [style, setStyle] = useState<ArtStyle>('nebula');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateArt = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    setIsGenerating(true);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const w = canvas.width;
    const h = canvas.height;
    
    setTimeout(() => {
      switch (style) {
        case 'particles': drawParticles(ctx, w, h); break;
        case 'waves': drawWaves(ctx, w, h); break;
        case 'fractal': drawFractal(ctx, w, h); break;
        case 'nebula': drawNebula(ctx, w, h); break;
        case 'geometric': drawGeometric(ctx, w, h); break;
      }
      setIsGenerating(false);
    }, 100);
  }, [style]);

  useEffect(() => {
    generateArt();
  }, [generateArt]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const link = document.createElement('a');
    link.download = `genai-art-${style}-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Controls */}
      <div className="lg:col-span-1 space-y-4">
        <div className="rounded-2xl bg-gray-900/50 border border-white/10 p-5">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Palette className="w-5 h-5 text-pink-400" />
            艺术风格
          </h3>
          
          <div className="space-y-2">
            {styles.map((s) => (
              <motion.button
                key={s.id}
                onClick={() => setStyle(s.id)}
                className={`w-full p-3 rounded-xl flex items-center gap-3 transition-all ${
                  style === s.id
                    ? 'bg-white/10 border border-purple-500/30'
                    : 'bg-white/5 border border-white/5 hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center`}>
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm">{s.label}</span>
              </motion.button>
            ))}
          </div>

          <motion.button
            onClick={generateArt}
            disabled={isGenerating}
            className="w-full mt-4 px-4 py-3 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 disabled:opacity-50 font-medium flex items-center justify-center gap-2 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                创作中...
              </>
            ) : (
              <>
                <Palette className="w-4 h-4" />
                生成新作品
              </>
            )}
          </motion.button>

          <motion.button
            onClick={handleDownload}
            className="w-full mt-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 font-medium flex items-center justify-center gap-2 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Download className="w-4 h-4" />
            下载作品
          </motion.button>
        </div>

        <div className="rounded-2xl bg-gray-900/50 border border-white/10 p-5">
          <h3 className="text-sm font-semibold text-gray-400 mb-2">关于生成艺术</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            每件作品都通过算法实时生成，使用随机种子和参数化设计。每次点击都会产生独特的视觉效果，融合了数学之美与艺术创意。
          </p>
        </div>
      </div>

      {/* Canvas */}
      <div className="lg:col-span-2">
        <div className="rounded-2xl bg-gray-900/50 border border-white/10 p-4">
          <div className="relative rounded-xl overflow-hidden bg-black aspect-[4/3]">
            <canvas
              ref={canvasRef}
              width={800}
              height={600}
              className="w-full h-full"
            />
            {isGenerating && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <RefreshCw className="w-8 h-8 text-white animate-spin" />
              </motion.div>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
            <span>分辨率: 800 × 600</span>
            <span>风格: {styles.find(s => s.id === style)?.label}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
