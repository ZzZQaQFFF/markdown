import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { 
  Copy, 
  Download, 
  FileText, 
  Eye, 
  EyeOff,
  Maximize2,
  Minimize2,
  Undo,
  Redo,
  Bold,
  Italic,
  Code,
  List,
  ListOrdered,
  Quote,
  Link,
  Image,
  Heading,
  Table,
  Save,
  Settings,
  Moon,
  Sun,
  Palette
} from 'lucide-react';
import { toast } from 'sonner';
import 'highlight.js/styles/github-dark.css';

interface MarkdownEditorProps {
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
}

const defaultMarkdown = `# 欢迎使用现代化 Markdown 编辑器

## ✨ 功能特色

这是一个功能强大的现代化 Markdown 编辑器，提供：

- 🎯 **实时预览** - 所见即所得的编辑体验
- 🎨 **语法高亮** - 支持多种编程语言的代码高亮
- 🛠️ **丰富工具栏** - 快速插入常用 Markdown 语法
- 📱 **响应式设计** - 完美适配各种设备
- 🌙 **深色模式** - 保护您的眼睛
- 💾 **本地存储** - 自动保存您的工作

## 🚀 快速开始

### 文本格式化

使用简单的符号来格式化文本：

**粗体文本** 使用双星号
*斜体文本* 使用单星号
~~删除线~~ 使用双波浪线
\`行内代码\` 使用反引号

### 代码块

支持多种编程语言的语法高亮：

\`\`\`javascript
// JavaScript 示例
function greet(name) {
  console.log(\`Hello, \${name}!\`);
  return "Welcome to Markdown Editor";
}

greet("World");
\`\`\`

\`\`\`python
# Python 示例
def calculate_sum(a, b):
    \"\"\"计算两个数的和\"\"\"
    return a + b

result = calculate_sum(10, 20)
print(f\"结果是: {result}")
\`\`\`

## 📋 列表和表格

### 无序列表

- 第一项
- 第二项
  - 子项 A
  - 子项 B
- 第三项

### 有序列表

1. 首先准备材料
2. 然后按照步骤操作
3. 最后检查结果

### 表格

| 功能特性 | 支持状态 | 备注说明 |
|:---------|:---------|:---------|
| 实时预览 | ✅ 支持 | 即时显示效果 |
| 语法高亮 | ✅ 支持 | 多语言支持 |
| 工具栏 | ✅ 支持 | 快速操作 |
| 深色模式 | ✅ 支持 | 护眼模式 |

## 📝 高级功能

### 引用和链接

> 这是一个引用块，可以用来突出显示重要信息或引用他人的话。
> 
> Markdown 让文档编写变得简单而优雅。

[点击访问示例网站](https://example.com)

### 图片插入

\![图片描述](https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=现代化markdown编辑器界面，简洁设计，实时预览，代码高亮&image_size=landscape_16_9)

---

**开始编辑吧！** 左侧编辑，右侧实时预览，享受流畅的写作体验。
`;

