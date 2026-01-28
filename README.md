# 烬默渊 Moyuan - Future Tech Portfolio

## 简介 Introduction
这是一个为开发者 **烬默渊 (Moyuan)** 量身定制的个人主页，采用极具未来感的“赛博朋克”与“磨砂玻璃”设计风格。项目旨在展示个人技术栈、AI 工具推荐以及开发项目作品，同时集成了一个模拟的 AI 智能助手，提供沉浸式的交互体验。

## 核心特性 Features

### 1. 沉浸式视觉体验 (Visuals)
*   **深色主题 (Dark Theme)**: 以深邃的午夜蓝/黑为基调，搭配霓虹青与紫的撞色设计。
*   **磨砂玻璃 (Glassmorphism)**: 侧边栏、卡片和对话框均采用高斯模糊与半透明背景，营造层次感。
*   **动态背景 (Dynamic Background)**: 纯 CSS 实现的径向渐变流光动画，模拟宇宙或数据流动的氛围。
*   **微动效 (Micro-interactions)**: 按钮悬停发光、卡片上浮、文字故障风 (Glitch) 效果。

### 2. 响应式布局 (Layout)
*   **桌面端**: 采用经典的左侧固定侧边栏 (25%) + 右侧滚动内容区 (75%) 布局。
*   **移动端**: 自动堆叠为单栏布局，侧边栏内容自适应调整，保证移动端阅读体验。
*   **Flexbox & Grid**: 使用现代 CSS 布局技术，确保结构灵活稳固。

### 3. 功能模块 (Modules)
*   **AI Command Center**: 展示精选 AI 工具（ChatGPT, Midjourney 等），采用网格卡片布局。
*   **Dev Laboratory**: 展示个人开发项目，包含项目简介、技术标签与演示链接。
*   **AI Assistant**: 悬浮于右下角的智能聊天机器人，支持自然语言问答（基于预设关键词库）。

## 技术栈 Tech Stack

本项目采用纯原生技术栈构建，无需复杂的构建工具，开箱即用：

*   **HTML5**: 语义化标签结构。
*   **Tailwind CSS (v3)**: 通过 CDN 引入，实现原子化样式与响应式设计。
*   **CSS3 Custom**: 编写自定义动画、霓虹光效与滚动条样式。
*   **Vanilla JavaScript (ES6+)**: 处理聊天机器人逻辑与 DOM 交互，无第三方 JS 库依赖。
*   **Font Awesome**: 提供矢量图标支持。
*   **Google Fonts**: 使用 `Orbitron` (标题) 和 `Exo 2` (正文) 字体。

## 快速开始 Quick Start

### 1. 获取代码
克隆或下载本项目到本地。

### 2. 运行项目
由于项目是静态网页，您无需安装 Node.js 或配置服务器。
*   直接双击打开 `index.html` 文件即可在浏览器中预览。
*   推荐使用 VS Code 的 "Live Server" 插件运行，以获得更好的开发体验。

### 3. 自定义配置
*   **修改个人信息**: 编辑 `index.html` 中的侧边栏部分。
*   **更新知识库**: 编辑 `script.js` 中的 `knowledgeBase` 数组，添加自定义问答对。
*   **调整样式**: 编辑 `style.css` 中的 `:root` 变量可快速更换主题色。

## 目录结构 Directory Structure

```
.
├── index.html      # 主页面结构
├── style.css       # 自定义样式与动画
├── script.js       # 交互逻辑与机器人知识库
└── README.md       # 项目说明文档
```

## 设计理念 Design Philosophy
> "Code is the poetry of a better future."

本设计不仅仅是一个信息展示板，更是一个微型的“数字基地”。通过高对比度的色彩与细腻的磨砂质感，传达出开发者对前沿技术与 AI 未来的探索精神。

---
© 2024 烬默渊 Moyuan. All Rights Reserved.
