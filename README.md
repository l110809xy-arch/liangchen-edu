# 良辰文化官网

河南省良辰文化集团有限公司的公司宣传网站。内容基于《教学质量工程提升项目建设方案》（2024.06）整理，数据均标注来源，不做夸大表述。

## 本地运行

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

产物输出到 `dist/`，使用相对资源路径，可直接部署到任意静态托管（含 GitHub Pages 子路径）。

## 目录说明

- `src/` — React + TypeScript 源码（Vite + Tailwind CSS + Framer Motion）
- `public/gallery/` — 公司实景照片
- `squarespace/` — 可粘贴到 Squarespace 的 HTML / CSS 版本（`snippet.html`、`preview.html`、`custom.css`）

## 主要特性

- 满屏真实照片轮播首屏，透明导航滚动后切换白底
- 里程表式数字翻滚（仅首屏大数字，小数字静态避免误读）
- 悬停轻微 3D 倾斜、图片持续放大循环、滚动入场动画
- 全部按钮可用（锚点跳转 / 手风琴 / 联系弹窗 / 返回顶部）
- 适配移动端，尊重系统「减少动态效果」设置
