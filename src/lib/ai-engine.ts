// Simple Markov Chain text generator
export class MarkovChain {
  private chain: Map<string, string[]> = new Map();

  constructor(text: string, order: number = 2) {
    this.buildChain(text, order);
  }

  private buildChain(text: string, order: number) {
    const words = text.split(/\s+/);
    for (let i = 0; i < words.length - order; i++) {
      const key = words.slice(i, i + order).join(' ');
      const next = words[i + order];
      if (!this.chain.has(key)) {
        this.chain.set(key, []);
      }
      this.chain.get(key)!.push(next);
    }
  }

  generate(maxWords: number = 50): string {
    const keys = Array.from(this.chain.keys());
    if (keys.length === 0) return '';
    
    let currentKey = keys[Math.floor(Math.random() * keys.length)];
    const result = currentKey.split(' ');
    
    for (let i = 0; i < maxWords; i++) {
      const options = this.chain.get(currentKey);
      if (!options || options.length === 0) break;
      
      const next = options[Math.floor(Math.random() * options.length)];
      result.push(next);
      
      const words = currentKey.split(' ');
      words.shift();
      words.push(next);
      currentKey = words.join(' ');
    }
    
    return result.join(' ');
  }
}

// Template-based text generator
const templates = {
  story: [
    "在{place}的深处，{character}发现了一个{adjective}的{object}。",
    "这个{object}散发着{color}色的光芒，仿佛在诉说着{time}的故事。",
    "{character}伸出手，轻轻触碰了它。刹那间，{place}开始{action}。",
    "一道{adjective}的光芒从天而降，{character}感到一股{feeling}涌上心头。",
    "从此以后，{character}的生活永远地改变了。",
  ],
  poem: [
    "{time}的风，轻轻吹过{place}",
    "带来了{adjective}的{object}和{color}色的梦",
    "{character}站在{place}的边缘",
    "望着远方{adjective}的天际线",
    "心中充满了对{object}的渴望",
    "就像{time}里最{adjective}的那颗星",
    "照亮了{character}前行的路",
  ],
  essay: [
    "在当今{adjective}的时代，{object}已经成为人们生活中不可或缺的一部分。",
    "从{time}开始，{character}就一直在思考这个问题。",
    "在{place}的每一个角落，都能感受到{feeling}的存在。",
    "正如{character}所说：\u201C{object}不仅仅是{object}，它更是一种{feeling}。\u201D",
    "当我们回顾{time}的历程，不难发现{adjective}的变化正在悄然发生。",
    "未来，{place}将会变得更加{adjective}，而{character}将继续探索{object}的奥秘。",
  ],
};

const fillers = {
  place: ['森林', '城市', '海洋', '山脉', '星空', '花园', '古堡', '沙漠', '峡谷', '云端'],
  character: ['旅行者', '诗人', '少年', '少女', '智者', '勇士', '画家', '音乐家', '梦想家', '探索者'],
  adjective: ['神秘', '美丽', '壮观', '奇幻', '宁静', '绚烂', '深邃', '温暖', '璀璨', '梦幻'],
  object: ['秘密', '宝藏', '光芒', '旋律', '记忆', '钥匙', '镜子', '翅膀', '宝石', '卷轴'],
  color: ['金色', '银色', '蓝色', '紫色', '翡翠', '琥珀', '玫瑰', '月白', '星蓝', '暮紫'],
  time: ['黎明', '黄昏', '午夜', '清晨', '春日', '秋夜', '夏末', '冬晨', '永恒', '瞬间'],
  action: ['震动', '发光', '歌唱', '飞舞', '绽放', '流淌', '旋转', '闪烁', '呼吸', '苏醒'],
  feeling: ['温暖', '力量', '希望', '勇气', '灵感', '感动', '喜悦', '平静', '激情', '敬畏'],
};

export function generateText(type: keyof typeof templates, count: number = 1): string {
  const template = templates[type];
  const results: string[] = [];
  
  for (let c = 0; c < count; c++) {
    const lines = template.map(line => {
      return line.replace(/\{(\w+)\}/g, (_, key) => {
        const options = fillers[key as keyof typeof fillers] || ['未知'];
        return options[Math.floor(Math.random() * options.length)];
      });
    });
    results.push(lines.join('\n'));
  }
  
  return results.join('\n\n---\n\n');
}

// Chat response generator
interface ChatResponse {
  keywords: string[];
  responses: string[];
}

