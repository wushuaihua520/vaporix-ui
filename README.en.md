<p align="center">
	<img src="static/logo.png" width="88" height="88" alt="Vaporix UI">
</p>

<h1 align="center">Vaporix UI</h1>

<p align="center">
	High-performance, polished, native-rendered components<br>
	AI writes it right · native rendering in vapor mode · liquid glass · long-term support
</p>

<p align="center">
	63 components · 1112 icons · light and dark tokens · MIT free tier
</p>

<p align="center">
	<a href="https://www.vaporix-ui.com/en">Docs</a> ·
	<a href="https://www.vaporix-ui.com/en/components">Components</a> ·
	<a href="https://www.vaporix-ui.com/en/docs/install">Install</a> ·
	<a href="https://www.vaporix-ui.com/en/ai">AI pack</a> ·
	<a href="https://ext.dcloud.net.cn/plugin?id=30837">Plugin market</a> ·
	<a href="https://www.vaporix-ui.com/en/docs/pro">Pro components</a> ·
	<a href="uni_modules/vaporix-ui/changelog.md">Changelog</a> ·
	<a href="README.md">简体中文</a>
</p>

<p align="center">
	<a href="https://www.vaporix-ui.com/en/docs/install"><img src="https://img.shields.io/badge/uni--app%20x-vapor%20mode-2b6be0?style=flat-square" alt="uni-app x vapor mode"></a>
	<a href="https://www.vaporix-ui.com/en/ai"><img src="https://img.shields.io/badge/AI-ready-7c3aed?style=flat-square" alt="AI-ready skill pack"></a>
	<a href="https://www.vaporix-ui.com/en/docs/install"><img src="https://img.shields.io/badge/HBuilderX-5.31%2B-6b7280?style=flat-square" alt="HBuilderX 5.31 or newer"></a>
	<a href="https://www.vaporix-ui.com/en/components"><img src="https://img.shields.io/badge/components-63-2b6be0?style=flat-square" alt="63 components"></a>
	<a href="https://www.vaporix-ui.com/en/components/icon"><img src="https://img.shields.io/badge/icons-1112-0b7c46?style=flat-square" alt="1112 icons"></a>
	<a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-1a1d26?style=flat-square" alt="MIT license"></a>
</p>

<p align="center">
	Website: <a href="https://www.vaporix-ui.com">https://www.vaporix-ui.com</a>
</p>

<p align="center">
	<img src="static/readme/vaporix-ui_cover.jpg" alt="High-performance native components with a liquid glass option">
</p>

## Design language

Cool, low saturation, thin borders. Depth comes from whitespace and 1px borders; shadows are for overlays only. Tab bars, navigation, sheets and neutral buttons can switch to liquid glass.

| Item | Value |
| --- | --- |
| Tokens | Color, type, spacing, radius and height all come from `--vx-*`, one set per theme |
| Type | Page brand 28, section title 17, body 15, caption 13 |
| Controls | Heights 32 / 40 / 48, labels 14 / 16 / 18 |
| Radius | Controls 6 / 8 / 10, containers 8, edge panels 12 |
| Motion | Press 120ms, transition 220ms, spinner 700ms |

## Screenshots

<p align="center">
	<img src="static/readme/showcase-catalog.png" width="200" alt="Component catalog">
	<img src="static/readme/showcase-button.png" width="200" alt="Button demo">
	<img src="static/readme/showcase-card.png" width="200" alt="Card demo">
</p>

<p align="center">
	<sub>Catalog · buttons · cards (web demo; App builds are native)</sub>
</p>

## Why Vaporix UI

| Capability | Details |
| --- | --- |
| **AI-writable** | The official skill pack has the 100-component catalog, tokens and uvue constraints. It reads versions, proposes a mapping, then writes `.uvue` after you confirm. The free pack is on SkillHub and WorkBuddy; Pro recipes come with a license. |
| **Performance** | On Android and iOS, vapor mode compiles uvue into native views. AI-written and hand-written pages compile to the same native views; scrolling and press feedback stay native, and first paint does not wait on HTML. |
| **Polish** | Cool, low saturation, 1px borders. Type, spacing, radius and height all come from `--vx-*`, one set per theme. |
| **Native rendering** | Android and iOS builds are a native view tree. HarmonyOS, Web and WeChat mini programs use the same components. |
| **Liquid glass** | Tab bars, navigation, sheets and neutral buttons can switch to liquid glass. iOS 26 and newer get system liquid glass; iOS 15 to 25 fall back to system blur. Android, HarmonyOS and Web use blur. Mini programs use a solid fill. |
| **Long-term support** | The free tier is MIT and keeps shipping. Pro includes 12 months of 1.x updates from the purchase date, and delivered versions stay in the project. |
| **No missing pieces** | 63 components carry an empty project to launch; Pro only adds upgraded and heavy items. |
| **Copy and use** | `uni_modules` plus easycom: drop the folder in, import tokens, enable vapor mode. |
| **Multi-language** | Built-in copy ships in Simplified Chinese, Traditional Chinese and English; `vxSetLocale('en')` switches live like the theme. Add any other language with `vxSetMessages()`. |
| **Enough icons** | Phosphor 2.1.2, 112 core icons by default plus 1000 extended on demand. |

