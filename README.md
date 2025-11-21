# Markdown 编辑器

一个简洁实用的在线 Markdown 编辑工具，支持实时预览和代码高亮。

## 功能特点

- ✨ **实时预览**：编辑区和预览区同步显示，所见即所得
- 🎨 **代码语法高亮**：支持多种编程语言的代码高亮显示
- 📝 **完整的 Markdown 语法支持**：标题、列表、表格、引用、代码块等
- 💾 **导出功能**：支持导出 MD 和 HTML 格式
- 🎯 **自定义文件名**：可自由设置导出文件名称
- 📋 **一键复制**：快速复制 Markdown 内容到剪贴板
- 🌓 **深色编辑区**：护眼的深色编辑界面，减少视觉疲劳

## 技术栈

- **React** + **TypeScript**：现代化的前端开发框架
- **Tailwind CSS**：实用优先的 CSS 框架
- **shadcn/ui**：高质量的 React 组件库
- **react-markdown**：强大的 Markdown 渲染引擎
- **remark-gfm**：GitHub Flavored Markdown 支持
- **rehype-highlight**：代码语法高亮插件
- **highlight.js**：多语言代码高亮库
- **Vite**：快速的前端构建工具

## 安装使用

### 前置要求

- Node.js 16.0 或更高版本
- npm 或 pnpm 包管理器

### 安装步骤

```bash
# 克隆项目（如果从 Git 仓库）
git clone <repository-url>
cd markdown-editor

# 安装依赖
npm install
# 或使用 pnpm
pnpm install

# 启动开发服务器
npm run dev
# 或使用 pnpm
pnpm dev

# 构建生产版本
npm run build
# 或使用 pnpm
pnpm build

# 预览生产版本
npm run preview
# 或使用 pnpm
pnpm preview
```

## 设计风格

### 配色方案
- **编辑区**：深色背景（#2C2C2C），浅色文字（#F5F5F5）
- **预览区**：浅色背景（#FFFFFF），深色文字
- **主题色**：蓝色（#1E90FF）

### 布局方式
- 左右分栏式布局
- 编辑区与预览区各占 50% 宽度
- 响应式设计，移动端自动切换为上下布局

### 视觉细节
- 编辑区使用等宽字体（Consolas）
- 代码块带浅灰色背景和圆角边框
- 行间距适中，便于阅读
- 引用块使用蓝色左边框突出显示

## 支持的 Markdown 语法

### 标题
```markdown
# 一级标题
## 二级标题
### 三级标题
```

### 文本格式
```markdown
**粗体文本**
*斜体文本*
~~删除线~~
`行内代码`
```

### 列表
```markdown
- 无序列表项 1
- 无序列表项 2

1. 有序列表项 1
2. 有序列表项 2
```

### 链接和图片
```markdown
[链接文本](https://example.com)
![图片描述](image-url.jpg)
```

### 代码块
````markdown
```javascript
function hello() {
  console.log('Hello World');
}
```
````

### 引用
```markdown
> 这是一段引用文本
```

### 表格
```markdown
| 列1 | 列2 | 列3 |
|-----|-----|-----|
| 内容1 | 内容2 | 内容3 |
```

## 项目结构

```
markdown-editor/
├── src/
│   ├── components/
│   │   └── ui/          # shadcn/ui 组件
│   ├── pages/
│   │   └── Home.tsx     # 主页面组件
│   ├── index.css        # 全局样式
│   └── main.tsx         # 应用入口
├── public/              # 静态资源
├── package.json         # 项目配置
├── tsconfig.json        # TypeScript 配置
├── tailwind.config.js   # Tailwind CSS 配置
└── vite.config.ts       # Vite 配置
```

## 使用说明

1. **编辑 Markdown**：在左侧编辑区输入 Markdown 文本
2. **实时预览**：右侧预览区会实时显示渲染效果
3. **复制文本**：点击"复制文本"按钮将内容复制到剪贴板
4. **下载 MD**：点击"下载 MD"按钮下载 Markdown 源文件
5. **导出 HTML**：点击"导出 HTML"按钮导出为独立的 HTML 文件
6. **自定义文件名**：在文件名输入框中修改导出文件的名称

## 浏览器支持

- Chrome（推荐）
- Firefox
- Safari
- Edge

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 联系方式

如有问题或建议，请通过以下方式联系：

- 提交 GitHub Issue
- 发送邮件至：[your-email@example.com]

---

**享受 Markdown 写作的乐趣！** ✨
