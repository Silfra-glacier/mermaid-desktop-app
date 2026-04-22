# Mermaid Desktop APP

一个强大且轻量的 **Mermaid 桌面版图表工具**。本项目基于 [mermaid-exporter](https://github.com/brianxiadong/mermaid-exporter) 进行二次开发，将其封装为独立的桌面应用程序，专为追求效率和隐私的用户打造。

![Icon](public/4noit-wbacu-001.ico)

## 🌟 核心特性

- 🖥️ **完全本地运行** - 基于 Electron 封装，像 Draw.io 桌面版一样独立运行，无需打开浏览器。
- 📶 **强大的离线支持** - 核心组件（Monaco Editor & Mermaid.js）已全量本地化。**即便在没有网络的环境下**，也能顺畅编辑和渲染。
- 🎨 **专业编辑体验** - 内置 VS Code 同款 Monaco 编辑器，支持语法高亮、自动缩进和实时预览。
- 🔒 **隐私与安全** - 纯本地应用，所有代码和生成的图表数据都保存在您的电脑上，不上传任何服务器。
- 💾 **高质量导出** - 支持一键导出高质量 SVG 格式，可自定义尺寸和背景透明度。
- 🌈 **多主题支持** - 内置多种精美主题，满足从技术文档到演示幻灯片的各种视觉风格。

## 🛠️ 技术栈

- **桌面框架**: Electron 41.2.2
- **前端框架**: Next.js 15.5.5 (静态导出模式)
- **代码编辑器**: Monaco Editor (全量本地化加载)
- **图表渲染**: Mermaid.js 11.14.0
- **UI & 样式**: React 19 + Tailwind CSS 4 + Lucide Icons
- **打包工具**: electron-builder (支持便携版生成)

## 🚀 快速开始

### 下载运行

您可以直接从 [Releases](../../releases) 页面下载编译好的 `.exe` 便携版文件。**无需安装**，双击即可运行。

### 开发与构建

如果您想自行编译或进行二次开发，请确保已安装 Node.js 和 pnpm。

1. **克隆并安装依赖**:
   ```bash
   git clone <your-repo-url>
   cd mermaid-desktop-app
   pnpm install
   ```

2. **本地开发预览**:
   ```bash
   # 启动网页端预览
   pnpm dev
   # 启动 Electron 开发模式
   pnpm electron:dev
   ```

3. **打包生成桌面应用**:
   ```bash
   # 生成便携版 (.exe)
   pnpm electron:build
   ```
   打包后的文件将存放在 `dist` 目录下。

## 📖 使用指南

1. **实时编辑**：在左侧面板输入 Mermaid 语法，右侧将即时渲染。
2. **离线模式**：即使断开 WiFi，应用的功能（包括代码提示和渲染）依然完整可用。
3. **设置导出**：点击顶部的“设置”按钮可以预设导出的图片宽度和背景颜色。
4. **一键导出**：点击“导出 SVG”保存您的作品。

## 📄 许可证

本项目采用 **MIT 许可证** 授权，请参阅 [LICENSE](LICENSE) 文件。

## 🤝 致谢

本项目是在开源项目 [mermaid-exporter](https://github.com/brianxiadong/mermaid-exporter) 的基础上改造而来，感谢原作者 **brianxiadong** 的工作。

- [brianxiadong/mermaid-exporter](https://github.com/brianxiadong/mermaid-exporter) - 原始 Web 版实现。
- [Mermaid.js](https://mermaid-js.github.io/) - 强大的图表生成库。
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) - 编辑器核心。
