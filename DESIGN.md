---
name: 你的野心，才是 agent 的瓶颈 · 全文逻辑叙事画廊
description: 五幕十六幅矢量插图的深色放映厅：单图顺序读，整墙纵览。
colors:
  ink: "#090d16"
  plate: "#0b1020"
  panel: "rgba(11, 16, 32, 0.95)"
  panel-strong: "rgba(11, 16, 32, 0.96)"
  panel-raised: "rgba(15, 23, 42, 0.92)"
  control: "rgba(30, 41, 59, 0.9)"
  hairline-faint: "rgba(148, 163, 184, 0.45)"
  hairline-strong: "rgba(148, 163, 184, 0.3)"
  hairline-soft: "rgba(148, 163, 184, 0.22)"
  hairline: "rgba(148, 163, 184, 0.2)"
  text: "#f8fafc"
  text-2: "#f1f5f9"
  text-3: "#e2e8f0"
  text-4: "#cbd5e1"
  text-muted: "#94a3b8"
  accent: "#38bdf8"
  accent-wash: "rgba(56, 189, 248, 0.14)"
  accent-wash-2: "rgba(56, 189, 248, 0.16)"
  accent-wash-3: "rgba(56, 189, 248, 0.2)"
  accent-line: "rgba(56, 189, 248, 0.35)"
  act: "#f4a261"
  act-coral-wash: "rgba(224, 122, 95, 0.12)"
  act-coral-wash-2: "rgba(224, 122, 95, 0.18)"
  act-coral-line: "rgba(224, 122, 95, 0.3)"
  act-coral-line-2: "rgba(224, 122, 95, 0.45)"
typography:
  display:
    fontFamily: "PingFang SC, Noto Sans SC, Microsoft YaHei, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "PingFang SC, Noto Sans SC, Microsoft YaHei, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "PingFang SC, Noto Sans SC, Microsoft YaHei, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.4
  label:
    fontFamily: "PingFang SC, Noto Sans SC, Microsoft YaHei, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0em"
rounded:
  xs: "2px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "20px"
  strip: "98px"
  bar: "68px"
  bar-compact: "48px"
  wall-gap-x: "48px"
  wall-gap-y: "40px"
  wall-act-label: "44px"
components:
  button:
    backgroundColor: "{colors.control}"
    textColor: "{colors.text-3}"
    rounded: "{rounded.md}"
    padding: "7px 12px"
  button-hover:
    backgroundColor: "{colors.control}"
    textColor: "{colors.accent}"
    rounded: "{rounded.md}"
  button-active:
    backgroundColor: "{colors.accent-wash-3}"
    textColor: "{colors.accent}"
    rounded: "{rounded.md}"
  button-disabled:
    backgroundColor: "{colors.control}"
    textColor: "{colors.text-3}"
    rounded: "{rounded.md}"
    opacity: 0.4
  counter-badge:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
    width: "82px"
  act-pill:
    backgroundColor: "{colors.act-coral-wash-2}"
    textColor: "{colors.act}"
    rounded: "{rounded.pill}"
    padding: "2px 9px"
    width: "296px"
  thumb:
    backgroundColor: "{colors.panel-raised}"
    rounded: "{rounded.lg}"
    padding: "8px 10px"
    height: "70px"
    width: "152px"
  thumb-active:
    backgroundColor: "{colors.accent-wash-2}"
    rounded: "{rounded.lg}"
  act-divider:
    backgroundColor: "{colors.act-coral-wash}"
    textColor: "{colors.act}"
    rounded: "{rounded.sm}"
    padding: "6px 4px"
  takeaway-plate:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.text-3}"
    rounded: "{rounded.lg}"
    padding: "9px 11px"
---

# Design System: 你的野心，才是 agent 的瓶颈 · 全文逻辑叙事画廊

## Overview

**Creative North Star: "夜间放映厅"（The Night Screening Room）**

深蓝黑是这个画廊唯一的空场：屏幕（插图）亮着，观众席（顶栏、胶片、控件）退到几乎看不见。所有界面元素都比它服务的内容更暗、更薄、更小——1px 发丝线、半透明的石板色面板、11–16px 的中文界面字，把注意力全留给画布上 1040×540 的插图。它不追求"漂亮网站"，追求的是坐在暗场里，一页一页把论证看完，然后能站起来复述。

