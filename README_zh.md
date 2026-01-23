# HiloAI

[English](./README.md) | 简体中文

HiloAI 是一款智能美妆光线助手，旨在通过屏幕补光技术，帮助用户在各种环境光线下获得准确的妆容色彩还原。

## ✨ 功能特性

- **环境光分析 (Light Analysis)**
  - 通过摄像头或上传图片分析当前环境光线。
  - 实时计算色温 (Kelvin)、亮度 (Brightness)、光谱峰值 (Spectral Peak) 和阴影分布。
  
- **智能补光 (Smart Light)**
  - 基于环境光分析结果，自动计算最佳屏幕补光颜色和亮度。
  - **色适应 (Chromatic Adaptation)**：平衡环境偏色。
  - **光谱填充 (Spectral Filling)**：补偿缺失的光谱成分（如荧光灯下的绿光尖峰）。
  - **美颜增强 (Cosmetic Enhancement)**：确保妆容色彩在特定光线下真实呈现。

- **美妆与场景管理**
  - **美妆库**：管理粉底、口红、眼影、腮红等多种化妆品色号。
  - **环境预设**：保存不同场景（如"清晨客厅"、"办公室"）的光线参数，方便快速切换。

- **PWA 支持**
  - 支持渐进式 Web 应用 (PWA)，可安装到移动设备，提供原生应用般的体验。

## 🛠 技术栈

- **框架**: [Next.js 16](https://nextjs.org/) (React 19)
- **样式**: [Tailwind CSS v4](https://tailwindcss.com/)
- **动画**: [Framer Motion](https://www.framer.com/motion/)
- **图标**: [Lucide React](https://lucide.dev/)
- **国际化**: i18next
- **包管理**: [pnpm](https://pnpm.io/)

## 🚀 快速开始

### 前置要求

- Node.js (推荐 v20+)
- pnpm (本项目强制使用 pnpm)

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000) 即可查看应用。

### 构建与部署

构建生产版本：

```bash
pnpm build
```

启动生产服务：

```bash
pnpm start
```

## 📂 目录结构

```
HiloAI/
├── components/     # UI 组件
├── pages/          # 页面路由
├── public/         # 静态资源
├── styles/         # 全局样式
├── utils/          # 工具函数
│   ├── lightAnalysis.ts  # 光线分析算法
│   └── smartLight.ts     # 智能补光算法
└── ...
```

## 📝 开发规范

- 请确保使用 **pnpm** 进行包管理。
- 代码风格遵循 ESLint 配置。

---

License: MIT