const chatPatterns: ChatResponse[] = [
  {
    keywords: ['你好', 'hello', 'hi', '嗨'],
    responses: [
      '你好！我是 GenAI 助手，很高兴见到你。有什么我可以帮助你的吗？ 🤖',
      '嗨！今天想聊些什么呢？我可以帮你写作、编程、或者只是闲聊。✨',
      '你好呀！作为一个生成式AI，我随时准备好为你服务。请问有什么需要？🌟',
    ],
  },
  {
    keywords: ['你是谁', '你是什么', '介绍'],
    responses: [
      '我是 GenAI Studio 中的智能助手，基于生成式AI技术构建。我可以进行对话、生成文本、创作艺术和编写代码。虽然我运行在浏览器中，但我会尽力提供有帮助的回答！',
      '我是一个生成式AI演示系统。我使用马尔可夫链、模板系统和模式匹配来生成响应。虽然不如大型语言模型那样强大，但我展示了生成式AI的核心概念。',
    ],
  },
  {
    keywords: ['写', '文章', '故事', '创作'],
    responses: [
      '当然可以！你可以切换到"文本生成"标签，那里有专门的文本生成引擎。你可以选择故事、诗歌或散文类型，我会为你创作独特的内容。📝',
      '写作是我的强项之一！试试文本生成功能，我可以帮你创作故事、诗歌和散文。每次生成都是独一无二的哦！',
    ],
  },
  {
    keywords: ['代码', '编程', '程序', '开发'],
    responses: [
      '编程相关的问题？切换到"代码生成"标签，我可以帮你生成各种代码片段！支持多种编程语言和场景。💻',
      '作为AI助手，我理解编程的重要性。试试代码生成功能，选择你需要的场景，我会为你生成相应的代码模板。',
    ],
  },
  {
    keywords: ['艺术', '画', '图', '创作'],
    responses: [
      '生成艺术是我的特色功能之一！切换到"生成艺术"标签，你可以看到算法生成的独特艺术作品。每次点击都会产生不同的视觉效果！🎨',
      '艺术创作需要灵感，而算法可以提供无限的创意组合。试试生成艺术功能，体验算法之美！',
    ],
  },
  {
    keywords: ['AI', '人工智能', '机器学习', '深度学习'],
    responses: [
      '人工智能是一个令人兴奋的领域！生成式AI是其中的重要分支，包括文本生成（如GPT）、图像生成（如DALL-E）和音乐生成等。本应用展示了这些概念的简化版本。',
      '作为生成式AI的一个实例，我使用了几种技术：马尔可夫链用于文本生成、参数化算法用于艺术创作、模式匹配用于对话理解。这些都是生成式AI的基础技术。',
      'AI的发展日新月异。从最早的规则系统到现在的深度学习模型，生成式AI正在改变我们创作和思考的方式。本应用是对这些技术的一个有趣演示。',
    ],
  },
  {
    keywords: ['谢谢', '感谢', 'thanks'],
    responses: [
      '不客气！如果还有其他问题，随时问我。😊',
      '很高兴能帮到你！还有什么需要我做的吗？✨',
      '随时为你服务！希望我的回答对你有帮助。🌟',
    ],
  },
  {
    keywords: ['天气', '时间', '日期'],
    responses: [
      '作为一个运行在浏览器中的AI，我无法获取实时信息。但我可以告诉你，每一天都是创造的好时机！🌈',
      '我暂时无法查询实时数据，但我可以帮你生成关于天气的创意文本，或者聊聊其他有趣的话题！',
    ],
  },
];

const defaultResponses = [
  '这是一个有趣的话题！让我想想... 作为生成式AI，我会基于模式匹配来回应。你能告诉我更多关于你的想法吗？🤔',
  '我理解你的问题。虽然我的知识库有限，但我会尽力提供有帮助的回答。你可以尝试切换到其他功能模块，看看能否找到你需要的。💡',
  '感谢你的提问！生成式AI的魅力在于能够从有限的数据中创造无限的可能。你想深入了解哪个方面呢？✨',
  '有趣！让我用生成式的方式来回应你。每一个对话都是独特的，就像生成式AI创造的每一件作品一样。🎭',
  '我注意到了你的输入。作为AI助手，我鼓励你探索这个应用的各种功能——文本生成、艺术创作和代码生成都值得一试！🚀',
  '这是一个值得深思的问题。在我的世界里，每个输入都会激发新的输出，就像 creativity 的无限循环。继续提问吧！💫',
];