密度是两档的：叙事单图几乎空无装饰（顶栏 + 一幅图 + 胶片）；全景墙则是有节奏的排布（每幕一行、行首幕标题、卡片间距 48/40px），像把 16 张幻灯片一次铺在桌面上。两档共享同一套颜色与字重，切换时只有布局在动，色彩不跳。

**Key Characteristics:**
- 深蓝黑双层底：页面 `ink` 与插图底板 `plate` 相差不到 3% 明度，靠一层 1px 分隔线而不是阴影分开。
- 冷色只做导航（天蓝 `accent`），暖色只做幕（橙 `act` + 珊瑚填充），插图自己带的配色不进入界面。
- 无投影、无渐变按钮、无 webfont；深度只来自面板不透明度三档。
- 界面字 11–16px，插图字 13–28px；同一信息（标题/副题/洞见）在画布、DOM 正文面板、读屏摘要里是同一份数据。

## Colors

一套冷色导航、一套暖色分幕、五阶中性文字，全部收在 27 个 CSS 自定义属性里；`:root` 之外零字面颜色。

### Primary
- **天蓝 `accent`** (`colors.accent`): 唯一的功能色。用于当前图编号、计数器、激活状态的边框与文字、焦点环、以及胶片里的编号。它的四次洗染色（14/16/20/35% alpha）只做背景与描边，不承载文字。
- **天蓝洗底** (`colors.accent-wash` / `-2` / `-3`): 计数器、激活按钮、激活胶片卡、洞见块的底。越是"被选中"的元素，洗底越深一档。

### Secondary
- **幕橙 `act`** (`colors.act`): 只出现在幕相关的元素上——幕胶囊的文字、胶片里的竖排幕分隔标、全景墙行首的幕标题。
- **珊瑚填充** (`colors.act-coral-wash` / `-2`, `colors.act-coral-line` / `-2`): 幕胶囊与幕分隔的底与描边。注意它与 `act` 不是同一个色号：文字用亮橙，填充用偏红的珊瑚。

### Neutral
- **影厅黑 `ink`** (`colors.ink`): 页面底色，也是 `html/body` 的唯一背景。
- **屏幕黑 `plate`** (`colors.plate`): 插图底板、手机正文面板的底。比 `ink` 略亮，让插图有一块"屏幕"。
- **面板三档** (`colors.panel`, `colors.panel-strong`, `colors.panel-raised`): 顶栏、胶片条、胶片卡。0.95 / 0.96 / 0.92 的差别刚好够在叠放时看出层次，不足以抢眼。
- **控件石板 `control`** (`colors.control`): 按钮底、跳过链接底。
- **发丝线四档** (`colors.hairline` 系列, 0.2 / 0.22 / 0.3 / 0.45): 分隔线、卡片描边、滚动条。越靠近可交互越亮。
- **文字五阶** (`colors.text` → `colors.text-muted`): 标题用最亮一阶，副题降到第四阶，署名/次要信息用 `text-muted`。全部在深底上实测对比度 ≥ 7.0（AA 需 4.5）。

### Named Rules
**The Rare Accent Rule.** 天蓝只允许出现在"导航与状态"上：编号、计数器、焦点环、当前项。插图内部的配色由每一幅自己带（`SLIDES[].accent`），界面不再二次强调。

**The Two Warmths Rule.** 幕的文字与描边用 `act`（亮橙），填充用珊瑚。不要用其中一个顶替另一个——两档混用会让幕标签在顶栏里看起来像报错。

## Typography

**Display Font:** PingFang SC（回退 Noto Sans SC / Microsoft YaHei / sans-serif）
**Body Font:** 同上，系统中文栈，不加载任何 webfont。

**Character:** 中文系统字，全部靠字重和字号分级，不靠字族对比。标题 700、正文 400、标签 700 + 小字号大写字距感（中文无字距），因此层级必须靠"亮/暗 + 大/小"两条轴同时给。

