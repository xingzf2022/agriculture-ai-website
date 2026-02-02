# AI大模型农业规划网站

## 项目简介

专业的"AI大模型在农业规划中的应用"展示网站，包含AI应用案例、农业规划方案、政策动态和AI新闻等内容。

## 主要功能

- **AI应用展示** - 神农大模型、GASEL智能育种系统、iMAP农业种植综合大模型等
- **农业规划** - 智慧农场、精准农业、产业链规划、区域发展规划
- **政策动态** - 智慧农业行动计划、发展指导意见等政策文件
- **AI新闻** - AI大模型领域最新动态

## 文件结构

```
agriculture-ai-website/
├── index.html      # 主页面 (优化的HTML5语义结构+SEO)
├── styles.css      # 主样式表 (CSS变量+设计系统)
├── mobile.css      # 移动端响应式样式
├── script.js       # JavaScript交互逻辑
├── .gitignore      # Git忽略配置
└── README.md       # 项目说明
```

## 使用方法

### 方式一：直接打开
双击 `index.html` 在浏览器中查看

### 方式二：本地服务器（推荐）
```bash
# Python
python -m http.server 8000

# Node.js
npx http-server -p 8000

# 访问 http://localhost:8000
```

### 方式三：部署到GitHub Pages
1. 推送代码到GitHub仓库
2. 在Settings > Pages中启用GitHub Pages
3. 选择main分支作为源

## 技术特点

### 性能优化
- 防抖/节流优化滚动事件
- CSS变量实现主题系统
- 内置Emoji图标，无外部依赖
- 响应式图片和布局

### 无障碍支持
- 语义化HTML5结构
- ARIA标签和角色
- 键盘导航支持
- 跳过导航链接
- 减少动画偏好支持

### SEO优化
- 完整的meta标签
- Open Graph社交分享
- 语义化标记
- 友好的URL结构

## 浏览器支持

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 更新内容

网站数据存储在 `script.js` 的 `websiteData` 对象中：
- `aiApplications` - AI应用案例
- `agriculturalPlanning` - 农业规划方案
- `policies` - 政策文件
- `news` - AI新闻动态

## 技术栈

- HTML5 语义化标记
- CSS3 现代样式和动画
- JavaScript ES6+ 交互功能
- 响应式设计 移动端适配
