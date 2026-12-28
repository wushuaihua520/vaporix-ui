<p align="center">
	<img src="static/logo.png" width="88" height="88" alt="元汽UI">
</p>

<h1 align="center">元汽UI · Vaporix UI</h1>

<p align="center">
	高性能、高颜值的原生渲染组件库<br>
	AI 写得对 · 蒸汽模式原生渲染 · 液态玻璃风格 · 长期支持
</p>

<p align="center">
	63 个组件 · 1112 个图标 · 亮暗两套令牌 · 免费层 MIT
</p>

<p align="center">
	<a href="https://www.vaporix-ui.com">文档</a> ·
	<a href="https://www.vaporix-ui.com/components">组件</a> ·
	<a href="https://www.vaporix-ui.com/docs/install">安装</a> ·
	<a href="https://www.vaporix-ui.com/ai">AI 编程</a> ·
	<a href="https://ext.dcloud.net.cn/plugin?id=30837">插件市场</a> ·
	<a href="https://www.vaporix-ui.com/docs/pro">Pro 组件</a> ·
	<a href="uni_modules/vaporix-ui/changelog.md">更新日志</a> ·
	<a href="README.en.md">English</a>
</p>

<p align="center">
	<a href="https://www.vaporix-ui.com/docs/install"><img src="https://img.shields.io/badge/uni--app%20x-%E8%92%B8%E6%B1%BD%E6%A8%A1%E5%BC%8F-2b6be0?style=flat-square" alt="uni-app x 蒸汽模式"></a>
	<a href="https://www.vaporix-ui.com/ai"><img src="https://img.shields.io/badge/AI-%E6%8A%80%E8%83%BD%E5%8C%85-7c3aed?style=flat-square" alt="AI 技能包"></a>
	<a href="https://www.vaporix-ui.com/docs/install"><img src="https://img.shields.io/badge/HBuilderX-5.31%2B-6b7280?style=flat-square" alt="HBuilderX 5.31 及以上"></a>
	<a href="https://www.vaporix-ui.com/components"><img src="https://img.shields.io/badge/%E7%BB%84%E4%BB%B6-63-2b6be0?style=flat-square" alt="63 个组件"></a>
	<a href="https://www.vaporix-ui.com/components/icon"><img src="https://img.shields.io/badge/%E5%9B%BE%E6%A0%87-1112-0b7c46?style=flat-square" alt="1112 个图标"></a>
	<a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-1a1d26?style=flat-square" alt="MIT 许可"></a>
</p>

<p align="center">
	官网链接：<a href="https://www.vaporix-ui.com">https://www.vaporix-ui.com</a>
</p>

<p align="center">
	<img src="static/readme/vaporix-ui_cover.jpg" alt="高性能、高颜值的原生渲染组件，可切液态玻璃">
</p>

## 设计概念

冷色、低饱和、细描边。层级靠留白和 1px 描边，阴影只给浮层。底栏、导航、弹层和中性按钮可切液态玻璃。

| 项 | 取值 |
| --- | --- |
| 令牌 | 颜色、字号、间距、圆角、高度全取 `--vx-*`，亮暗各一份 |
| 字号 | 页面品牌 28、区块标题 17、正文 15、辅助 13 |
| 控件 | 高度 32 / 40 / 48，文案 14 / 16 / 18 |
| 圆角 | 控件 6 / 8 / 10，容器 8，贴边面板 12 |
| 动效 | 按下 120ms，过渡 220ms，加载旋转 700ms |

## 截图

<p align="center">
	<img src="static/readme/showcase-catalog.png" width="200" alt="组件目录">
	<img src="static/readme/showcase-button.png" width="200" alt="按钮演示页">
	<img src="static/readme/showcase-card.png" width="200" alt="卡片演示页">
</p>

<p align="center">
	<sub>组件目录 · 按钮 · 卡片（Web 演示，App 为原生渲染）</sub>
</p>

## 为什么用元汽UI

| 能力 | 说明 |
| --- | --- |
| **AI 可写** | 官方技能包提供 103 个组件目录、令牌和 uvue 约束。AI 先读版本，给组件映射；确认后写 `.uvue`。免费包已上架 SkillHub 与 WorkBuddy，Pro 配方随授权提供。 |
| **高性能** | Android、iOS 把 uvue 编译成原生视图。页面由 AI 写还是手写，产物都是原生视图；滚动和按下走原生，首屏不用先解析 HTML。 |
| **高颜值** | 冷色、低饱和、1px 描边。字号、间距、圆角、高度全走 `--vx-*`，亮暗各一套。 |
| **原生渲染** | Android、iOS 是原生视图树。鸿蒙、Web、微信小程序用同一套组件。 |
| **液态玻璃** | 底栏、导航、弹层和中性按钮可切液态玻璃。iOS 26 及以上是系统液态玻璃，15 到 25 降为系统毛玻璃。Android、鸿蒙、Web 用磨砂，小程序是实底近似。 |
| **长期支持** | 免费层 MIT，持续发版。Pro 自购买起 12 个月内 1.x 更新免费，已交付版本留在项目里。 |
| **免费层不缺件** | 63 个组件够空项目走到上线，Pro 只补高配版和重型件。 |
| **复制即用** | `uni_modules` 加 easycom，放目录、引令牌、开蒸汽模式三步。 |
| **多语言** | 组件自带文案内置简中 / 繁中 / 英三套，`vxSetLocale('en')` 一行切换，和主题一样实时生效；其他语言用 `vxSetMessages()` 自己加。 |
| **图标够用** | Phosphor 2.1.2，core 112 默认加载，extend 1000 按需引入。 |

## AI 编程

把元汽UI 交给 AI，不用把文档来回复制。