### Hierarchy
- **Display** (700, 16px / 1.35, 亮 `text`): 顶栏品牌标题、窄屏正文区标题。手机上降到 13px 并单行省略。
- **Body** (400, 13px / 1.65, `text-4` / `text-3`): 副题、洞见块。行高 1.65 是给中文长句的；行宽由面板宽度自然限制在 30–40 字。
- **Body S** (600, 12px): 署名行、胶片卡里的图名。
- **Label** (700, 11px): 幕胶囊、胶片编号、全景墙行首的幕标题、竖排幕分隔标。11px 是下限，再小在 1x 屏上会糊。

### Named Rules
**The No-Webfont Rule.** 不加任何 `.woff2` 或 CDN 字体。中文 webfont 的体积会吃掉整个站点的预算（入口 chunk 现在只有 37 kB），而系统栈在 macOS / Windows / Android 上都够看。

**The Two-Axis Rule.** 想强调时同时动字号与亮度，不要只加粗——中文在 13px 加粗只增加 0.5px 笔画，读者读不出来。

## Layout

固定三段式：顶栏（`--bar-h`，桌面 68px，横屏手机 48px，竖屏手机由内容决定 ≈99–115px）、画布区（`--bar-h` 到胶片上沿）、胶片条（98px）。`--bar-h` 由 `layoutAndCenter()` 每帧写回，CSS 不猜顶栏高度。

单图模式：画布等比缩放到可用区域内（`scale = min(w/1040, h/540, 1.15)`），四周边距 16px；窄屏 <720px 时画布按 `vw × 540/1040` 定高，正文 DOM 面板叠在下方，横屏手机（高 ≤560 且宽 ≤1023）则改成插图左 46% / 正文右 54% 的竖向分栏。

全景墙：按幕分行（4/5/4/2/1），行首是 44px 高的幕标题带，卡片间距 48px（横）× 40px（纵）。每行固定 5 幅（<720px 时 3 幅），不把整面墙压进一个宽度——手机上因此有 111×57px 的卡片。整墙缩进去每幅不足 44px 高时（横屏手机），改成"一次一幕"：按宽度缩放、当前幕居中、其余幕隐藏，← → 变成翻幕。

间距节奏：界面内 4/8/12/20px 四档，墙与胶片才用 40/48/80px。没有 6px、14px 这类中间值，除非是描边内衬。

## Elevation & Depth

**没有阴影。**深度只有三条来源：底色三档（`ink` → `plate` → `panel` 系列）、1px 发丝线的四档不透明度、以及顶栏唯一的 `backdrop-filter: blur(10px)`（内容滚到它下面时透出一点模糊，别处不用）。

### Named Rules
**The Hairline Rule.** 分层只准用 1px 线和不透明度差。加 `box-shadow` 就是在告诉读者"这是浮起来的卡片"，而这个画廊的隐喻是屏幕与观众席，不是卡片。

**The One Blur Rule.** `backdrop-filter` 只属于顶栏。第二处出现就意味着某块面板在冒充浮层。

## Shapes

按钮与跳过链接 8px 圆角，胶片卡与洞见块 10px，幕分隔与滚动条 6px，计数器与幕胶囊全圆（999px）。插图本身是 1040×540 的矩形，只有顶部两角 18px 圆角，顶上压一条 6px 高的幕色条——这是全站唯一的"大圆角"，属于画不是属于界面。

## Components

### Buttons
- **Shape:** 8px 圆角，1px `hairline-strong` 描边，`control` 底，`text-3` 字。
- **Primary / default:** 只是同一种按钮；"上一张 / 下一张 / 全景墙 / 单图"共用一套。hover 换描边与文字为 `accent`，active 换成 `accent-wash-3` 底 + `accent` 描边。
- **Hover / Focus:** 颜色过渡 0.15s ease（`border-color` / `background-color` / `color` 三条具名过渡）；焦点环统一 2px `accent`、offset 2px。
- **Disabled:** 翻到头就真的到头：单图停在 #1 / #16，全景墙停在第一幕 / 第五幕，对应的按钮 `disabled` + `opacity 0.4`，hover 不换色。读的是按幕推进的叙述，翻到最后又绕回开头像按错了键。
- **Touch:** 窄屏最小 44×44；横屏手机 48px 顶栏里给 36px 高（WCAG 2.5.8 的下限是 24px）。