export default function MarkdownEditor({ 
  defaultValue = defaultMarkdown, 
  onChange,
  className = ''
}: MarkdownEditorProps) {
  const [markdown, setMarkdown] = useState(defaultValue);
  const [fileName, setFileName] = useState('document');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [history, setHistory] = useState<string[]>([defaultValue]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [editorHeight, setEditorHeight] = useState<string | number>('auto');

  // 主题切换
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // 本地存储
  useEffect(() => {
    const saved = localStorage.getItem('markdown-content');
    if (saved) {
      setMarkdown(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('markdown-content', markdown);
    if (onChange) {
      onChange(markdown);
    }
  }, [markdown, onChange]);

  useEffect(() => {
    if (!textareaRef.current) return;
    const ta = textareaRef.current;
    ta.style.height = 'auto';
    ta.style.height = `${ta.scrollHeight}px`;
    setEditorHeight(ta.style.height);
  }, [markdown]);

  // 历史记录管理
  const addToHistory = (newContent: string) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newContent);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setMarkdown(newValue);
    addToHistory(newValue);
  };

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setMarkdown(history[historyIndex - 1]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setMarkdown(history[historyIndex + 1]);
    }
  };

  // 工具栏功能
  const insertText = (before: string, after: string = '') => {
    if (!textareaRef.current) return;
    
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = markdown.substring(start, end);
    const newText = markdown.substring(0, start) + before + selectedText + after + markdown.substring(end);
    
    setMarkdown(newText);
    addToHistory(newText);
    
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + selectedText.length);
    }, 0);
  };

  const insertLink = () => {
    const url = prompt('请输入链接地址:');
    if (url) {
      const text = prompt('请输入链接文本:');
      insertText(`[${text || '链接文本'}](${url})`);
    }
  };

  const insertImage = () => {
    const url = prompt('请输入图片地址:');
    if (url) {
      const alt = prompt('请输入图片描述:');
      insertText(`![${alt || '图片描述'}](${url})`);
    }
  };

  // 文件操作
  const handleCopy = () => {
    navigator.clipboard.writeText(markdown);
    toast.success('已复制到剪贴板');
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Markdown 文件已下载');
  };

  const handleExportHtml = () => {
    const previewElement = document.querySelector('.markdown-preview');
    if (previewElement) {
      const htmlContent = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${fileName}</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.8;
            max-width: 800px;
            margin: 0 auto;
            padding: 2rem;
            color: #333;
        }
        h1, h2, h3 { margin-top: 1.5rem; margin-bottom: 1rem; }
        code {
            background-color: #f5f5f5;
            padding: 0.125rem 0.375rem;
            border-radius: 0.25rem;
            font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
        }
        pre {
            background-color: #f5f5f5;
            padding: 1rem;
            border-radius: 0.5rem;
            overflow-x: auto;
        }
        pre code { background-color: transparent; padding: 0; }
        blockquote {
            border-left: 4px solid #1E90FF;
            padding-left: 1rem;
            margin-left: 0;
            color: #666;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 1rem 0;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 0.5rem;
            text-align: left;
        }
        th { background-color: #f5f5f5; }
    </style>
</head>
<body>
${previewElement.innerHTML}
</body>
</html>`;
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${fileName}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('HTML 文件已下载');
    }
  };

  const ToolButton = ({ icon: Icon, onClick, tooltip, disabled = false }: any) => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClick}
            disabled={disabled}
            className="h-8 w-8 p-0"
          >
            <Icon className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{tooltip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );

  return (
    <div className={`flex h-screen flex-col ${className}`}>
      {/* 顶部工具栏 */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-2">
            <Input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="文件名"
              className="h-8 w-32"
            />
            <span className="text-xs text-muted-foreground">.md</span>
          </div>
          
          <div className="flex items-center gap-1">
            <ToolButton icon={Undo} onClick={undo} tooltip="撤销" disabled={historyIndex === 0} />
            <ToolButton icon={Redo} onClick={redo} tooltip="重做" disabled={historyIndex === history.length - 1} />
            <Separator orientation="vertical" className="mx-1 h-6" />
            
            <ToolButton icon={Bold} onClick={() => insertText('**', '**')} tooltip="粗体" />
            <ToolButton icon={Italic} onClick={() => insertText('*', '*')} tooltip="斜体" />
            <ToolButton icon={Code} onClick={() => insertText('`', '`')} tooltip="行内代码" />
            <Separator orientation="vertical" className="mx-1 h-6" />
            
            <ToolButton icon={Heading} onClick={() => insertText('## ', '')} tooltip="标题" />
            <ToolButton icon={List} onClick={() => insertText('- ', '')} tooltip="无序列表" />
            <ToolButton icon={ListOrdered} onClick={() => insertText('1. ', '')} tooltip="有序列表" />
            <ToolButton icon={Quote} onClick={() => insertText('> ', '')} tooltip="引用" />
            <ToolButton icon={Link} onClick={insertLink} tooltip="链接" />
            <ToolButton icon={Image} onClick={insertImage} tooltip="图片" />
            <ToolButton icon={Table} onClick={() => insertText('\n| 列1 | 列2 |\n|-----|-----|\n| 内容1 | 内容2 |\n', '')} tooltip="表格" />
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="h-8 w-8 p-0"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowPreview(!showPreview)}
              className="h-8 w-8 p-0"
            >
              {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="h-8 w-8 p-0"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </Button>
            
            <Separator orientation="vertical" className="mx-1 h-6" />
            
            <Button variant="outline" size="sm" onClick={handleCopy}>
              <Copy className="mr-2 h-4 w-4" />
              复制
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              下载
            </Button>
            <Button variant="default" size="sm" onClick={handleExportHtml}>
              <FileText className="mr-2 h-4 w-4" />
              导出 HTML
            </Button>
          </div>
        </div>
      </div>

      {/* 编辑区域 */}
      <div className="flex-1 overflow-hidden">
        <div className={`grid h-full ${showPreview ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
          {/* 编辑器 */}
          <Card className="flex h-full flex-col rounded-none border-l-0 border-t-0 border-b-0">
            <div className="border-b bg-muted/50 px-4 py-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium">编辑器</h3>
                <span className="text-xs text-muted-foreground">
                  {markdown.length} 字符
                </span>
              </div>
            </div>
            <ScrollArea className="flex-1">
              <Textarea
                ref={textareaRef}
                value={markdown}
                onChange={handleTextChange}
                placeholder="开始编写您的 Markdown 文档..."
                className="resize-none border-0 bg-transparent p-4 font-mono text-sm leading-relaxed focus-visible:ring-0"
                style={{ height: editorHeight, overflow: 'hidden' }}
              />
            </ScrollArea>
          </Card>

          {/* 预览器 */}
          {showPreview && (
            <Card className="flex h-full flex-col rounded-none border-r-0 border-t-0 border-b-0">
              <div className="border-b bg-muted/50 px-4 py-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium">预览</h3>
                  <span className="text-xs text-muted-foreground">
                    实时渲染
                  </span>
                </div>
              </div>
              <ScrollArea className="flex-1">
                <div className="markdown-preview p-4">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeHighlight, rehypeRaw]}
                    components={{
                      h1: ({ children }) => <h1 className="mb-4 text-3xl font-bold">{children}</h1>,
                      h2: ({ children }) => <h2 className="mb-3 text-2xl font-semibold">{children}</h2>,
                      h3: ({ children }) => <h3 className="mb-2 text-xl font-semibold">{children}</h3>,
                      p: ({ children }) => <p className="mb-4 leading-relaxed">{children}</p>,
                      ul: ({ children }) => <ul className="mb-4 list-disc pl-6">{children}</ul>,
                      ol: ({ children }) => <ol className="mb-4 list-decimal pl-6">{children}</ol>,
                      li: ({ children }) => <li className="mb-1">{children}</li>,
                      blockquote: ({ children }) => (
                        <blockquote className="mb-4 border-l-4 border-primary pl-4 italic text-muted-foreground">
                          {children}
                        </blockquote>
                      ),
                      code: ({ inline, children, ...props }) => (
                        inline ? (
                          <code className="rounded bg-muted px-1 py-0.5 font-mono text-sm" {...props}>
                            {children}
                          </code>
                        ) : (
                          <code {...props}>{children}</code>
                        )
                      ),
                      table: ({ children }) => (
                        <div className="mb-4 overflow-x-auto">
                          <table className="w-full border-collapse border border-border">
                            {children}
                          </table>
                        </div>
                      ),
                      th: ({ children }) => (
                        <th className="border border-border bg-muted px-3 py-2 text-left font-semibold">
                          {children}
                        </th>
                      ),
                      td: ({ children }) => (
                        <td className="border border-border px-3 py-2">{children}</td>
                      ),
                    }}
                  >
                    {markdown}
                  </ReactMarkdown>
                </div>
              </ScrollArea>
            </Card>
          )}
        </div>
      </div>

      {/* 底部状态栏 */}
      <div className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between px-4 py-1 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>行数: {markdown.split('\n').length}</span>
            <span>字数: {markdown.replace(/\s/g, '').length}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>自动保存已启用</span>
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
}