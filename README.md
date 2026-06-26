# 王品涵嘴真硬

一个纯前端单页项目，主题为科技、未来、液态玻璃、3D 视觉与赛博氛围。

## 文件结构

- `index.html`：页面结构与文案内容。
- `style.css`：视觉样式、响应式布局、玻璃拟态、3D 光球与动画效果。
- `script.js`：粒子背景、滚动淡入、卡片 3D 倾斜、扫描动画、弹窗交互。
- `README.md`：项目说明。

## 如何运行

直接双击 `index.html`，或在浏览器中打开该文件即可运行。

也可以使用任意静态服务器预览，例如 VS Code 的 Live Server 插件。

## 如何修改标题和文案

1. 打开 `index.html`。
2. 修改 `<title>王品涵嘴真硬</title>` 可以更改浏览器标题。
3. 修改 `<h1>王品涵嘴真硬</h1>` 可以更改页面首屏大标题。
4. 修改各个卡片中的中文文本，可以替换档案、技能、弱点、数值等内容。

## 如何修改颜色

打开 `style.css`，在顶部的 `:root` 中调整变量：

```css
--cyan: #46e7ff;
--mint: #78ffd6;
--pink: #ff4fd8;
--violet: #8e72ff;
```

这些变量控制主要霓虹色、发光色和按钮色。

## 部署到 GitHub Pages

1. 新建一个 GitHub 仓库。
2. 上传 `index.html`、`style.css`、`script.js`、`README.md`。
3. 进入仓库的 `Settings`。
4. 打开 `Pages`。
5. 在 `Build and deployment` 中选择 `Deploy from a branch`。
6. 选择 `main` 分支和 `/root` 目录。
7. 保存后等待部署完成，GitHub 会生成一个可访问的网址。