### Chips
- **计数器** (`counter-badge`): 全圆，`accent-wash` 底 + `accent-line` 描边，`accent` 文字，最小宽 82px 以免 01→16 跳字。
- **幕胶囊** (`act-pill`): 全圆，珊瑚底 + 珊瑚描边 + `act` 文字，**固定 296px 宽**并省略号收尾——幕标题长短不一时顶栏不能左右抽动。

### Cards / Containers
- **胶片卡** (`thumb`): 10px 圆角，`panel-raised` 底，`hairline-soft` 描边，152–160×70px，上半同行显示「编号（`accent`）· 篇章名（`muted`，激活态 `accent`）」/ 下半图名（`text-2`，138px 截断）。宽屏 ≥1200px 收成 46px 编号小块，16 幅居中一屏排满。
- **洞见块** (`takeaway-plate`): 10px 圆角，`accent-wash` 底 + 35% `accent` 描边的 `color-mix()`——洗底跟着每幅插图的配色走。
- **插图卡**: 顶部 18px 圆角 + 6px 幕色条 + 46px 高的半透明配文条（`rgba(30,41,59,0.85)`）。配文条是画的一部分，不是界面。

### Navigation
- **顶栏** (`panel` + 1px 底部 `hairline`): 左侧品牌（标题 + 署名 + 原文/中文译文链接），右侧控件组（上一张 / 计数器 / 下一张 / 单图 / 全景墙 / 复制结论），按钮 `nowrap` 不折行。桌面单行 68px（≤1380px 隐去幕胶囊、≤1199px 隐去快捷键提示）；<1024px 折成两行，<720px 用短标签（≤374px 收紧间距仍保 44×44）；横屏手机压成单行 48px，品牌降级为一行署名、控件用短标签。
- **跳过链接**: 第一个 Tab 落到"跳到插图"，8px 圆角、`control` 底、`line-strong` 描边，静止时 `translateY(-200%)` 移出视口。回车后焦点落到插图容器（`#canvas-wrap`，`tabindex="-1"`），URL 的 `#12` 不动——跳的是焦点，不是位置。

### Browser surfaces
- **选区** `::selection`: `accent-wash` 底 + `text-1` 字，不用系统蓝。
- **滚动条**（胶片条、窄屏正文面板）: `thin` + `hairline-strong` 滑块，只留一条细线，不做轨道。
- **数字** 计数器与胶片编号（`01 / 16`、`图 07`）用 `tabular-nums`：翻页时数字不横向抖。

## Do's and Don'ts

### Do:
- **Do** 把界面颜色写成 `:root` 的 token，几何比例写成 `--slide-w/--slide-h`（真源是 `SLIDE_W/SLIDE_H`）。
- **Do** 用 1px 线 + 不透明度差做层次，界面元素一律比它服务的内容更暗。
- **Do** 让同一份文案只存在于 `SLIDES` 一处：画布、正文面板、读屏摘要都从它读。
- **Do** 触摸目标给到 44px（窄屏）/ 36px（横屏手机 48px 顶栏内）。
- **Do** 在 `prefers-reduced-motion: reduce` 下把胶片滚动与翻页动画变成瞬时跳转。
- **Do** 改界面时跑一次像素对比：插图必须一像素不动。
- **Do** 让浏览器自带的那几样（选区、滚动条、数字宽度、焦点环）也走同一套 token。
- **Do** 让每个控件都有到头的样子：不能往前就 `disabled`，不要留着能点、点了没反应。

### Don't:
- **Don't** 加 `box-shadow`、渐变按钮、玻璃卡片；这套系统里没有"浮起来"的东西。
- **Don't** 用 `accent` 或 `act` 去给插图内部上色——插图带自己的配色，界面不参与。
- **Don't** 引入 webfont 或图标字体，图标一律内联 SVG 或不画。
- **Don't** 把幕胶囊改成自适应宽度：296px 是防抖动的硬值。
- **Don't** 在 `:root` 之外写字面颜色或 `1040/540` 这类比例数字。
- **Don't** 为了排版去改 `SLIDES` 里的文案或插图坐标；要改就改 chrome。