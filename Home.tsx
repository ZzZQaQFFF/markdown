// Markdown 编辑器主组件
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Copy, Download, FileText, Code2 } from 'lucide-react';
import { toast } from 'sonner';
import 'highlight.js/styles/github-dark.css';

const defaultMarkdown = `# 欢迎使用 Markdown 编辑器

## 功能特点

这是一个简洁实用的在线 Markdown 编辑工具，支持：

- ✨ 实时预览
- 🎨 代码语法高亮
- 📝 完整的 Markdown 语法支持
- 💾 导出功能

## 代码示例

### JavaScript 代码

\`\`\`javascript
function greet(name) {
  console.log(\`Hello, \${name}!\`);
  return \`Welcome to Markdown Editor\`;
}

greet('World');
\`\`\`

### Python 代码

\`\`\`python
def calculate_sum(a, b):
    """计算两个数的和"""
    return a + b

result = calculate_sum(10, 20)
print(f"结果是: {result}")
\`\`\`

## 文本格式

你可以使用 **粗体**、*斜体*、~~删除线~~ 等格式。

还可以使用 \`行内代码\` 来突出显示代码片段。

## 引用

> 这是一段引用文本。
> 
> Markdown 让写作变得简单而优雅。

## 列表

### 无序列表

- 第一项
- 第二项
  - 子项 1
  - 子项 2
- 第三项

### 有序列表

1. 首先
2. 其次
3. 最后

## 表格

| 功能 | 支持 | 说明 |
|------|------|------|
| 实时预览 | ✅ | 编辑即时显示 |
| 代码高亮 | ✅ | 多语言支持 |
| 导出功能 | ✅ | 支持多种格式 |

---

开始编辑左侧文本，右侧将实时显示渲染效果！
`;

export default function Home() {
  const [markdown, setMarkdown] = useState(defaultMarkdown);
  const [fileName, setFileName] = useState('document');

  // 复制文本到剪贴板
  const handleCopy = () => {
    navigator.clipboard.writeText(markdown);
    toast.success('已复制到剪贴板');
  };

  // 下载 Markdown 文件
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

  // 导出 HTML 文件
  const handleExportHtml = () => {
    const previewElement = document.querySelector('.markdown-preview');
    if (previewElement) {
      const htmlContent = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Markdown 导出</title>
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

  return (
    <div className="min-h-screen bg-background">
      {/* 工具栏 */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Markdown 编辑器</h1>
                <p className="mt-2 text-muted-foreground">
                  简洁实用的在线 Markdown 编辑工具，支持实时预览和代码高亮
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2">
                  <Input
                    type="text"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    placeholder="文件名"
                    className="w-32 xl:w-40"
                  />
                  <span className="text-sm text-muted-foreground">.md / .html</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={handleCopy} variant="outline" size="sm">
                    <Copy className="mr-2 h-4 w-4" />
                    复制文本
                  </Button>
                  <Button onClick={handleDownload} variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    下载 MD
                  </Button>
                  <Button onClick={handleExportHtml} variant="default" size="sm">
                    <FileText className="mr-2 h-4 w-4" />
                    导出 HTML
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 编辑器和预览区 */}
      <div className="container mx-auto p-4">
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <Card className="flex flex-col overflow-hidden">
            <div className="border-b bg-editor-bg px-4 py-3">
              <h2 className="text-sm font-semibold text-editor-foreground">编辑区</h2>
            </div>
            <div className="flex-1 bg-editor-bg p-4">
              <Textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                className="min-h-[600px] resize-none border-0 bg-editor-bg font-mono text-sm text-editor-foreground focus-visible:ring-0"
                placeholder="在此输入 Markdown 文本..."
              />
            </div>
          </Card>

          <Card className="flex flex-col overflow-hidden">
            <div className="border-b bg-card px-4 py-3">
              <h2 className="text-sm font-semibold text-card-foreground">预览区</h2>
            </div>
            <div className="flex-1 overflow-auto bg-card p-6">
              <div className="markdown-preview">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  rehypePlugins={[rehypeHighlight, rehypeRaw]}
                >
                  {markdown}
                </ReactMarkdown>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