| 项 | 内容 |
| --- | --- |
| 技能包 | 103 个组件目录、设计令牌、uvue 约束、组件 × 取值对照，加登录、列表、详情、表单 4 个免费配方 |
| 装法 | 复制[技能地址](https://www.vaporix-ui.com/ai/vaporix-ai/SKILL.md)粘进 AI 工具，或从 [SkillHub](https://skillhub.cn/skills/indiv-jerry/vaporix-ui) / [WorkBuddy](https://www.workbuddy.cn/share/asset?shareCode=ejPR8xquJkt41ttaomzRss&sig=88-islwI3seb1_rj) 安装 |
| 工具 | Cursor、Claude Code、CodeBuddy、Trae、Qoder、WorkBuddy |
| Pro | Pro 组件选型规则，加表格、上传、会员页 3 个配方，随 Pro 授权提供 |
| 边界 | AI 生成代码，你构建验证；Pro 源码不进公开包 |

技能先读 `uni_modules` 版本、`pages.json` 和现有页面，再给页面拆解和组件映射表；你确认后才写 `.uvue`，并过一遍构建前自检清单。没装 `vaporix-ui-pro` 时，不会生成 Pro 标签。

MCP 只读版已就绪：搜索组件、读 API、看令牌、校验页面四个工具；npm 发布后可用。状态和配置见 [MCP 服务](https://www.vaporix-ui.com/docs/mcp)。

<a href="https://www.workbuddy.cn/share/asset?shareCode=ejPR8xquJkt41ttaomzRss&amp;sig=88-islwI3seb1_rj"><img src="https://www.vaporix-ui.com/ai/workbuddy-share.png" alt="WorkBuddy 元汽UI 页面助手分享图" width="260" /></a>

## 快速开始

| 项 | 要求 |
| --- | --- |
| HBuilderX | 5.31 及以上 |
| 项目 | uni-app x，蒸汽模式 |
| 样式隔离 | `manifest.json` 里开启 2.0 |
| App 动效 | `@keyframes` 要 5.31 起，更早版本加载圈不旋转 |

**1. 放入模块**

复制 `uni_modules/vaporix-ui` 到项目的 `uni_modules` 下，也可以从 [DCloud 插件市场](https://ext.dcloud.net.cn/plugin?id=30837) 导入。`pages/`、`App.uvue` 属于演示工程，不复制。

**2. 引入令牌**

App 端在 `App.uvue`：

```vue
<style>
	/* #ifndef WEB */
	@import "@/uni_modules/vaporix-ui/libs/style/variables.css";
	/* #endif */
</style>
```

Web 端在 `main.uts`：

```ts
// #ifdef WEB
import "@/uni_modules/vaporix-ui/libs/style/variables.css"
// #endif
```

**3. 开蒸汽模式，挂主题**

`manifest.json`：

```json
{
	"uni-app-x": {
		"vapor": true,
		"styleIsolationVersion": "2",
		"vapor-render-target": "bytecode"
	}
}
```

页面根节点挂 `vx-theme-light` 或 `vx-theme-dark`：

```vue
<template>
	<view class="vx-theme-light">
		<vx-input v-model="keyword" placeholder="请输入关键词" clearable />
		<vx-tag type="success" variant="soft" text="已完成" />
		<vx-button text="确定" type="primary" size="lg" />
	</view>
</template>
```

easycom 自动扫描，不用写 `custom` 正则。属性表见[组件文档](https://www.vaporix-ui.com/components)。

也可以把[技能地址](https://www.vaporix-ui.com/ai/vaporix-ai/SKILL.md)交给 AI 工具，让它按映射表生成页面；见 [AI 编程包](https://www.vaporix-ui.com/ai)。

## 组件一览

| 分类 | 数量 | 组件 |
| --- | :---: | --- |
| 基础 | 6 | [按钮](https://www.vaporix-ui.com/components/button) · [图标](https://www.vaporix-ui.com/components/icon) · [标签](https://www.vaporix-ui.com/components/tag) · [徽章](https://www.vaporix-ui.com/components/badge) · [文本](https://www.vaporix-ui.com/components/text) · [超链接](https://www.vaporix-ui.com/components/link) |
| 表单 | 12 | [输入框](https://www.vaporix-ui.com/components/input) · [多行输入框](https://www.vaporix-ui.com/components/textarea) · [数字框](https://www.vaporix-ui.com/components/number-box) · [单项选择器](https://www.vaporix-ui.com/components/radio) · [多项选择器](https://www.vaporix-ui.com/components/checkbox) · [开关选择器](https://www.vaporix-ui.com/components/switch) · [评分](https://www.vaporix-ui.com/components/rate) · [日期时间](https://www.vaporix-ui.com/components/datetime) · [联动选择](https://www.vaporix-ui.com/components/picker) · [日历](https://www.vaporix-ui.com/components/calendar) · [表单](https://www.vaporix-ui.com/components/form) · [表单项](https://www.vaporix-ui.com/components/form-item) |
| 反馈 | 11 | [消息提示](https://www.vaporix-ui.com/components/tips) · [轻提示](https://www.vaporix-ui.com/components/toast) · [加载中](https://www.vaporix-ui.com/components/loading) · [加载更多](https://www.vaporix-ui.com/components/loadmore) · [没有更多](https://www.vaporix-ui.com/components/nomore) · [暂无数据](https://www.vaporix-ui.com/components/no-data) · [操作菜单](https://www.vaporix-ui.com/components/actionsheet) · [弹框](https://www.vaporix-ui.com/components/modal) · [抽屉](https://www.vaporix-ui.com/components/drawer) · [气泡弹框](https://www.vaporix-ui.com/components/bubble-popup) · [弹出层](https://www.vaporix-ui.com/components/popup) |
| 布局 | 18 | [列表分组](https://www.vaporix-ui.com/components/list-view) · [列表行](https://www.vaporix-ui.com/components/list-cell) · [卡片](https://www.vaporix-ui.com/components/card) · [标题栏](https://www.vaporix-ui.com/components/section) · [上下留白](https://www.vaporix-ui.com/components/white-space) · [左右留白](https://www.vaporix-ui.com/components/wing-blank) · [宫格](https://www.vaporix-ui.com/components/grid) · [宫格项](https://www.vaporix-ui.com/components/grid-item) · [栅格布局](https://www.vaporix-ui.com/components/row) · [多端适配](https://www.vaporix-ui.com/components/col) · [图片组合](https://www.vaporix-ui.com/components/image-group) · [折叠面板](https://www.vaporix-ui.com/components/collapse) · [折叠项](https://www.vaporix-ui.com/components/collapse-item) · [标签页](https://www.vaporix-ui.com/components/tabs) · [吸顶容器](https://www.vaporix-ui.com/components/sticky) · [图片](https://www.vaporix-ui.com/components/image) · [分割线](https://www.vaporix-ui.com/components/divider) · [安全区](https://www.vaporix-ui.com/components/safe-area) |
| 导航与展示 | 16 | [二维码](https://www.vaporix-ui.com/components/qrcode) · [条码](https://www.vaporix-ui.com/components/barcode) · [水印](https://www.vaporix-ui.com/components/watermark) · [导航栏](https://www.vaporix-ui.com/components/navigation-bar) · [状态栏](https://www.vaporix-ui.com/components/status-bar) · [标签栏](https://www.vaporix-ui.com/components/tabbar) · [页脚](https://www.vaporix-ui.com/components/footer) · [底部操作条](https://www.vaporix-ui.com/components/action-bar) · [滑动菜单](https://www.vaporix-ui.com/components/swipe-action) · [时间轴](https://www.vaporix-ui.com/components/time-axis) · [步骤条](https://www.vaporix-ui.com/components/steps) · [进度条](https://www.vaporix-ui.com/components/progress) · [倒计时](https://www.vaporix-ui.com/components/countdown) · [滚动消息](https://www.vaporix-ui.com/components/rolling-news) · [通告栏](https://www.vaporix-ui.com/components/notice-bar) · [头像](https://www.vaporix-ui.com/components/avatar) |

上表是免费层，Pro 见下一节。

## Pro 组件

38 个组件，与免费层共用一套 `--vx-*` 令牌和 `vx-` 前缀，并列放在 `uni_modules`，easycom 一起扫描。

| 类型 | 组件 |
| --- | --- |
| 重型件 | [表格](https://www.vaporix-ui.com/components/table) · [虚拟列表](https://www.vaporix-ui.com/components/virtual-list) · [图表](https://www.vaporix-ui.com/components/chart) · [图片上传](https://www.vaporix-ui.com/components/upload) · [富文本](https://www.vaporix-ui.com/components/rich-text) · [拖拽排序](https://www.vaporix-ui.com/components/drag-list) |
| 组合件 | [页面容器](https://www.vaporix-ui.com/components/page)：导航栏、下拉刷新、触底加载收成一件 |
| 选择与输入 | [选择框](https://www.vaporix-ui.com/components/select) · [级联选择](https://www.vaporix-ui.com/components/cascader) · [树型菜单](https://www.vaporix-ui.com/components/tree-view) · [滑动选择](https://www.vaporix-ui.com/components/slider) · [分段器](https://www.vaporix-ui.com/components/segmented-control) · [数据选择器](https://www.vaporix-ui.com/components/data-checkbox) · [验证码输入框](https://www.vaporix-ui.com/components/code-input) · [数字键盘](https://www.vaporix-ui.com/components/keyboard) · [数字键盘输入框](https://www.vaporix-ui.com/components/keyboard-input) |
| 展示与动效 | [图片预览](https://www.vaporix-ui.com/components/gallery) · [轮播图](https://www.vaporix-ui.com/components/swiper) · [瀑布流](https://www.vaporix-ui.com/components/waterfall) · [滚动列表](https://www.vaporix-ui.com/components/scroll-list) · [索引列表](https://www.vaporix-ui.com/components/index-list) · [分隔列表](https://www.vaporix-ui.com/components/divide-list) · [分页器](https://www.vaporix-ui.com/components/pagination) · [筛选栏](https://www.vaporix-ui.com/components/dropdown) · [环形进度条](https://www.vaporix-ui.com/components/circular-progress) · [数字动画](https://www.vaporix-ui.com/components/count-to) · [骨架屏](https://www.vaporix-ui.com/components/skeleton) · [加载动画](https://www.vaporix-ui.com/components/loader) · [提示页](https://www.vaporix-ui.com/components/msg) · [压屏窗](https://www.vaporix-ui.com/components/landscape) · [新手引导](https://www.vaporix-ui.com/components/guide) · [返回顶部](https://www.vaporix-ui.com/components/back-top) |

详见 [Pro 组件](https://www.vaporix-ui.com/docs/pro)。

## 仓库结构

本仓库同时是演示工程，组件库在 `uni_modules/vaporix-ui`。

```
vaporix-ui/
├── DESIGN.md                          设计规范
├── App.uvue                           应用入口，非 Web 端引入令牌
├── main.uts                           创建应用；Web 端引入令牌
├── manifest.json                      蒸汽模式、样式隔离 2.0
├── pages.json                         路由、easycom 和原生 tabBar
├── pages/
│   ├── index/index.uvue               组件目录
│   ├── api/                           接口目录与示例
│   ├── mine/mine.uvue                 外观与版本
│   └── demo/
│       ├── shared/                    目录数据、主题状态、公共 CSS
│       └── button/button.uvue         组件演示页，共 57 页
├── static/                            tabBar 图标、演示素材、README 截图
└── uni_modules/vaporix-ui/
    ├── components/                    一个目录一个组件
    ├── libs/style/variables.css       设计令牌与 core 图标字体
    ├── libs/style/icons-extend.css    extend 图标字体（可选）
    ├── libs/                          JS 模块：主题、表单规则、日期、农历、二维码
    ├── readme.md                      组件 API
    └── changelog.md                   版本记录
```

## 本地运行

1. 用 HBuilderX 5.31+ 打开本目录。
2. 在 `manifest.json` 里确认已勾选蒸汽模式。换机器后点「重新获取」生成自己的 appid。
3. 运行到浏览器或真机。浏览器走 VDOM，不代表 App 蒸汽模式。

演示工程分三个 tab：组件是 57 个演示页，接口是 `libs` 模块的可运行示例，我的是外观与版本。主题状态在 `pages/demo/shared/theme.ts`，页面根节点切 `vx-theme-light` / `vx-theme-dark` 即换令牌。

新增演示页：写 `pages/demo/<name>/<name>.uvue`，在 `pages.json` 注册路由，在 `catalog.ts` 的 `DEMO_COMPONENTS` 登记。

## PC 适配（第一至第四十二批）

**第三十一批补验：** Chrome 全量 78/78（1208 断言），Playwright WebKit 57/78（余 21 个为 Chrome CDP-only smoke 脚本，需单独移植）；支持 `VX_BROWSER=webkit`（playwright-core 1.67+ / WebKit 2416，`webkitSettings.TabsToLinks`），并修了 cascader / text 的 WebKit 失焦接续、vx-input confirm 后焦点保持。真实 VoiceOver 定点播报验收已完成（见 PC-VOICEOVER-AUDIT.md），NVDA / iOS VoiceOver 未做。

**第三十二批跨浏览器 harness 收尾：** 21 个 CDP-only smoke 已移植，Chrome / WebKit 均 **78/78**（各 1208 组断言）；新增 `scripts/smoke-ax.mjs`（ariaSnapshotJSON→AX 节点）与 `scripts/smoke-touch.mjs`（Chromium CDP / WebKit TouchEvent），并修了 scroll-list / virtual-list / avatar / image 的 WebKit 异步失焦接续。

**第三十六批 · PC 专属新组件 vx-nav-menu（Pro）：** 新增 Pro 的 `pc` 专属两级导航菜单 `vx-nav-menu`（设计见 `vaporix-ui-pro/plans/vx-nav-menu-plan.md`）：一级分组展开 / 收起、叶项 `nav-select`，`items`、只读 `current`、`v-model:expandedKeys`、`ariaLabel`、`emptyText`；根命名 navigation、嵌套 list / listitem / 行 button，分支 `aria-expanded` / `aria-controls`、唯一 `aria-current="page"`、禁用 `aria-disabled` + 移出 Tab；单一 roving Tab 停靠点、↑↓ / Home / End、→ 展开后进首个子项、← 回父项再收起、Enter / Space 分支只 toggle 叶项只抛事件，动态禁用 / 删除 / 外部收起 / 重排后接续焦点并退根；600 宽同列表、legacy / touch 不收回 Web 语义，非 Web 不挂 ARIA / tabindex / 键盘监听；不改 `vx-app-shell` 公开 API。新增 `scripts/smoke-pc-nav-menu.mjs` 20 组；Chrome / WebKit / Firefox 各 **80/80**、**1242** 组断言（366 / 359 / 382s）；截图 `.qa/pc-flow/89-pc-nav-menu-*.png`，日志 `.qa/pc-full-36/`。详见 [PC-ADAPTATION.md](./PC-ADAPTATION.md) 文末。

**第三十七批 · vx-nav-menu v2（Pro）：** `VxNavMenuNode` 递归到任意深度：嵌套 list / listitem / 行 button，完整 path id / `aria-controls`、唯一 current；显式 `type: 'group'` 独立分组标题（具名 role=group，不可聚焦）；`accordion` 同父兄弟、禁用 / 未知 / 叶 / group key 规则与外部多开；`icon` / `label` / `empty` 内容插槽作用域不改变行名、无 extra。旧 1–2 级、旧 20 组 smoke、600 / legacy / touch 与非 Web 语义守卫保留；`smoke-pc-nav-menu.mjs` 40 组，三引擎全量各 80/80、1262 组断言。设计见 `vaporix-ui-pro/plans/vx-nav-menu-v2-plan.md`，详见 [PC-ADAPTATION.md](./PC-ADAPTATION.md) 文末。

**第三十八批 · vx-breadcrumb（Pro）：** 新增 `pc` 专属当前位置面包屑（设计见 `vaporix-ui-pro/plans/vx-breadcrumb-plan.md`）：祖先项是独立 Tab 停靠点的 `role=button`，当前项是静态 `listitem[aria-current=page]` 且不是 button，分隔符只做 `aria-hidden` 装饰；名称按 `ariaLabel → label → key → 本地化「面包屑项」`，禁用祖先 `aria-disabled` + 移出 Tab + 可读状态徽标；只抛 `nav-select`，不接路由、不改 current / URL / history；无 roving，长路径全部保留并换行、长文案单项省略却保留 `aria-label` 全文；600 / legacy / touch 保留 Web 语义，非 Web 不挂 role / aria / tabindex / 键盘监听。新增 `smoke-pc-breadcrumb.mjs` 20 组，三引擎全量 81 个脚本、各 1282 组断言，详见 [PC-ADAPTATION.md](./PC-ADAPTATION.md) 文末。

**第三十九批 · 真实设备读屏验收：** 不改组件、API、版本和计数；在真实 MacBook Pro + VoiceOver 10 + Chrome 159 上，用真实 `last phrase` / VoiceOver cursor 覆盖 `vx-breadcrumb`、`vx-nav-menu` v2、`vx-app-shell` 共 35 条断言，全部通过。原始播报见 [PC-VOICEOVER-AUDIT.md](./PC-VOICEOVER-AUDIT.md)，计划与设备矩阵见 `vaporix-ui-pro/plans/pc-real-device-screenreader-plan.md`。物理 iPhone / Android / 鸿蒙与 Windows / NVDA 未接入，Safari + VoiceOver 未取得自动化审批；模拟器不计入真实设备。`vx-context-menu`、`vx-tooltip`、可访问折叠路径仍另起规格，不扩展现有面包屑边界。

**第四十批 · 构建阻塞清理：** 只修旧账，不改组件 / API / 版本 / 计数。`pc-nav-menu-v2` 与 `video-component-probe` 的 8 条 App CSS 错误移入 Web 条件块，iOS / Android 全量 186 页 0 ERROR（24 条既有 warning 不变）；`pc-image` 的 `v-on` 卡片用 `#ifndef MP` 隔离，H5 / App 的 21 组 smoke 保持；小程序编译越过 `pc-image` 后仍被 `vx-nav-menu` 的插槽 `v-bind` 阻断，列为后续。三引擎全量复跑各 81/81、1282 组断言；H5 生产构建成功；`check-demo-parity` 的 JSONC 解析已修并通过（82 个 PC 验收页不进会员墙）。详见 [PC-ADAPTATION.md](./PC-ADAPTATION.md) 与 Pro `plans/pc-build-blockers-plan.md`。

**第四十一批 · 小程序构建的平台归属清理：** 按「PC 专属组件不进小程序、跨端组件必须在小程序编译里适配」的规则，`vx-app-shell`、`vx-nav-menu`、`vx-breadcrumb` 的 4 个 PC 验收页不注册到小程序，3 只组件按需编译不进入小程序产物；其它 78 个 PC 验收页与所有跨端组件仍在。小程序全量编译 182 页成功、0 ERROR；iOS / Android 仍 186 页；H5 与三引擎定向 smoke 通过。详见 [PC-ADAPTATION.md](./PC-ADAPTATION.md) 与 Pro `plans/pc-mp-platform-scope-plan.md`。

**第四十二批 · 全组件平台归属标签与 App 构建排除：** 审计两库 115 个 `.uvue` 组件（公开 103、内部 12）：公开 100 双端可用 / 3 PC 专属 / 0 移动专属，全部 111 / 4 / 0；11 个移动优先组件仍是五端可用。`pages.json` 四页改为 `#ifdef WEB`，iOS / Android / 小程序均编译 182 页 0 ERROR（App warning 22），Web 187 页；H5 三引擎定向 smoke 各 4/4、95 组断言。文档站顶部 / 卡片改用真实平台归属，PC 适配分类单独保留。详见 [PC-ADAPTATION.md](./PC-ADAPTATION.md) 与 Pro `plans/pc-platform-ownership-plan.md`。

**第三十三批 · PC 专属新组件 vx-app-shell（Pro）：** 新增 `vx-app-shell` 页面外壳（`pc` 标签，Web 上始终启用语义，不随 `vxDesktopInteraction` 的 legacy 开关收回）：顶栏 banner / 单级侧栏 navigation / 带名称的 main / 可选 footer；`ariaLabel` 与 `mainLabel` 三语回退和动态覆盖，`current` 唯一 `aria-current="page"`（只抛 `nav-select`，不自行改 current / 不改 URL），disabled 项的 `aria-disabled` + 移出 Tab，`v-model:collapsed`（232 ↔ 64）的 `aria-expanded` / `aria-controls` 与实例唯一 id，skip link 聚焦才可见并把焦点送到 main，600 宽纯 CSS 纵向降级（toggle 隐藏、label 可见、landmark 不重复）。新增 `scripts/smoke-pc-app-shell.mjs` 14 组；全量 Chrome / WebKit 各 **79/79**、**1222** 组断言；iOS 全量编译 **183** 页成功（只确认编译 / 启动，不代表 iOS 交互回归）。详见 [PC-ADAPTATION.md](./PC-ADAPTATION.md) 文末与 Pro `plans/vx-app-shell-plan.md`。

**第三十一批：跨组件无障碍收尾。** Modal / Drawer 打开时给面板外背景挂 `inert` + `aria-hidden`（遮罩保留可点），关闭 / 卸载恢复并收回 dialog 属性；NumberBox `invalid` 同步 `aria-invalid`；CheckboxGroup / RadioGroup / Tabs 补 `ariaLabel` 组名；Tabs 可选 `panelId` 让 tab 的 `aria-controls` 指向业务面板；CollapseItem 展开正文补 `region` + `aria-labelledby`。详见 [PC-ADAPTATION.md](./PC-ADAPTATION.md)、[PC-CAPABILITY-MATRIX.md](./PC-CAPABILITY-MATRIX.md) 与 `pages/demo/pc-a11y-closeout/pc-a11y-closeout`。

PC 交互是可选的 Web 增强，默认值是 `legacy`，不改变已有页面。首批覆盖按钮、链接、输入/表单语义、Modal / Drawer 焦点、Select 锚点下拉和表格排序表头；第二批补 checkbox、radio、switch 及其分组键盘 / ARIA；第三批补 Tabs 的 tablist / roving 键盘导航；第四批补 Collapse 的 disclosure button、aria-expanded 与收起正文 inert；第五批补 NumberBox 的图标按钮语义与边界禁用；第六批补 Slider 的 slider 语义和键盘步进；第七批补 Rate 的滑块语义与半星键盘步进；第八批补 Pagination 的上一页 / 下一页按钮语义；第九批补 SegmentedControl 的 radiogroup 与 roving 选择；第十批补 Steps 的可点击步骤按钮语义与当前步骤标记；第十一批补 Tag 的可关闭按钮语义；第十二批补 BackTop 的 PC 焦点环与输入法组合态；第十三批补 Progress 的只读进度条语义；第十四批补 Pro Upload 的添加 / 预览 / 删除 / 重试按钮与上传中进度语义；第十五批补 Pro TreeView 的 tree / treeitem、aria-level / setsize / posinset 与 roving 键盘导航；第十六批补 Pro Dropdown 的 disclosure button、region 面板、方向键 / Home / End、Esc 归还焦点与 Tab 离开收起；第十七批补 Picker 的滚轮列 listbox / option / aria-selected / aria-activedescendant、方向键 / Home / End、Enter 确定、Esc 取消、Tab 循环与焦点归还。同批补 Pro Cascader 的内联 group / 每列 listbox / option、单一 roving 停靠点、方向键 / 左右 / Home / End / Enter·Space、面包屑回退与 aria-current。同批补 NoticeBar 的整条可点入口 / 关闭叉并列 button、aria-labelledby 名称、disabled 与关闭后的焦点接续，不加 aria-live。第十八批补 vx-popup 的通用浮层 / dialog 双模式：默认不补 dialog 语义、不抢焦点也不强制 trap；显式 dialog 才有 role / aria-modal / ariaLabel、焦点进入与归还、Tab 圈定、背景 inert + aria-hidden；关闭叉可键盘、栈顶 Esc，多实例 / 嵌套 / vx-select / 600 回退都覆盖。第十九批补 vx-calendar 的 ARIA date picker grid：group + 以月份标题命名的 grid、星期 columnheader、日期 gridcell（日期 / 星期 / 今天 / 区间端点 / 标记 + aria-selected / aria-disabled / aria-current）；整月单一 roving Tab 停靠点，方向键按天按周、Home / End、PageUp / PageDown / Shift 跨年与跨月；翻页按钮本地化命名与 Enter / Space；动态 min / max、mode 切换、locale、多实例与 popup 焦点 / 栈顶 Esc。同批补 vx-countdown 的只读 role=timer + aria-live=off 与每帧完整 aria-label（含单位、locale、英文单复数、毫秒十分位）；不进 Tab、无焦点环、数字盒不单独挂 aria；time / show* 动态对账，legacy / 600 回退收回属性。同批补 vx-rolling-news 的当前可见条透明 button 代理（和内容同级、pointer-events:none、不包插槽）、text → id → 「第 N 条」名称与 ariaLabel 覆盖、Enter / Space 原 click、disabled 与动态 items / 空列表焦点接续；不加 aria-live。 同批补 vx-code-input 的单原生 input PC 读屏语义：根 role=group + ariaLabel（空回退本地化），原生 input 的 aria-label / aria-describedby / aria-description 给出位数与已填位数（未填完 / 已填完、密码 / 只读 / 已停用 / 输入有误）与 aria-invalid，视觉格子 aria-hidden；只读 / 禁用沿用不渲染 input，状态写在 group；legacy / 600 全收回。 同批补 vx-color-picker 的预设色板 + HEX 输入组语义：group 名称取 ariaLabel / label / 本地化「颜色」，每个色块是名称含 #RRGGBB 的命名 button + aria-pressed，单一 roving 停靠点（方向键 / Home / End 移焦，Enter / Space 选色）；HEX 输入补 aria-label / aria-invalid / aria-describedby，3 位展开与大小写归一、空值回车清空、外部 v-model、动态 props / locale / disabled 与 600 回退；不做 SV 色域或 alpha。第二十批补 Pro vx-data-checkbox 的 checkbox 组语义：整组 role=group（ariaLabel → 根节点原 aria-label → 本地化「数据选择」），每项 role=checkbox + aria-checked；按 APG 每个可用项保留独立 Tab 停靠点（无 roving、方向键不移动），Space 切换、Enter 留给外层、repeat / isComposing 忽略；disabled 保留 vx-pc-focusable + aria-disabled + 移出 Tab；外部 v-model / v-model:values、未知 / 重复值、max / exceed、options 重排 / 增删 / relabel、动态 disabled、locale、空 / null options 与 600 回退对账。 同批补 vx-toast 的非模态 PC 语义：不补 dialog / aria-modal / 焦点陷阱，无 tabindex / 焦点环、不抢焦点；桌面下整层 pointer-events:none、只有提示盒接指针，页面交互不被阻塞；可见盒子与图标 / 图片 aria-hidden，唯一隐藏 live region 用 status + polite（warning / danger 用 alert + assertive）+ aria-atomic 播报一次；重复 show / open() 清空再写回可重播；duration 自动关 / 0 常驻 / 点击盒 / close() / 外部 show=false / 卸载清 live；动态 text / type / show、多实例、长文本换行与 600 回退。 同批补 vx-gallery 的图片查看 dialog：根 role=dialog + aria-modal + aria-label（ariaLabel → 本地化「图片预览」），aria-describedby 指向视觉隐藏的「图片 N/M · 当前 description」polite live 状态；不做 JS Tab 圈定，背景 inert + aria-hidden，Tab 沿 关闭 → extra → 删除；打开焦点进 dialog 根，Esc / 关闭 / 外部 show=false / 最后一张被删后归还打开者；关闭叉、删除是命名 button，← / → / Home / End 切图并忽略 repeat / isComposing，Esc 关闭，与嵌套 select / popup 共用层栈；滑动 / 双击缩放保留、current 夹取、items 动态增删重排按 id 跟随、closable / showCounter / showDescription、ariaLabel / locale、坏图占位与 600 回退。 同批补 vx-bubble-popup 的气泡菜单 PC 语义：items 是 menu / menuitem，selected 时整列 menuitemcheckbox + aria-checked（不用 aria-pressed）、disabled 的 aria-disabled + tabindex=-1 与箭头 / Home / End 跳过，单一 roving Tab 停靠点、Enter / Space 同出口，Esc 走共享层栈并归还焦点；content / extra 是命名 group（不是 dialog / 不 trap，插槽里的 button / vx-input 保留自己的语义）；动态 selected / disabled / items、外部 v-model:show 不抢焦点、多气泡层栈、placement / align 与溢出、600 回退。 同批补 vx-datetime 的滚轮日期时间 PC 语义：面板 dialog / aria-modal + ariaLabel → title → 本地化「日期时间选择」，每列按字段本地化命名的 listbox / option + aria-selected / aria-activedescendant，aria-describedby 指向跟 format 一致的当前值 status；方向键上下步进 / Home / End、左右换列、Enter 确认、Esc 取消（复用 vx-popup 层栈），Tab 取消 → 各列 → 确定循环、打开进第一列 / 关闭归还与动态列重建接回；年份范围 / 步长 / 当月天数按候选生成，动态 props / 外部 v-model / locale / 600 回退重新对账。 第二十一批补 vx-list-cell：可点行由覆盖整行的透明 role=button 代理进入单一 Tab 停靠点（与内容同级、不包 default / prefix / extra 插槽、pointer-events:none；鼠标仍走 root @click.stop），Enter / Space 走原 click 并忽略 repeat / isComposing；名称包含 title / description / value，ariaLabel 可覆盖（默认空、null 保护），默认插槽用 aria-labelledby 引用可见内容，空内容回退本地化「列表项」；可点行的可见文案与箭头 aria-hidden；clickable=false 不渲染代理；disabled 保留 role + vx-pc-focusable 但 aria-disabled + tabindex=-1 且不抛 click；动态禁用 / clickable=false / 删除获焦行按 DOM 顺序接续焦点，列表重排 / title 动态 / locale / 多实例 / 600 回退重新对账。 第二十一批补 Pro vx-count-to 的 PC 读屏：不套 role / aria-live，动画数字 aria-hidden，唯一视觉隐藏 text 承载稳定读数（ariaLabel → 本地化「数值」+ 与可见文本同源的 formatValue 结果，含 prefix / suffix / 千分位 / 小数位）；补间期间读屏直接给目标值（不逐帧改字），finish 落定与最终文本一致，reset 回 from；不进 Tab、无焦点环、不抢焦点；动态 value / duration / decimals / separator / prefix / suffix / ariaLabel / locale 对账，ariaLabel 清空 / null 不粘旧 locale；legacy / 600 收回隐藏节点与 aria-hidden，显式 ariaLabel 仍写回 root；prefix / suffix 的 null 保护。 第二十一批补 vx-image-group：整组 role=group + 名称 ariaLabel → 根节点原 aria-label → 本地化「图片组」；clickable 的每张缩略图是独立 Tab 停靠点的命名 button，名称 item.alt → item.ariaLabel → 本地化「第 N 张图片，共 M 张」；Enter / Space 走原 click(index, item) 并忽略 repeat / isComposing，img alt 只放显式说明；静态组不成为 button；可点组的空 src / 坏图占位仍是命名 button / 独立 Tab 停靠点，占位图标 aria-hidden；重复 src、空 id 各占独立停靠点；删获焦图接同下标下一张、空组卸载并把焦点交下一站；clickable / size / shape / direction / offset / wrap / ring 动态、keyed 重建、locale / null、legacy / 600 回退均对账；无 disabled / loading / 最大数量。 第二十一批补 vx-swiper（Pro）的 carousel 语义：根 group + aria-roledescription=carousel + ariaLabel → 本地化「轮播图」，每屏 group + slide，名称带「第 N 张，共 M 张」并拼 item.ariaLabel → title → alt；非当前屏 inert + aria-hidden，img alt 按 alt → title → ariaLabel → 计数补齐；指示器整条 aria-hidden，不做 tablist / 逐点 Tab。多张时根节点一个键盘停靠点：横向 ←→ / 纵向 ↑↓、Home / End，loop 首尾相接、非 loop 边界停住，忽略 repeat / isComposing / 修饰键且只认根目标。自动轮播 hover 暂停、离开恢复，焦点进入 / 指针 / 键盘换页转手动，startAutoplay() 或 autoplay 回 true 清除手动，不加 aria-live；动态 items / 移除当前项夹取 / 空 items / goTo 越界夹取 / ariaLabel 清空 / locale / 600 回退对账，触摸拖拽 / 回弹 / 动画 / 事件参数不变，没有 v-model:current。 第二十一批补 Pro vx-circular-progress 的只读 progressbar 语义：根节点 role=progressbar、aria-valuemin=0 / aria-valuemax=100 / 收敛后的 aria-valuenow / aria-valuetext（text 非空覆盖，否则一位小数百分比），名称 ariaLabel → 根节点原 aria-label → text → 本地化「进度」，清空 / null 不粘旧值；不进 Tab、无焦点环、不做假 slider；中心数值与默认插槽桌面下 aria-hidden，不与 valueText 读两遍；半圆 / 自定义 width / direction 与动态 size / color 只改外观，600 / legacy 只收回语义，legacy 显式 ariaLabel 仍写回根节点。 第二十二批补 vx-image 的图片底座 PC 语义：只有调用方实际绑定 @click 的实例才在桌面下成为命名 button（alt → ariaLabel → 本地化「图片」），单一 Tab 停靠点，Enter / Space 走原 click（忽略 repeat / isComposing），`vx-pc-focusable` 焦点环；没有 @click 的静态图保持展示态、不生成 button / Tab。新增可选 alt / ariaLabel；PC 下内部 img 的 alt 只放显式说明（没有就 alt=""，不把 URL / 文件名当描述），load 后对账；loading / error / 空 src 占位图标 aria-hidden，交互态用 aria-description 说明状态（errorText → 本地化「图片加载失败」）。动态 src / alt / ariaLabel / locale、多实例、keyed 重建、@click 监听切换、600 回退都对账；不改 load / error / click 出口、长按 / 缩放、object-fit / 宽高 / 圆角 / 懒加载 / 占位 / fade；无 clickable / disabled / 插槽 / preview。 第二十二批补 Pro vx-rich-text：正文只有真正可点的片段进入 Tab——链接沿用 vx-link 的 role=link（同一链接文字跨样式边界也合并成一个停靠点，空 / 无 href / javascript: 地址只剩文字，不把整段正文卷进名称，getLinks 同样合并），代码复制 / 图片 / embed 是命名 button（本地化「复制 ts 代码」/ alt → 当前 locale「图片 N」/ title →「嵌入内容」），Enter / Space 走原 click 出口并忽略 repeat / isComposing。image-click(src, index) → preview(index, srcs) → vx-gallery / preview=false 只抛 image-click、iframe-click(src, title)、selectable / 选择 / 剪贴板复制保持；Tab 沿 DOM 链接 → 复制 → 图片 → embed，全局焦点环 2px / -3px / currentColor，满幅图补只在 focus-visible 出现的同值覆盖层；content / format / baseUrl / linkAction / selectable / preview / copyable / locale 动态对账，document keydown 只挂一次，content / baseUrl / emptyText 的 null 当空串，legacy / 600 回退。静态标题 / 列表 / 表格不变成 button，白名单不变。 第二十二批补 vx-tips 的非模态提示语义：不补 dialog / aria-modal / 焦点陷阱 / 自动聚焦，根节点无 tabindex / 焦点环；text 模式视觉正文与图标 aria-hidden，唯一视觉隐藏 live region 按 default / primary / success / info → status + polite、warning / danger → alert + assertive + aria-atomic 播报，空 live 先插入、下一拍写文案，重复 show / open() / 改 text·type 可重播，position / duration 不重播，自动关闭 / close / 外部 show / 卸载不重复播报；默认插槽不隐藏插槽，改在内容容器挂 live 语义，插槽里的链接 / 按钮保留自己的 role。closable 的关闭叉是独立命名 button（「关闭提示 + text」随 locale），Enter / Space 走同一 close 并忽略 repeat / isComposing，整条 box 不包 button，Tab 能进能出；桌面显示且 closable 时进共享层栈，Esc 只关栈顶（可与 vx-popup 等叠层），非 closable 不占栈不拦 Esc；关闭 / 自动关闭 / 卸载时焦点在提示内会归还打开者，可重开。duration=0 常驻、自动关闭、外部 show、动态 text / type / position / duration、多实例、空 text / null 与 600 / legacy 收回全部对账；z-index / 动画 / 贴边 / safe area / offset / maxWidth / pointer-events 不变，无遮罩不锁滚动。与 toast 的 hidden live、countdown 的 aria-live=off 不冲突。 第二十二批补 Pro vx-video：native 沿用 uni-video 原生控件不叠自绘；custom 中心点击区是唯一播放 / 暂停 button（aria-label 播放 / 暂停 / 重播，暂停时 v1 中央图标在 PC 下 inert / aria-hidden / tabindex=-1 作装饰、不嵌套 button），静音 aria-pressed + 静音 / 取消静音，全屏 / 重试 Enter·Space 走原 click 出口；进度条只读 progressbar（0–100 / valuenow / 与时间同源 valuetext / 本地化名称），不进 Tab、不伪装 slider 也不绑方向键 seek；无全局 Space 监听、不抢插槽 input / 页面滚动 / 外层快捷键，Esc 退全屏；新增 ariaLabel → title → 本地化「视频」名称，装饰图标 / cover aria-hidden，无 disabled / 自定义 loading；动态 src / controls / show* / locale / muted、错误 / 空 src / reload / 多实例对账，v-if 重建用 structure tick 重接 activator，错误重试失败 / 退全屏焦点接回对应按钮；legacy / 600 收回新增语义（v1 原有 Web role / tabindex / aria-label 保留）。 第二十二批补 Pro vx-guide：遮罩上的非模态 dialog（role=dialog、tabindex=-1，不写 aria-modal、不做 JS Tab 圈定）：有标题时 aria-labelledby 标题、aria-describedby 正文 + 隐藏的本地化步骤读数，无标题回退正文、全空回退本地化名称。遮罩覆盖的背景 inert + aria-hidden，背景按钮不能 Tab；气泡、遮罩 / 描边与高亮目标路径保留，遮罩 / 描边只 aria-hidden 不 inert（closeOnMask 点击与 250ms 保护窗不变）。打开 / 切步焦点进气泡，上一页 / 下一页 / 完成沿用 vx-button，仅 view 的跳过补 name / role=button / tabindex=0 / vx-pc-focusable / Enter·Space；Esc 走共享层栈栈顶并等同 skip，忽略 repeat / isComposing；finish / skip / 遮罩 / Esc / 外部 show=false 按边界归还打开者，背景属性引用计数恢复。current 越界夹取、空 steps 解锁、填回重测；title / content / placement / radius / showSkip / showIndex / holePadding / locale 动态重测；目标不存在整屏遮罩、重复 target 取首个、移动 / 滚动不自动跟随（refresh() / resize 才重测）；多实例共享层栈，600 / legacy 撤回全部 PC 语义；新增 vx.guide.label / vx.guide.stepIndex 三语文案，无新 prop。 第二十三批补 Pro vx-msg：静态结果 / 空状态展示，不加 status / alert / aria-live / aria-modal / tabindex，也不把整块做成 button；只有可读文案时才 role=group（不是 landmark）并用 aria-labelledby（title，否则 description → 默认插槽文案 → extra 文案）+ aria-describedby（有 title 时 description），全空不造角色。内建图标圆字形 aria-hidden，icon / 默认 / extra 插槽不隐藏。primaryText / secondaryText 仍是 vx-button：文本名称、Enter / Space、loading / disabled 时 aria-disabled + tabindex=-1 且保留 vx-pc-focusable，不重复 aria-label、不包第二层 button；获焦动作被禁用 / loading / 清空后焦点按下标接续同组可用动作或文档下一站。title / description / type / icon / iconVariant / showIcon / size / 外部 loading·disabled 动态对账，null 按空串保护；fill / 版式 / 动画不变，没有新 prop / locale 文案；600 / legacy 收回 role / aria-* / glyph aria-hidden，1440 恢复。 第二十三批补 Pro vx-drag-list：桌面下是可排序的 list（role=list / listitem + aria-posinset / aria-setsize，每行名称带隐藏的「第 N 项，共 M 项」，不是 listbox、没有 aria-selected）；根名 ariaLabel → 根节点原 aria-label → 本地化「可排序列表」，清空 / null 不粘旧 locale。可拖行是独立 Tab 停靠点 + vx-pc-focusable + aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown"；Alt+↑ / ↓ 一步重排，只认行目标，忽略 repeat / isComposing / 修饰键，普通方向键与插槽输入不劫持；disabledIndexes 行 aria-disabled + tabindex=-1 并保留焦点环类，crossGroup=false 夹组、true 与指针 targetAt 同槽位。成功一步各抛一次 drag-end 与 change（不抛 drag-start、不进 dragging / locked / guard），首尾 / 边界 no-op；唯一隐藏 status + polite + atomic live 播报新位置。焦点按 item 引用 / id / key / JSON 等价跟原行，获焦行被删或动态禁用接原槽位后→前的可移动行；items 写回 / 外部倒序 / 同 id 新对象后仍跟原 item，插槽控件 / 列表外焦点不抢。draggable=false / disabled 没有任何 tabindex / 快捷键 / 提示 / 假操作（disabled 根 aria-disabled=true）；600 / legacy 全收回，显式 ariaLabel 仍写回。指针长按 / 自动滚 / placeholder / 手柄 / change 参数不变；另补 Web mouseup 同步 click 绕过透明守卫的 capture 拦截。 第二十三批补 Pro vx-scroll-list：可翻页时根 role=region + aria-label（ariaLabel → 根原 aria-label → 有 aria-labelledby 时不用默认 → 本地化「横向滚动列表」）+ aria-orientation=horizontal + aria-describedby 指向隐藏「第 N 页，共 M 页」；指示器纯视觉 aria-hidden，单页 / 空态收回。pageCount>1 时根唯一 Tab 停靠点（tabindex=0 / vx-pc-focusable；Chrome 自动可聚焦的 uni-h5 内部滚动 div 写 tabindex=-1），←→ 按卡步长、PageUp / PageDown 按页、Home / End 首尾，忽略 repeat / isComposing / 修饰键；边界不 preventDefault、滚轮不监听不锁页；动态 items 夹 scrollLeft 并重算页 / 圆点 / 隐藏读数（含末页变非末页）、viewport 重测、initialIndex 首帧定位；空数组 / 单项 / 获焦根收回接下一站；600 / legacy 收回。 第二十三批补 Pro vx-slide-verify：整区命名 group（ariaLabel → 本地化「滑块拼图验证」）+ hint / 键盘说明 describedby + 隐藏 polite status live；手柄是真 slider（aria-valuemin / max / now / text 用实测可移动像素，同 tolerance 的 CSS px，不泄缺口坐标），方向键 4px / Shift 16px / Home / End，Enter·Space 才走原 release / settle，Esc 复位；loading / verifying / 成功锁定 / 失败等待时 aria-disabled + tabindex=-1 但保焦点；刷新 icon-only 与错误重试是命名 button 并有焦点接续；disabled 保留 vx-pc-focusable；legacy / 600 保留原 Web slider 语义，收回新增 ARIA。 第二十三批补 Pro vx-chart：唯一 role=img 根不改渲染 / 命中 / 事件，PC 下 aria-description 按已清洗数据生成系列 / 分类 / 扇区 / 指标、极值、缺失与上限摘要，summary 可覆盖、ariaLabel 优先旧 label，空 / null 回「无有效数据。」；无 tabindex / 键盘选择 / 假数据点 DOM，600 / legacy 只收回新增摘要。 第二十四批补 Pro vx-divide-list：可点格子是覆盖整格的透明 role=button 代理（和内容同级、pointer-events:none、不包插槽），名称按 value → label → 显示中的角标拼（0 / 长数字照读、有 image 时 value 被替换就不读、空段不补分隔符、全空回退本地化项名、item.ariaLabel 可覆盖）；dot → badgeText → 计数封顶按显示文本并入；内置 value / label / 图片 / 角标 / 分隔线在可点格 aria-hidden，默认插槽用 aria-labelledby 引可见内容；根 role=group 命名 ariaLabel → 根节点原 aria-label → aria-labelledby 优先 → 本地化「分隔列表」；clickable=false 不成为控件，disabled 保留 role + vx-pc-focusable 但 aria-disabled + tabindex=-1；Enter / Space 走原 click 并忽略 repeat / isComposing；动态禁用 / clickable 关闭 / 删空获焦格接续焦点，items 增删 / 重排 / relabel / 多实例 / locale / 600 往返对账。 同批补 Pro `vx-image-cropper` 的裁剪区键盘 / 状态语义：桌面 root `role=group`（`ariaLabel` → 根节点原 aria-label → 本地化「图片裁剪」）+ `aria-describedby` 键盘说明与隐藏当前值（缩放 / 范围 / 旋转 / 偏移），唯一 Tab 停靠点；方向键平移 10px / Shift 40px、+ / - 1.1 倍、PageUp / PageDown 1.25 倍、Home / End 到 minScale / maxScale，忽略 repeat / isComposing / 修饰键；键盘只走 engine.pan / zoomBy / zoomTo → paint → commitChange，拖拽松手才 change；没有内建确认 / 取消 / 导出按钮，不伪造 Enter / Esc；disabled / 空 src / 加载中 / 坏地址保留名称说明但 tabindex=-1 + aria-disabled，600 / legacy 收回并把焦点交下一站；aspectRatio / shape / 上下限 / src / 输出尺寸 / reset / rotate / zoomBy / showGrid / maskOpacity 动态对账；新增可选 `ariaLabel` 与三语 `vx.imageCropper.{label,hint,value,disabled,boundary}`。 第二十四批补 Pro `vx-waterfall` 的卡片入口：桌面下根 `role=group`（`ariaLabel` → 根节点原 aria-label → 有 aria-labelledby 时不用默认 → 本地化「瀑布流」）；`clickable` 时每张卡是覆盖整卡的透明 `role=button` 代理（和内容同级、`pointer-events:none`、不包默认 / extra 插槽，没有 button 套 button）。名称 `item.ariaLabel` →（默认插槽时）可见插槽文案 → 标题 / 说明 /「价格」/「原价」/ meta / tag / 图片说明（新增 `item.alt` → 本地化「商品图片」）；重复文案只念一次、长标题全文、全空回退位置。可点默认卡片的正文 / tag / 内置图片 `aria-hidden`；extra 与默认插槽保留自己的语义与 Tab；内部 img alt 在 load 后补。Enter / Space / 读屏 click 同 `click(item, index)` 出口，忽略 repeat / isComposing / 修饰键；disabled 保留 role + `vx-pc-focusable` 但 aria-disabled + tabindex=-1；clickable=false 不渲染代理。重排 / 列数 / 宽度 / balance 重新分列 / refresh() 后焦点按 item 身份接回新入口（extra / 插槽控件按卡内序）；删除 / 禁用 / clickable 关闭按旧平铺位置之后 → 之前接续，再退文档下一站。不改 balance / flow、列宽、ratio 预留、卡片样式与 aspectFill 裁剪，不冒充 list；600 / legacy 收回全部属性与 alt。新增可选组件 `ariaLabel`、`item.alt`、`item.ariaLabel` 与三语 `vx.waterfall.{label,separator,price,originalPrice,image,item}`。 第二十四批补 Pro vx-virtual-list：保留窗口切片、spacer 与 loadmore 数学；PC 根 role=list（ariaLabel → 根节点原 aria-label → aria-labelledby 优先 → 本地化「虚拟列表」），窗口行 listitem + aria-setsize / aria-posinset，aria-describedby 指隐藏「共 N 项，当前第 X 项」（首个可见项，不写 aria-live，原 token 合并）；loadingMore 根 aria-busy，loading 期间由 vx-loadmore 内的 vx-loading 唯一承担 status + polite + atomic（外层 wrapper 让出，第二十六批调整），noMore / 空态 emptyText 时才由 wrapper 承担。根唯一 Tab 停靠点（items 非空 tabindex=0 + vx-pc-focusable，内部 uni-h5 滚动 div tabindex=-1），行不 tabindex；↑↓ 一行、PageUp / PageDown 一屏、Home / End 首尾，只认根目标，忽略 repeat / isComposing / 修饰键，边界不 preventDefault；不挂滚轮。插槽按钮焦点所在行被虚拟化卸载时接回根，仍在 DOM / 用户移走不抢，清空 / legacy 按文档顺序接下一站；动态增删 / 重排 / buffer 0 / 小大 itemHeight / 空与 1 条 / 并发 loadmore / 末页不足 / 600 legacy 对账。同批补 vx-signature（Pro）的 canvas 读屏语义：桌面根 group 名称 ariaLabel → 本地化「手写签名」，aria-describedby 指隐藏说明 + 空 / 已签笔数·采样点数 / 已禁用 / placeholder / 失败状态，不写 aria-live；canvas aria-hidden 且无 tabindex，绘制本身仍需指针 / 触屏，不造键盘手写 / OCR / 提交；键盘清空 / 撤销 / 导出 / 确认用外层 vx-button 调 expose 方法，原触摸 / 鼠标笔迹、penColor·penWidth·bgColor 重放、CSS×dpr 导出与 error 回调不变；600 / legacy 收回新增语义、显式 ariaLabel 写回。 第二十五批补 vx-avatar 的 PC 语义：只在真可点时是命名 button（Enter / Space 走原 click 并忽略 repeat / isComposing），静态头像是 role=img 展示件；名称 alt → ariaLabel → text → 本地化图标名 → 当前 locale 用户头像，空 / 空白 / null 逐级回落、不用 URL，内部 img alt 只放显式说明并在 load 后对账；首字 / 图标字形 aria-hidden；clickable 动态关掉 / 卸载时焦点按文档 Tab 顺序接下一站，600 / legacy 收回 role / tabindex / aria-label / alt / aria-hidden / 焦点环类。同批复核并补强 vx-virtual-list（focusout / 指针聚焦根 / describedby token 合并 / 尾部真实首项）、vx-image-cropper（describedby 合并 / 导出画布 aria-hidden）、vx-waterfall（禁用获焦入口交接 / 卡内序号 / 条件插槽）、vx-divide-list（条件默认插槽）。第二十六批补 vx-time-axis 的只读 list 语义：根 role=list，名称 ariaLabel → 根节点原 aria-label → 有 aria-labelledby 时不用默认 → 本地化「时间轴」；有可读文案的记录是 listitem + aria-setsize / aria-posinset，有 title 的阶段 aria-level=1、其后无 title 的事件 aria-level=2（不造 heading / grid / 嵌套 list），空白 / 纯空白记录不占 listitem 也不计数。竖线 / 节点图标 / 圆点 aria-hidden，title → description → time 按 DOM 顺序读，长说明全文、重复 title / time 各自一条；不加 Tab / 焦点环 / 键盘监听 / aria-live，没有 click / active / direction / 插槽。items 动态增删、重排、空 / null / null 项、ariaLabel 清空 / null / locale、多实例与 600 / legacy 收回全部对账；新增可选 ariaLabel 与三语 vx.timeAxis.label。同批补 vx-loading 的只读 status：桌面行内 role=status + aria-live=polite + aria-atomic，名称取 text，空串 / 纯空白 / null 才写本地化「加载中」aria-label（有文案时不写，避免读两遍），不 tabindex / 无焦点环 / 不抢焦点 / 不写 aria-busy；一行多实例各自 status。overlay=true 仍是通用 loading 不是 dialog：背景 inert + aria-hidden、祖先滚动宿主临时 tabindex=-1，Tab / 程序化 focus 回不到背景，不自动聚焦转圈，关闭按引用恢复属性并只在焦点仍落 body 时归还打开者；mask=false 的 shield 继续挡点击，zIndex / maskColor / 动画不变。vx-loadmore 的 wrapper 让出 status，由内层 vx-loading 唯一承担（vx-virtual-list loading 期间同口径），noMore / emptyText 才由 wrapper 承担。wrap / type / size / variant / layout 只改外观；text / overlay / locale 动态对账，600 / legacy 收回全部语义。 第二十六批补 Pro vx-loader：只读加载状态，不是 button / dialog。桌面根 role=status + aria-live=polite + aria-atomic，无 aria-label / aria-busy / tabindex / 焦点环、不抢焦点；视觉动画与文案整层 aria-hidden，唯一可读名称在视觉隐藏的 .vx-loader__sr（先以空节点入 DOM、下一拍才写名称；text → description → 本地化「加载中」，两段用本地化逗号；text="" 只留动画仍回退，text=null 同未传，不粘旧 locale）。overlay 仍挡点击：PC 只给背景兄弟 inert + aria-hidden（引用计数，多 overlay 不互相 inert），根 / 遮罩 / 点击盾都不 inert，不补 dialog / aria-modal、不做 Tab 圈定，无关闭 / Esc；背景 inert 后焦点掉 body，关闭 / 卸载 / 600 legacy 时归还 opener。delay 延迟 / 取消 / 再显示；variant / size / layout / type / color / panelColor 只改外观、不重写 live 文本；字符串 null 保护，zIndex null / 空串 / 非法回 1050；mask=false 仍挡，maskColor / zIndex / 原触摸遮罩与动画不变；600 / legacy 收回全部语义。 第二十六批补 vx-list-view 的分组可读结构：桌面根 role=group（不冒充 list / listitem，不加 tabindex / button / 点击 / 焦点环），名称按 ariaLabel → 根节点原 aria-label → 调用方 aria-labelledby → title → description → 本地化「列表分组」，title 是 role=heading + aria-level=2 且每实例生成稳定唯一 title / description id；有 title 时说明走 aria-describedby，无 title 用 description 作名称时撤掉 describedby 不重复；两者都空回退 locale 默认名。默认插槽的 vx-list-cell / vx-button / vx-link / 自带 heading / 嵌套 list-view 保留自己的语义与 Tab；动态 title / description / ariaLabel / locale、同名分组、keyed 重排、空 / 条件 slot 与模态内 id 唯一性对账；600 / legacy 收回全部新增语义，不改 card / plain 样式、标题内边距、插槽布局与文字换行。 第二十七批补 vx-badge 的只读读屏语义：不加 role / aria-live / tabindex / 焦点环；桌面下可见胶囊整只 aria-hidden，唯一读屏文本是视觉隐藏的 .vx-badge__sr（ariaLabel → 根节点原 aria-label 快照 → text → value 显示文本；超过 max 的 99+ 默认读本地化「超过 99」，不再念「99加号」）。text 优先 / 空串回 value / text="0" 照读；dot 优先且无 ariaLabel 时纯装饰不读；value 0 / 负数 / NaN 隐藏，小数取整、超大数封顶。absolute 不改定位与插槽排版，插槽保留语义、读数并入按钮 / 链接的可访问名称一次；ariaLabel 空 / 空白 / null 回默认、不粘旧 locale；动态 value / text / max / dot / ariaLabel / locale 与显示→隐藏→再显示对账，600 / legacy 收回 mark aria-hidden 与 sr 节点，显式 ariaLabel 仍写回根节点。 第二十七批复核补缺（第二十六批 vx-loading）：两个 overlay 同屏不再互相 inert，祖先 tabindex=-1 改引用计数并在任一关闭顺序下不残留，opener 共享；smoke 17→18 组。 第二十七批补 vx-grid 的可选组级名称：纯布局容器只给根节点 role=group（不是 landmark，不冒充 list / listitem / grid），名称 ariaLabel → 根节点原 aria-label → 调用方 aria-labelledby → 本地化「宫格 / 宮格 / Grid」；显式名称生效时先摘下调用方 labelledby（算名里 labelledby 本来优先），清空 / null 写回；调用方撤掉 labelledby 时清旧引用回落默认名。根无 tabindex / 焦点环 / button / 点击 / 键盘，不改写插槽里的 heading / link / button / 嵌套 list-view / 嵌套 grid，不把槽内文字当组名；600 / legacy 回收 role / aria-*。第二十七批补 vx-grid-item 的整格透明 button 代理、可读名称 / ariaLabel、disabled 与动态焦点接续：每个可点格一个 Tab 停靠点，Enter / Space 走原 click 并忽略 repeat / isComposing，clickable=false 不聚焦，disabled 保留 role + vx-pc-focusable 但 aria-disabled + tabindex=-1，名称 ariaLabel → title + description → 默认插槽文案 → 本地化「宫格项」；可点格文案 / 图标 / 图片 aria-hidden，extra 保留语义；动态 clickable / disabled / title / description / index / columns / keyed 重排 / 删除 / 图片 load·error 对账，600 / legacy 全部收回（显式 ariaLabel 仍写回根）。 第二十七批补 vx-no-data 的静态空态组语义：桌面根 role=group（不是 live region / button / dialog，无 tabindex / aria-live / 点击 / 键盘监听、不抢焦点），名称 ariaLabel → 根节点原 aria-label → 调用方 aria-labelledby → 默认插槽文案 → text → description → 本地化「空状态」，显式 ariaLabel 先摘 labelledby、清空 / null 写回；逐实例生成 text / description / copy id 作 labelledby，description 有主文案时走 describedby 且成为名称时不重复；内建线稿 / glyph / image 整层 aria-hidden，icon 插槽不隐藏；默认动作仍是 vx-button（原 action 出口、Enter / Space、忽略 repeat / isComposing），extra 插槽按钮保留语义不并入组名；actionLoading / disabled / actionText 清空后获焦动作接续下一站；600 / legacy 收回全部新增属性、只写回显式 ariaLabel。 第二十七批补 vx-icon 的装饰默认 / 显式语义 / 独立可点语义：无显式名称时桌面根与字形节点 aria-hidden，不把 role=img / tabindex 加到全部图标；ariaLabel / aria-labelledby 让静态图标成为 role=img，只有真绑定 @click 且有名称才是命名 role=button + tabindex + Enter / Space 原 click 出口（repeat / isComposing 忽略）；无名称的 @click 不发无名按钮，hit 只撑 44×44。
 第二十八批补 vx-watermark 的 PC 读屏语义：Web 既有的整层 aria-hidden 平铺水印保留（legacy / 600 也不收回），根节点不隐藏、默认插槽照常可读可 Tab；桌面下新增可选 ariaLabel，只在 hasMark 时渲染一次 .vx-watermark__sr，不逐 tile 重复、不凭空造隐藏正文；content / image / gap / fontSize / color / opacity / rotate / zIndex 与图片失败、locale 动态对账；600 / legacy 收回 sr 并把显式 ariaLabel 写回根节点 aria-label。同批复核修 vx-no-data 动态改绑 aria-labelledby 停在首次快照的缺口。 第二十八批补 vx-qrcode 的 PC 读屏语义：二维码是图形信息，桌面根 role=img，可读名称 ariaLabel → 根节点原 aria-label → 调用方 aria-labelledby → 当前 locale「二维码：内容 / 二維碼：內容 / QR code: content」；text 为空读 emptyText，超容量读 errorText，空串仍回本地化空态。可见方阵（含 logo）与空 / 错误态整层 aria-hidden，名称只读一次；无 tabindex / 焦点环 / 键盘 / aria-live。text / level 重新编码并同步名称与错误态；emptyText / errorText / locale 即时对账；color / bgColor / margin / logo / logoSize / size / width 只改外观；logo 失败只收图标层、不破坏方阵与名称；600 / legacy 收回 role / aria-* 并写回显式 ariaLabel。同批复核修 vx-grid-item 默认插槽动态文案不刷新入口名称的缺口。 第二十八批补 vx-nomore 的静态收尾读屏语义：不设 role / status / aria-live / tabindex / 焦点环，也不抢焦点；有可见文案时保持普通文本并直接读原文，dot=true 却没有可见文字时由唯一视觉隐藏的 .vx-nomore__sr 读一次本地化「没有更多了」，或用可选 ariaLabel / 根节点原 aria-label；text 空串 / 纯空白且 dot 关闭时只留装饰线、不凭空造默认名；line 与 dot 都是 aria-hidden；显式名称生效时原文 aria-hidden 避免读两遍，清空 / null 回当前原文或当前 locale 的 dot 默认名；动态 text / dot / line、locale、size / color、多条收尾与 vx-loadmore 并排不重复同一句；600 / legacy 收回 sr 与 aria-hidden，只写回显式 ariaLabel 根节点 aria-label 并保留根节点原 aria-label 快照；不改分隔线 / 圆点 / 间距 / 上下留白 / color 规则。 第二十八批补 vx-skeleton（Pro）的 PC 加载语义：显示骨架时根节点是唯一 role=status + aria-live=polite + aria-atomic + aria-busy=true，名称 ariaLabel → 根节点原 aria-label 快照 → 调用方 aria-labelledby → 当前 locale「加载中 / 載入中 / Loading」，各段占位块整层 aria-hidden；有默认插槽且 loading=false 时加载状态全部收回、根节点回到原 aria 快照，真实内容照常可读可 Tab；无插槽时始终按骨架状态对账；loading 卸载带焦点的插槽内容时按文档顺序交下一站，不伪造焦点恢复；600 / legacy 收回新增语义，只写回显式 ariaLabel；布局 / 高度 / 尺寸 / 动效 / 扫光不改。 第二十八批补 vx-loadmore 的只读尾部状态语义：桌面根节点是整块唯一 role=status + aria-live=polite + aria-atomic，名称 ariaLabel → 根节点原 aria-label → 调用方 aria-labelledby → text → 本地化「加载中」；text 为空也回退「加载中」，内层 vx-loading 只做 aria-hidden 展示，不再叠第二套 live；type / size / variant 只改外观（不重写名称 / 不重播），多个实例与相邻 vx-nomore 各自清晰；不写 aria-busy，600 / legacy 全收回。第二十八批复核补 vx-no-data 嵌套插槽只认本实例直接子节点、grid-item / no-data 的 style / class / hidden 可见性变化经属性观察重算名称。
 第二十八批补 vx-barcode 的 PC 图形读屏语义：桌面根 role=img + 可读名称（默认当前 locale「条码：<实际编码内容>」，EAN-13 补齐校验位；新增可选 ariaLabel → 根节点原 aria-label → 调用方 aria-labelledby → 默认名，显式名压过 labelledby、清空 / null 写回；清空 / 空白 / null 回当前 locale，不粘旧值）。底板 / 循环的条与模块 / 空态占位 / 可见 showText 桌面下整层 aria-hidden，读屏一次；showText=false 名称仍含值。无效 / EAN-13 校验位不对 / 非数字 / 空 / null / 超长读明确错误或空态，不伪造成功；无 tabindex / 焦点环 / 键盘 / 点击 / aria-live；不改编码 / 静区 / 尺寸 / 颜色 / 文本位置；动态 text / format / showText / width / height / size / margin / color / bgColor / locale 对账；600 / legacy 收回语义并恢复 root 原 aria 快照。 第二十九批补 vx-text 的 PC 按钮语义：只有 clickable=true 且有可显文本时根节点才是 role=button + tabindex=0 + vx-pc-focusable 的单一 Tab 停靠点，名称与 aria-label 取显示后（格式化后）文本，Enter / Space 走原 click(格式化文本) 并忽略 repeat / isComposing；clickable=false / selectable / copyable 保持静态不进 Tab，空串 / 纯空白 / null 不留可聚焦无名节点，数字 0 照读；disabled 保留 role + 焦点环类但 aria-disabled + tabindex=-1 且不触发 click / copy；maxLines 只截断视觉，可访问名称仍是完整显示文本；phone / amount / bank-card / id-card 格式化后的值才是 aria / click / copy 文本，currency / decimals / format 的 null 按默认（¥ / 2 / none）处理；clickable 时先摘会压过 aria-label 的调用方 aria-labelledby，退出按钮 / 600 / legacy 写回并还原调用方 aria-label；动态 text / format / clickable / disabled / maxLines / locale 与 keyed 重排对账。copyable 仍只有原长按，PC 不新增 Tab 停靠点或假 Ctrl/Cmd+C，键盘复制由业务提供命名 vx-button。同批复核补第二十八批根 aria-label 快照跨 600 往返 / 桌面动态改写、loadmore 动态 aria-labelledby 被显式名称压过等缺口。
 第二十九批补 vx-footer 的 PC 链接语义：只有有可读 text 的链接各自成为独立的 role=button + tabindex=0 + vx-pc-focusable 停靠点（名称取自身 text，没有 href 不冒充 link，不加逐链接 aria-label）；空串 / 纯空白 / null 不成空按钮，重复文案各自独立；Enter / Space 走原 click 出口一次（原 link 对象）并忽略 repeat / isComposing；分隔线 aria-hidden，copyright 是普通文本；不做 contentinfo landmark（同页可多只 / 嵌套），不新增 ariaLabel / 默认名，调用方 root 的 role / aria-* 原值保留。链接数量 / text / value / color / fixed / locale 动态对账，获焦链接被删或变空后按同槽位 → 前一个有效入口 → 文档下一站接续；600 / legacy 收回。第二十九批补 vx-section 的 PC 标题栏语义：标题 / 说明默认不是 heading，可选 `headingLevel` 1–6 只给 `title` prop 写 `role=heading` + `aria-level`；`clickable` 时整条是透明 button 代理（与 heading / extra 同级、不包插槽），Enter / Space 原无参数 click 并忽略 repeat / isComposing，`clickable=false` 不渲染代理；名称 `ariaLabel` → title + description（默认 / suffix 插槽取可见文案）→ 本地化「区块」，extra / prefix 不并入名称、extra 内控件保留自身语义与 Tab；marker / divider aria-hidden；动态 clickable / title / description / locale、空内容卸载、keyed 重建焦点接续；600 / legacy 收回并保留调用方 root role / aria。
 第二十九批补 vx-landscape 的压屏窗 PC 对话层：桌面下把面板当 modal dialog（role=dialog / aria-modal / tabindex=-1），名称 ariaLabel → 调用方 aria-labelledby → 本地化「活动浮层」；焦点进正文第一可聚焦节点（无则关闭叉，再无则面板），Tab 圈定；关闭叉 icon-only 命名 button（Enter / Space、忽略 repeat / isComposing），关闭叉 / maskClosable 遮罩 / Esc / 外部 v-model:show=false 统一清理并归还打开者；背景 inert + aria-hidden 但遮罩留白名单可点，共享层栈只让栈顶处理 Esc / Tab（嵌套 vx-select 先关上层）；动态 ariaLabel / labelledby / width / position / zIndex / closable / 内容 / locale 对账，多实例叠加、马上重开与 600 legacy 往返均对账。 第二十九批补 vx-card 的 PC 入口语义：桌面只有 clickable=true 才多一个覆盖整卡的透明 role=button 代理（和 head / body / foot 同级、pointer-events:none、不包任何插槽，不造 button 套 button；default / prefix / extra / suffix 里的 vx-button / vx-link / vx-input 保留自己的语义、Tab 与 click）。单一 Tab 停靠点 + vx-pc-focusable 2px / -3px / currentColor 焦点环，Enter / Space 走原无参数 click 并忽略 repeat / isComposing，鼠标仍走 root 的 @click.stop。名称只取一段：ariaLabel → 根节点原 aria-label → 调用方 aria-labelledby → title → content（无默认插槽）→ footer（无 suffix 插槽）→ 当前 locale「卡片」；被选中的自有原文由代理的 aria-labelledby 承载一次（aria-hidden 仍参与名称计算），meta 与其余文案照常可读。内置头像装饰桌面整只 aria-hidden、内部 img alt 写空，坏图回落 title 首字或默认 user 图标。动态 clickable / title / meta / content / footer / ariaLabel / avatar / avatarShape / size / locale、keyed 重建 / 多实例 / v-for 倒序改名重新对账；撤销 clickable / 整卡卸载 / keyed 重建按文档顺序接焦点下一站，插槽控件焦点不抢。没有 disabled / loading。600 / legacy 收回语义，显式 ariaLabel 写回根节点，根 aria-label 快照跨 600 保留；不改 padding / 背景 / 圆角 / 阴影 / header 行布局 / 插槽行为。
 第三十批补 vx-col 的 PC 布局边界复核（纯布局，本批无新增 ARIA / props / 事件，只做验证与文档）：根节点不写 role / tabindex / aria-label / aria-hidden，不冒充 list / group / grid，不进 Tab、无焦点环；插槽里的 vx-button / vx-link / vx-input 与调用方自写的 role / aria 保留自己的语义与 Tab。span=0 / 负 span / 断点 0 走 vx-col--hidden 的 display:none：内容同时离开 Tab 顺序与 Chrome 可访问树，列根不补 aria-hidden；断点 576 / 768 / 992 / 1200 只按窗口宽度（不是父容器），600↔1440 只改 width / class，仍可见列内的焦点与 role / aria 保留，被隐藏列由浏览器移走焦点、宽屏回来不自动抢回。offset / span 收口到 24-span，push / pull 取净值，只改 left 视觉位置（不改占位 / DOM / Tab / 读屏顺序，不用 CSS order）；span=24、空 slot、嵌套 row/col、多实例、容器宽度变化都有覆盖；列与行 overflow:visible，焦点环不裁。同批复核补 vx-text：获焦文本按钮因 clickable=false 或文本变空失去按钮资格时，按文档 Tab 序接下一站，不落 body。
 第三十批补 vx-white-space 的 PC 布局复核（纯布局、无需 ARIA）：空占位没有文本 / 插槽 / 事件，根节点不加 role / aria-label / aria-labelledby / aria-describedby / aria-live / aria-hidden / tabindex，也不补 separator / group / list；Chrome ariaSnapshot 为空，AX 只有无名称 generic 容器、不可聚焦，Tab 从前站直接到后站。size 三档 8 / 12 / 16；height 带单位（px / rpx / % / var() / vh）盖过 size，0px 合法零高度，负数 / 缺单位 / 数字 / 非法值回落当前档位，height / bgColor null / 非字符串按未传处理；CSS.supports 值校验修掉 uni-h5 动态合法 → 非法时旧行内值残留。bgColor 只是装饰底色，非法 / null 回透明。插入 / 移除 / 动态高度 / 底色改变不动阅读顺序、无障碍树与焦点；多实例 / 嵌套 flex / flex-shrink 不压扁；600 / legacy 与 1440 的 DOM / 属性 / 高度一致。新增 pages/demo/pc-white-space/pc-white-space.uvue、pages.json 路由、probe 第 80 节与 scripts/smoke-pc-white-space.mjs（12 组）；没有新增 props / 事件 / 插槽 / locale 文案。
 第三十批补 vx-wing-blank 的 PC 布局复核（布局组件，无需 semantic）：桌面 / legacy 都不加 role / aria-label / aria-labelledby / aria-describedby / aria-live / tabindex / aria-hidden，不隐藏插槽、不补 list / group / region；slot 里 vx-button / vx-input 保留语义、Tab 与 2px / -3px / currentColor 焦点环（padding / overflow 不裁）。size sm / md / lg = 8 / 12 / 16，gap 带单位盖过 size、0 合法，负数 / 非法 / null 回 size（修 null .length 与动态非法 gap 残留旧行内 padding）；无 slot 不渲染、多子不叠、嵌套相加；父级 flex / grid min-width:0 长文本换行；600 / legacy ↔ 1440 DOM / 属性 / padding 一致。新增 pages/demo/pc-wing-blank/pc-wing-blank.uvue、pages.json 路由、probe 第 77 节与 scripts/smoke-pc-wing-blank.mjs（15 组）；API / changelog 同步。第三十批复核补 vx-section：legacy 动态改根 aria-label 的 baseline 同步（smoke 19 → 20）。

 第三十批补 vx-sticky 的 PC 可访问性验证（布局容器，**本批验证为主**，不新增 ARIA / props / 事件 / locale）：根、ruler、吸顶条、body、占位、分割线都不加 role / tabindex / aria-* / aria-live，吸顶切换不播报；条内 vx-button / vx-link 保留自己的名称、角色、Tab 与 2px / -3px / currentColor 焦点环。scrollTop 驱动的未吸顶 → 吸顶 → 回退只在状态变化时 change，fixed 的 top = 安全区 + offsetTop、left / width 沿用 root、占位 = 实测条高；焦点与 aria 树跨状态保持。默认 z-index 10 低于导航 20 与 1000 档弹层，吸顶时 header 可点，vx-modal 1020 打开时盖住它、Esc 归还 opener。动态 offsetTop / zIndex / shadow / bgColor / liquidGlass、window 与内嵌 scroll-view、多 sticky 独立计数不重叠、长内容、空 default 插槽、600 legacy 都验证；玻璃态 pointer-events 仍 auto、bgColor 让位、shadow / divider 不画、无 ARIA 改变。null / 非法值保护：offsetTop / zIndex / scrollTop 回 0 / 10 / 0，bgColor 非字符串按空串。新增 pages/demo/pc-sticky/pc-sticky.uvue、pages.json 路由、probe 第 82 节与 scripts/smoke-pc-sticky.mjs（19 组）；API / changelog 同步。

 第三十批补 vx-divider 的 PC 分隔语义：静态分隔线，不是控件、不是可调分隔条。桌面下无文字是 `role="separator"` + `aria-orientation=horizontal / vertical`，不写 `tabindex`、不进 Tab、无焦点环 / aria-live，不挂空 aria-label，也不给所有线同一句默认名。带文字仍是同一个 separator，名称只取一份：`ariaLabel`（新增可选，trim）→ 根节点原 aria-label → 调用方 aria-labelledby → 可见 text；文字节点与两侧线段 aria-hidden，只读一次「separator：名称」，不重复念正文。`align` 只决定画几段线（left 右线 / right 左线 / center 两侧），`dashed` / `spacing` / `color` / `height` / `text` / `direction` 动态只改外观与 orientation，竖线 / 空 text / null 即时收回旧文字名；`ariaLabel` 清空 / null 逐级回落，不粘旧 locale，显式名先摘 labelledby、清空写回。新增可选 `decorative=true`（默认 false）桌面整条 aria-hidden、无 role / 名称。600 / legacy 收回 role / aria-orientation / aria-* 与子节点 aria-hidden，恢复 root 原属性，显式 ariaLabel 按旧 attrs 写回根；text / color / height / spacing / ariaLabel 的 null 保护。不改 1px 线高、横线上下 12 / 竖线左右 16 外边距、13 / 20 文字 / 颜色；无插槽 / 点击 / 键盘。
 第三十批补 vx-row 的 PC 布局复核（纯布局，不新增 ARIA / props / 事件 / locale）：行 / 列不写 role / tabindex / aria-label / aria-labelledby / aria-describedby / aria-hidden / aria-live，不冒充 list / listitem / group / grid，不进 Tab、无焦点环 / 键盘监听；justify 六值 / align 四值 / wrap / gutter / lineGutter 动态只改视觉，DOM 与 Tab 顺序不变；span=0 / 断点隐藏只 display:none（不 aria-hidden / 不禁用 tabindex，恢复同一节点），嵌套 / 长文本 / 大量列 / 动态 class·style / keyed 重建 / 600 legacy 无新语义。wrap=false 的 12×span8 压成一行时列宽约 1/12，按钮 / 输入仍可聚焦、输入与 Enter 触发，文案不裁切（既有 flex 算法不改）。修：v-for 0 项 / 全列 span=0 的空行仍留负 lineGutter 会把后文上拽 → vx-col 报可见性，vx-row 只在有可见列时铺负外边距。同批复核补 vx-card 初始 600 legacy 的根 aria-label carry（smoke 14 组）。

```ts
import { vxSetInteractionMode } from '@/uni_modules/vaporix-ui/libs/interaction'

vxSetInteractionMode('auto')
```

- `auto`：Web 上宽于 768px 且主指针为 `fine` 时启用；其他环境保持旧交互。
- `desktop` / `touch`：验收和强制回退。
- `legacy`：默认值。

规范、交互契约、已实现范围和已知边界见 [PC-ADAPTATION.md](./PC-ADAPTATION.md)；组件标签与后续规划见 [PC-CAPABILITY-MATRIX.md](./PC-CAPABILITY-MATRIX.md)。Pro 演示工程的 `pages/demo/pc-user/pc-user` 是首批完整流程，`pages/demo/pc-controls/pc-controls` 是第二批表单控件，`pages/demo/pc-tabs/pc-tabs` 是第三批标签页导航，`pages/demo/pc-collapse/pc-collapse` 是第四批折叠面板，`pages/demo/pc-number-box/pc-number-box` 是第五批数字输入框，`pages/demo/pc-slider/pc-slider` 是第六批滑动选择器，`pages/demo/pc-rate/pc-rate` 是第七批评分，`pages/demo/pc-pagination/pc-pagination` 是第八批翻页导航，`pages/demo/pc-segmented-control/pc-segmented-control` 是第九批分段控制器，`pages/demo/pc-steps/pc-steps` 是第十批步骤条，`pages/demo/pc-tag/pc-tag` 是第十一批标签，`pages/demo/pc-back-top/pc-back-top` 是第十二批返回顶部，`pages/demo/pc-progress/pc-progress` 是第十三批进度条，`pages/demo/pc-upload/pc-upload` 是第十四批图片上传，`pages/demo/pc-tree-view/pc-tree-view` 是第十五批树形视图，`pages/demo/pc-dropdown/pc-dropdown` 是第十六批筛选栏，`pages/demo/pc-picker/pc-picker` 是第十七批联动选择，`pages/demo/pc-cascader/pc-cascader` 是同批级联选择，`pages/demo/pc-notice-bar/pc-notice-bar` 是同批通告栏，`pages/demo/pc-popup/pc-popup` 是第十八批弹出层，`pages/demo/pc-calendar/pc-calendar` 是第十九批日历，`pages/demo/pc-countdown/pc-countdown` 是同批倒计时，`pages/demo/pc-rolling-news/pc-rolling-news` 是同批滚动消息，`pages/demo/pc-code-input/pc-code-input` 是同批验证码输入框，`pages/demo/pc-color-picker/pc-color-picker` 是同批取色器，`pages/demo/pc-data-checkbox/pc-data-checkbox` 是第二十批数据选择器，`pages/demo/pc-toast/pc-toast` 是同批轻提示，`pages/demo/pc-bubble-popup/pc-bubble-popup` 是同批气泡菜单，`pages/demo/pc-datetime/pc-datetime` 是同批日期时间选择，`pages/demo/pc-list-cell/pc-list-cell` 是第二十一批列表行，`pages/demo/pc-image-group/pc-image-group` 是同批图片组合，`pages/demo/pc-swiper/pc-swiper` 是同批轮播图，`pages/demo/pc-circular-progress/pc-circular-progress` 是同批环形进度，`pages/demo/pc-image/pc-image` 是第二十二批图片底座，`pages/demo/pc-rich-text/pc-rich-text` 是同批富文本，`pages/demo/pc-tips/pc-tips` 是同批消息提示，`pages/demo/pc-video/pc-video` 是同批视频，`pages/demo/pc-guide/pc-guide` 是同批新手引导，`pages/demo/pc-chart/pc-chart` 是第二十三批图表可访问摘要，`pages/demo/pc-msg/pc-msg` 是同批提示页，`pages/demo/pc-slide-verify/pc-slide-verify` 是同批滑块拼图验证，`pages/demo/pc-divide-list/pc-divide-list` 是第二十四批分隔列表，`pages/demo/pc-image-cropper/pc-image-cropper` 是同批图片裁剪，`pages/demo/pc-virtual-list/pc-virtual-list` 是同批虚拟列表，`pages/demo/pc-signature/pc-signature` 是同批手写签名，`pages/demo/pc-avatar/pc-avatar` 是第二十五批头像，`pages/demo/pc-time-axis/pc-time-axis` 是第二十六批时间轴读屏，`pages/demo/pc-loading/pc-loading` 是同批加载状态，`pages/demo/pc-list-view/pc-list-view` 是同批列表分组，`pages/demo/pc-badge/pc-badge` 是第二十七批徽章读屏，`pages/demo/pc-grid/pc-grid` 是第二十七批宫格组语义，`pages/demo/pc-grid-item/pc-grid-item` 是第二十七批宫格项 PC 语义，`pages/demo/pc-no-data/pc-no-data` 是第二十七批空状态语义，`pages/demo/pc-icon/pc-icon` 是第二十七批图标 PC 语义，`pages/demo/pc-qrcode/pc-qrcode` 是第二十八批二维码读屏，`pages/demo/pc-nomore/pc-nomore` 是第二十八批没有更多读屏，`pages/demo/pc-loadmore/pc-loadmore` 是第二十八批加载更多状态语义，`pages/demo/pc-footer/pc-footer` 是第二十九批页脚链接语义，`pages/demo/pc-section/pc-section` 是第二十九批区块标题栏语义，`pages/demo/pc-landscape/pc-landscape` 是第二十九批压屏窗对话层语义，`pages/demo/pc-card/pc-card` 是第二十九批卡片入口语义，`pages/demo/pc-divider/pc-divider` 是第三十批分割线分隔语义，`pages/demo/pc-col/pc-col` 是第三十批栅格列布局边界，`pages/demo/pc-white-space/pc-white-space` 是第三十批上下留白纯布局复核，`pages/demo/pc-wing-blank/pc-wing-blank` 是第三十批左右留白布局复核，`pages/probe/pc-interaction/pc-interaction` 是 H5 探针。完整 PC 演示页入口与操作说明见 Pro 库 README。

## 开发约定

1. `<script setup>`，不写 `lang`。5.31 起默认按 TypeScript 编译。
2. 组件不写 UTS，原生插件才放 `utssdk/`。
3. `size` 只有 `sm | md | lg`，默认 `md`。
4. 样式只用单个 class，组合态写成一个，例如 `vx-button--plain-primary`。
5. 新组件补独立演示页，并在 `catalog.ts`、`pages.json` 和组件库 readme 登记；新令牌同时改亮色、暗色和 `DESIGN.md`。

## 授权

| 范围 | 内容 | 许可 |
| --- | --- | --- |
| 免费层 `vaporix-ui` | 63 个组件、1112 个图标、设计令牌 | [MIT](./LICENSE)，个人和商业项目都能用 |
| 高级层 `vaporix-ui-pro` | 表格、虚拟列表、图表、视频等 38 个组件 | 单独销售，见 [Pro 组件](https://www.vaporix-ui.com/docs/pro) |

图标来自 Phosphor 2.1.2（MIT），许可全文在 `uni_modules/vaporix-ui/libs/icons/LICENSE`。

## 参与贡献

Fork 本仓库，新建 `feat/组件名` 分支，提交后发 Pull Request。

问题和建议提到 [Issues](https://gitee.com/DonkeySmall/vaporix-ui/issues)。觉得好用，点个 Star。
