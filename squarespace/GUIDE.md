# Squarespace 搭建指南

良辰文化 · 教学质量工程提升项目建设方案，在 Squarespace 中重建的完整说明。

---

## 交付文件

| 文件 | 用途 |
|------|------|
| `snippet.html` | **核心**。整段粘贴到 Squarespace 代码块中 |
| `preview.html` | 本地预览用，双击即可在浏览器查看效果（含字体加载） |
| `custom.css` | 粘贴到 Custom CSS 面板，做沉浸式深色和去边距 |
| `GUIDE.md` | 本说明 |

---

## 一、先确认套餐

Squarespace 各套餐对代码的支持不同（2026 年现行）：

| 套餐 | Custom CSS | 代码块 HTML/CSS | 代码块 JS |
|------|-----------|----------------|----------|
| Basic | ✅ | ✅ | ❌ |
| Core | ✅ | ✅ | ✅ |
| Plus | ✅ | ✅ | ✅ |
| Advanced | ✅ | ✅ | ✅ |

**好消息**：这套方案在 **Basic 套餐也能完整显示所有内容和配色**，因为：
- 全部样式写在 `<style>` 里（所有套餐都支持）
- 折叠面板用原生 `<details>` 元素，不依赖 JS
- 数字默认就显示最终值（148/24/10…），JS 只是让它滚动起来

Core 及以上会额外获得：数字滚动动画 + 内容入场淡入。

---

## 二、搭建步骤

### 第 1 步：新建页面
在 Squarespace 后台 **Pages → Add Page → Blank Page**，命名如「建设方案」。

### 第 2 步：设置字体（关键，决定高级感）
2025 年 10 月起 Squarespace 支持直接上传字体，无需写代码：

1. 点击右上角画笔图标打开 **Site Styles**
2. 点 **Fonts** 卡片右侧箭头
3. 选择 **Headings**，点当前字体 → 字体列表
4. 点搜索框旁的**上传按钮**，上传字体文件（支持 .otf / .ttf / .woff / .woff2）
5. 返回，在 **Uploaded** 分类里选中它

推荐字体与对应文件：
- 中文标题：**Noto Serif SC**（思源宋体）— 用于 Headings
- 正文：**Noto Sans SC** — 用于 Paragraphs
- 英文衬线：**Cormorant Garamond**（Squarespace 内置字体库里通常有，直接搜即可）
- 等宽标签：**JetBrains Mono**（内置库通常有，或上传）

> 如果只想省事：Headings 选 Squarespace 内置的任何一款衬线体（如 **Cormorant / Playfair**），
> Paragraphs 选一款简洁黑体，也能有接近的质感。

字体文件可从 Google Fonts（fonts.google.com）免费下载，注意商用授权。

### 第 3 步：粘贴代码
1. 在页面编辑状态，添加一个 **Section**（区块）
2. 在区块里添加 **Code Block（代码块）**
3. 打开 `snippet.html`，**从第一行注释开始到文件末尾全部复制**
4. 粘贴进代码块，保存

> 若粘贴后编辑器里看不到内容，别慌——Squarespace 出于安全会隐藏登录状态下
> 的部分代码。用 **Preview in Safe Mode** 或浏览器隐私窗口打开已发布页面查看真实效果。

### 第 4 步：应用 Custom CSS
1. **Pages → 底部 Website Tools → Custom CSS**（7.0 版在 Design → Custom CSS）
2. 粘贴 `custom.css` 内容
3. 把文件里的 `YOUR_PAGE_ID` 换成你的页面 ID：
   - 进入该页面设置，看 URL 里 `.../pages/6531xxxx/panel` 这类数字即页面 ID
   - 或先删掉 `[data-page-id="YOUR_PAGE_ID"]` 前缀让它全站生效（不推荐）
4. 保存

### 第 5 步：区块宽度设置
在页面编辑里选中那个 Section：
- **Width**：选 **Full Width**（全宽）
- **Padding**：设为 0 或最小
- 若页面自带标题与代码块标题重复，在 Page Settings 里关闭 **Show Page Title**

### 第 6 步：发布
点击 **Publish**，用浏览器打开正式网址检查。

---

## 三、可选增强（Core 及以上）

如果想让整页更"沉浸式"，可隐藏 Squarespace 自带导航和页脚：
- 取消 `custom.css` 第 5 段的注释即可
- 或在该页 **Page Settings → Advanced → Page Header Code Injection** 放入带 `<style>` 的隐藏规则

---

## 四、内容真实性说明

本方案所有文字与数字均严格摘自《教学质量工程提升项目建设方案》原文，包括：
- 预算 148 万（48 万 + 100 万）
- 24 门精品课程、10 个专业资源库、640 个微课视频、400 个课件、34 套习题
- 六阶段建设周期天数、服务承诺 7 条、质量保证措施
- 公司成果数据与获奖情况
- 14 条资源库案例（国家级 3 条按原文标注）
- 联系方式含总部与南宁、福州分支

**未做任何夸大或虚构。** 如需修改，直接编辑 `snippet.html` 中对应文字即可。

---

## 五、常见问题

**Q：代码块里的字很小/样式不对？**
A：多半是 Squarespace 默认样式覆盖。确认 `custom.css` 已保存，且 Section 设为 Full Width。

**Q：折叠面板点不开？**
A：用的是原生 `<details>`，所有现代浏览器都支持。若失效，检查是否有其他脚本阻止。

**Q：数字没有滚动动画？**
A：Basic 套餐不支持 JS，数字会直接显示最终值（这是设计好的降级）。Core 及以上自动生效。

**Q：想换配色怎么办？**
A：编辑 `snippet.html` 顶部 `.lc-site` 里的 CSS 变量：
- `--lc-gold` 强调色（香槟金）
- `--lc-bg` 背景色
- `--lc-ivory` 正文色

**Q：本地怎么预览？**
A：双击 `preview.html` 即可（需联网加载字体）。

---

## 六、如果需要我继续调整

把 Squarespace 页面的实际网址发给我，我可以根据真实渲染结果微调 CSS 选择器，
让效果和在 `preview.html` 里看到的一致。