export function generateChatResponse(input: string): string {
  const lowerInput = input.toLowerCase();
  
  for (const pattern of chatPatterns) {
    if (pattern.keywords.some(kw => lowerInput.includes(kw))) {
      return pattern.responses[Math.floor(Math.random() * pattern.responses.length)];
    }
  }
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Code generation templates
interface CodeTemplate {
  name: string;
  language: string;
  description: string;
  generate: () => string;
}

export const codeTemplates: CodeTemplate[] = [
  {
    name: '快速排序',
    language: 'typescript',
    description: '经典的快速排序算法实现',
    generate: () => `function quickSort(arr: number[]): number[] {
  if (arr.length <= 1) return arr;
  
  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);
  
  return [...quickSort(left), ...middle, ...quickSort(right)];
}

// 使用示例
const unsorted = [64, 34, 25, 12, 22, 11, 90];
console.log(quickSort(unsorted));
// 输出: [11, 12, 22, 25, 34, 64, 90]`,
  },
  {
    name: 'React 自定义 Hook',
    language: 'typescript',
    description: 'useLocalStorage 自定义Hook',
    generate: () => `import { useState, useEffect } from 'react';

function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue] as const;
}

// 使用示例
function App() {
  const [name, setName] = useLocalStorage('name', 'World');
  
  return (
    <div>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <h1>Hello, {name}!</h1>
    </div>
  );
}`,
  },
  {
    name: 'API 请求封装',
    language: 'typescript',
    description: '通用 API 请求工具类',
    generate: () => `interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  body?: unknown;
  timeout?: number;
}

interface ApiResponse<T> {
  data: T;
  status: number;
  ok: boolean;
}

class ApiClient {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    };
  }

  async request<T>(endpoint: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
    const { method = 'GET', headers = {}, body, timeout = 10000 } = options;
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(\`\${this.baseUrl}\${endpoint}\`, {
        method,
        headers: { ...this.defaultHeaders, ...headers },
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      const data = await response.json() as T;
      return { data, status: response.status, ok: response.ok };
    } finally {
      clearTimeout(timeoutId);
    }
  }

  get<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  post<T>(endpoint: string, body: unknown) {
    return this.request<T>(endpoint, { method: 'POST', body });
  }
}

// 使用示例
const api = new ApiClient('https://api.example.com');
const users = await api.get<User[]>('/users');`,
  },
  {
    name: '事件总线',
    language: 'typescript',
    description: '发布-订阅模式的事件系统',
    generate: () => `type EventHandler<T = any> = (data: T) => void;

class EventBus {
  private handlers: Map<string, Set<EventHandler>> = new Map();

  on<T = any>(event: string, handler: EventHandler<T>): () => void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set());
    }
    this.handlers.get(event)!.add(handler);
    
    // 返回取消订阅函数
    return () => this.off(event, handler);
  }

  off<T = any>(event: string, handler: EventHandler<T>): void {
    this.handlers.get(event)?.delete(handler);
  }

  emit<T = any>(event: string, data: T): void {
    this.handlers.get(event)?.forEach(handler => {
      try {
        handler(data);
      } catch (error) {
        console.error(\`Error in event handler for "\${event}":\`, error);
      }
    });
  }

  once<T = any>(event: string, handler: EventHandler<T>): void {
    const wrapper: EventHandler<T> = (data) => {
      handler(data);
      this.off(event, wrapper);
    };
    this.on(event, wrapper);
  }

  clear(event?: string): void {
    if (event) {
      this.handlers.delete(event);
    } else {
      this.handlers.clear();
    }
  }
}

// 使用示例
const bus = new EventBus();

const unsubscribe = bus.on<string>('message', (text) => {
  console.log('Received:', text);
});

bus.emit('message', 'Hello, World!');
unsubscribe();`,
  },
  {
    name: '防抖节流',
    language: 'typescript',
    description: '常用的函数节流和防抖工具',
    generate: () => `// 防抖函数 - 延迟执行，重复触发会重新计时
function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  
  return function (...args: Parameters<T>) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

// 节流函数 - 固定间隔执行一次
function throttle<T extends (...args: any[]) => any>(
  fn: T,
  interval: number
): (...args: Parameters<T>) => void {
  let lastTime = 0;
  
  return function (...args: Parameters<T>) {
    const now = Date.now();
    if (now - lastTime >= interval) {
      lastTime = now;
      fn(...args);
    }
  };
}

// 使用示例
const handleSearch = debounce((query: string) => {
  console.log('Searching for:', query);
  // 发起API请求
}, 300);

const handleScroll = throttle(() => {
  console.log('Scroll position:', window.scrollY);
  // 更新UI
}, 100);

// 绑定事件
input.addEventListener('input', (e) => {
  handleSearch((e.target as HTMLInputElement).value);
});

window.addEventListener('scroll', handleScroll);`,
  },
  {
    name: '状态管理',
    language: 'typescript',
    description: '轻量级响应式状态管理',
    generate: () => `type Listener<T> = (state: T) => void;

class Store<T extends Record<string, any>> {
  private state: T;
  private listeners: Set<Listener<T>> = new Set();

  constructor(initialState: T) {
    this.state = new Proxy(initialState, {
      set: (target, key: string, value) => {
        target[key as keyof T] = value;
        this.notify();
        return true;
      }
    }) as T;
  }

  getState(): T {
    return this.state;
  }

  setState(partial: Partial<T>): void {
    Object.assign(this.state, partial);
  }

  subscribe(listener: Listener<T>): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    this.listeners.forEach(listener => listener(this.state));
  }
}

// 使用示例
interface AppState {
  count: number;
  user: string | null;
  theme: 'light' | 'dark';
}

const store = new Store<AppState>({
  count: 0,
  user: null,
  theme: 'dark',
});

// 订阅状态变化
store.subscribe((state) => {
  console.log('State updated:', state);
});

// 更新状态
store.setState({ count: 1 });
store.setState({ user: 'Alice', theme: 'light' });

console.log(store.getState()); // { count: 1, user: 'Alice', theme: 'light' }`,
  },
];

export function generateCode(index: number): string {
  const template = codeTemplates[index % codeTemplates.length];
  return template.generate();
}