## AI pack

Give Vaporix UI to your AI instead of pasting docs back and forth.

| Item | Details |
| --- | --- |
| Pack | 100-component catalog, design tokens, uvue constraints, plus 4 free recipes: login, list, detail, form |
| Install | Paste the [skill URL](https://www.vaporix-ui.com/ai/vaporix-ai/SKILL.md) into your AI tool, or install from [SkillHub](https://skillhub.cn/skills/indiv-jerry/vaporix-ui) / [WorkBuddy](https://www.workbuddy.cn/share/asset?shareCode=ejPR8xquJkt41ttaomzRss&sig=88-islwI3seb1_rj) |
| Tools | Cursor, Claude Code, CodeBuddy, Trae, Qoder, WorkBuddy |
| Pro | Pro selection rules and 3 Pro recipes for table, upload and member pages, included with a Pro license |
| Limits | The AI writes; you build and verify. Pro source is never in the public pack |

The skill reads your `uni_modules` versions, `pages.json` and existing pages, then returns a page breakdown and a component mapping. Code comes after you confirm, followed by a pre-build checklist. Without `vaporix-ui-pro` installed, it will not emit Pro tags.

A read-only MCP server is ready: component search, component API, tokens and page validation. It becomes available after the npm release; see [MCP server](https://www.vaporix-ui.com/en/docs/mcp).

<a href="https://www.workbuddy.cn/share/asset?shareCode=ejPR8xquJkt41ttaomzRss&amp;sig=88-islwI3seb1_rj"><img src="https://www.vaporix-ui.com/ai/workbuddy-share.png" alt="WorkBuddy share card for the Vaporix UI Page Assistant" width="260" /></a>

## Quick start

| Item | Requirement |
| --- | --- |
| HBuilderX | 5.31 or newer |
| Project | uni-app x with vapor mode |
| Style isolation | 2.0 enabled in `manifest.json` |
| App animation | `@keyframes` needs 5.31+; spinners stay still on earlier builds |

**1. Drop in the module**

Copy `uni_modules/vaporix-ui` into your project's `uni_modules`, or import it from the [DCloud plugin marketplace](https://ext.dcloud.net.cn/plugin?id=30837). `pages/` and `App.uvue` belong to the demo.

**2. Import tokens**

App, in `App.uvue`:

```vue
<style>
	/* #ifndef WEB */
	@import "@/uni_modules/vaporix-ui/libs/style/variables.css";
	/* #endif */
</style>
```

Web, in `main.uts`:

```ts
// #ifdef WEB
import "@/uni_modules/vaporix-ui/libs/style/variables.css"
// #endif
```

**3. Enable vapor mode and pick a theme**

`manifest.json`:

```json
{
	"uni-app-x": {
		"vapor": true,
		"styleIsolationVersion": "2",
		"vapor-render-target": "bytecode"
	}
}
```

Put `vx-theme-light` or `vx-theme-dark` on the page root:

```vue
<template>
	<view class="vx-theme-light">
		<vx-input v-model="keyword" placeholder="Keyword" clearable />
		<vx-tag type="success" variant="soft" text="Done" />
		<vx-button text="OK" type="primary" size="lg" />
	</view>
</template>
```

Easycom auto-scans, so no `custom` regex is needed. Prop tables live in the [component docs](https://www.vaporix-ui.com/en/components).

You can also hand the [skill URL](https://www.vaporix-ui.com/ai/vaporix-ai/SKILL.md) to your AI tool and let it generate pages from a mapping. See the [AI pack](https://www.vaporix-ui.com/en/ai).

## Components

| Group | Count | Components |
| --- | :---: | --- |
| Basic | 6 | [Button](https://www.vaporix-ui.com/en/components/button) · [Icon](https://www.vaporix-ui.com/en/components/icon) · [Tag](https://www.vaporix-ui.com/en/components/tag) · [Badge](https://www.vaporix-ui.com/en/components/badge) · [Text](https://www.vaporix-ui.com/en/components/text) · [Link](https://www.vaporix-ui.com/en/components/link) |
| Form | 12 | [Input](https://www.vaporix-ui.com/en/components/input) · [Textarea](https://www.vaporix-ui.com/en/components/textarea) · [Number box](https://www.vaporix-ui.com/en/components/number-box) · [Radio](https://www.vaporix-ui.com/en/components/radio) · [Checkbox](https://www.vaporix-ui.com/en/components/checkbox) · [Switch](https://www.vaporix-ui.com/en/components/switch) · [Rate](https://www.vaporix-ui.com/en/components/rate) · [Datetime](https://www.vaporix-ui.com/en/components/datetime) · [Picker](https://www.vaporix-ui.com/en/components/picker) · [Calendar](https://www.vaporix-ui.com/en/components/calendar) · [Form](https://www.vaporix-ui.com/en/components/form) · [Form item](https://www.vaporix-ui.com/en/components/form-item) |
| Feedback | 11 | [Tips](https://www.vaporix-ui.com/en/components/tips) · [Toast](https://www.vaporix-ui.com/en/components/toast) · [Loading](https://www.vaporix-ui.com/en/components/loading) · [Load more](https://www.vaporix-ui.com/en/components/loadmore) · [No more](https://www.vaporix-ui.com/en/components/nomore) · [No data](https://www.vaporix-ui.com/en/components/no-data) · [Action sheet](https://www.vaporix-ui.com/en/components/actionsheet) · [Modal](https://www.vaporix-ui.com/en/components/modal) · [Drawer](https://www.vaporix-ui.com/en/components/drawer) · [Bubble popup](https://www.vaporix-ui.com/en/components/bubble-popup) · [Popup](https://www.vaporix-ui.com/en/components/popup) |
| Layout | 18 | [List view](https://www.vaporix-ui.com/en/components/list-view) · [List cell](https://www.vaporix-ui.com/en/components/list-cell) · [Card](https://www.vaporix-ui.com/en/components/card) · [Section](https://www.vaporix-ui.com/en/components/section) · [White space](https://www.vaporix-ui.com/en/components/white-space) · [Wing blank](https://www.vaporix-ui.com/en/components/wing-blank) · [Grid](https://www.vaporix-ui.com/en/components/grid) · [Grid item](https://www.vaporix-ui.com/en/components/grid-item) · [Row](https://www.vaporix-ui.com/en/components/row) · [Col](https://www.vaporix-ui.com/en/components/col) · [Image group](https://www.vaporix-ui.com/en/components/image-group) · [Collapse](https://www.vaporix-ui.com/en/components/collapse) · [Collapse item](https://www.vaporix-ui.com/en/components/collapse-item) · [Tabs](https://www.vaporix-ui.com/en/components/tabs) · [Sticky](https://www.vaporix-ui.com/en/components/sticky) · [Image](https://www.vaporix-ui.com/en/components/image) · [Divider](https://www.vaporix-ui.com/en/components/divider) · [Safe area](https://www.vaporix-ui.com/en/components/safe-area) |
| Navigation and display | 16 | [QR code](https://www.vaporix-ui.com/en/components/qrcode) · [Barcode](https://www.vaporix-ui.com/en/components/barcode) · [Watermark](https://www.vaporix-ui.com/en/components/watermark) · [Navigation bar](https://www.vaporix-ui.com/en/components/navigation-bar) · [Status bar](https://www.vaporix-ui.com/en/components/status-bar) · [Tab bar](https://www.vaporix-ui.com/en/components/tabbar) · [Footer](https://www.vaporix-ui.com/en/components/footer) · [Action bar](https://www.vaporix-ui.com/en/components/action-bar) · [Swipe action](https://www.vaporix-ui.com/en/components/swipe-action) · [Time axis](https://www.vaporix-ui.com/en/components/time-axis) · [Steps](https://www.vaporix-ui.com/en/components/steps) · [Progress](https://www.vaporix-ui.com/en/components/progress) · [Countdown](https://www.vaporix-ui.com/en/components/countdown) · [Rolling news](https://www.vaporix-ui.com/en/components/rolling-news) · [Notice bar](https://www.vaporix-ui.com/en/components/notice-bar) · [Avatar](https://www.vaporix-ui.com/en/components/avatar) |

The table covers the free tier; Pro is the next section.

## Pro components

37 components sharing the same `--vx-*` tokens and `vx-` prefix, sitting side by side in `uni_modules` so easycom scans both.

| Type | Components |
| --- | --- |
| Heavy items | [Table](https://www.vaporix-ui.com/en/components/table) · [Virtual list](https://www.vaporix-ui.com/en/components/virtual-list) · [Chart](https://www.vaporix-ui.com/en/components/chart) · [Upload](https://www.vaporix-ui.com/en/components/upload) · [Rich text](https://www.vaporix-ui.com/en/components/rich-text) · [Drag list](https://www.vaporix-ui.com/en/components/drag-list) |
| Composite | [Page](https://www.vaporix-ui.com/en/components/page): navigation bar, pull to refresh and load more in one tag |
| Selection and input | [Select](https://www.vaporix-ui.com/en/components/select) · [Cascader](https://www.vaporix-ui.com/en/components/cascader) · [Tree view](https://www.vaporix-ui.com/en/components/tree-view) · [Slider](https://www.vaporix-ui.com/en/components/slider) · [Segmented control](https://www.vaporix-ui.com/en/components/segmented-control) · [Data checkbox](https://www.vaporix-ui.com/en/components/data-checkbox) · [Code input](https://www.vaporix-ui.com/en/components/code-input) · [Keyboard](https://www.vaporix-ui.com/en/components/keyboard) · [Keyboard input](https://www.vaporix-ui.com/en/components/keyboard-input) |
| Display and motion | [Gallery](https://www.vaporix-ui.com/en/components/gallery) · [Swiper](https://www.vaporix-ui.com/en/components/swiper) · [Waterfall](https://www.vaporix-ui.com/en/components/waterfall) · [Scroll list](https://www.vaporix-ui.com/en/components/scroll-list) · [Index list](https://www.vaporix-ui.com/en/components/index-list) · [Divide list](https://www.vaporix-ui.com/en/components/divide-list) · [Pagination](https://www.vaporix-ui.com/en/components/pagination) · [Dropdown](https://www.vaporix-ui.com/en/components/dropdown) · [Circular progress](https://www.vaporix-ui.com/en/components/circular-progress) · [Count to](https://www.vaporix-ui.com/en/components/count-to) · [Skeleton](https://www.vaporix-ui.com/en/components/skeleton) · [Loader](https://www.vaporix-ui.com/en/components/loader) · [Msg](https://www.vaporix-ui.com/en/components/msg) · [Landscape](https://www.vaporix-ui.com/en/components/landscape) · [Guide](https://www.vaporix-ui.com/en/components/guide) · [Back top](https://www.vaporix-ui.com/en/components/back-top) |

See the [Pro page](https://www.vaporix-ui.com/en/docs/pro).

## Repository layout

This repository is also the demo project; the library is `uni_modules/vaporix-ui`.

```
vaporix-ui/
├── DESIGN.md                          Design values
├── App.uvue                           App entry, imports tokens outside web
├── main.uts                           Creates the app; imports tokens on web
├── manifest.json                      Vapor mode, style isolation 2.0
├── pages.json                         Routes, easycom and native tab bar
├── pages/
│   ├── index/index.uvue               Component catalog
│   ├── api/                           JS API catalog with examples
│   ├── mine/mine.uvue                 Theme and version
│   └── demo/
│       ├── shared/                    Catalog data, theme state, shared CSS
│       └── button/button.uvue         One page per component, 57 total
├── static/                            Tab bar icons, demo assets, README shots
└── uni_modules/vaporix-ui/
    ├── components/                    One directory per component
    ├── libs/style/variables.css       Tokens and core icon font faces
    ├── libs/style/icons-extend.css    Extended icon font faces (optional)
    ├── libs/                          JS modules: theme, form rules, dates, lunar, QR
    ├── readme.md                      Component API
    └── changelog.md                   Release notes
```

## Run locally

1. Open this directory in HBuilderX 5.31 or newer.
2. Confirm vapor mode is on in `manifest.json`. After moving machines, click "regenerate" for your own appid.
3. Run to a browser or a device. The browser build uses VDOM and does not represent App vapor rendering.

The demo has three tabs: 57 component pages, runnable examples for the `libs` modules, and theme plus version. Theme state lives in `pages/demo/shared/theme.ts`; switching `vx-theme-light` / `vx-theme-dark` on the page root swaps tokens.

To add a demo page, write `pages/demo/<name>/<name>.uvue`, register the route in `pages.json`, and add an entry to `DEMO_COMPONENTS` in `catalog.ts`.

## Conventions

1. `<script setup>` without `lang`. From 5.31 the default is TypeScript.
2. No UTS in components; native plugins go under `utssdk/`.
3. `size` is `sm | md | lg`, default `md`.
4. Single-class selectors; combined states use one class, such as `vx-button--plain-primary`.
5. A new component needs its own demo page plus entries in `catalog.ts`, `pages.json` and the library readme; new tokens go into both themes and `DESIGN.md`.

## Licensing

| Tier | Contents | License |
| --- | --- | --- |
| Free `vaporix-ui` | 63 components, 1112 icons, design tokens | [MIT](./LICENSE); personal and commercial use |
| Advanced `vaporix-ui-pro` | 37 components including table, virtual list, chart, video | Sold separately; see the [Pro page](https://www.vaporix-ui.com/en/docs/pro) |

Icons come from Phosphor 2.1.2 (MIT); the license ships at `uni_modules/vaporix-ui/libs/icons/LICENSE`.

## Contributing

Fork the repository, create a `feat/<component>` branch, commit, then open a pull request.

Report bugs and ideas in [issues](https://gitee.com/DonkeySmall/vaporix-ui/issues). A star is welcome if the library helps you.
