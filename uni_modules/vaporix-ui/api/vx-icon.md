# vx-icon

图标。**1112 个：core 112 + extend 1000**，Phosphor 2.1.2，每档都有 regular / fill。core 随 `variables.css` 默认加载；extend 默认不加载，用到时引入 `libs/style/icons-extend.css`。

## 示例

```vue
<vx-icon name="search" />
<vx-icon name="check" type="success" />
<vx-icon name="heart" variant="fill" />
<vx-icon name="trash" color="var(--vx-color-danger)" />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| name | `VxIconName` | — | 图标名，见下表；类型由 `libs/icons/codepoints.ts` 生成 |
| size | `sm` \| `md` \| `lg` | `md` | 14 / 18 / 22，对应 `--vx-icon-*` |
| type | `primary` \| `success` \| `info` \| `warning` \| `danger` \| `default` | `default` | 语义色；warning 使用 `warning-ink` |
| variant | `regular` \| `fill` | `regular` | 线性 / 实心；两套共用同一组 name 和码点 |
| color | string | `''` | 局部颜色，接受 CSS 值，通常传 `var(--vx-color-*)` |
| hit | boolean | `false` | 单独可点时撑出 44×44 热区（`--vx-hit-size`），字形居中；装饰图标不开 |
| ariaLabel | string | `''` | 可读名称；图标有独立含义，或带 `@click` 的独立入口时传。空 / 空白 / null 时不发无名按钮；纯装饰图标不要传 |

**core / extend**：core 112 个默认加载；extend 1000 个需要额外引入扩展字体样式，`vx-icon` 会按名字自动选字体：

```ts
import '@/uni_modules/vaporix-ui/libs/style/icons-extend.css'
```

`VX_ICON_CORE_NAMES`、`VX_ICON_EXTEND_NAMES`、`VX_ICON_TIER` 可用来做筛选或构建期检查。core 112 与 extend 1000 共用同一组名字和码点；下表列 core 的 10 类，extend 只列数量。

### Core 112

| 分类 | 数量 | 图标 |
| --- | ---: | --- |
| 导航 | 14 | `chevron-right`、`chevron-down`、`arrow-left`、`arrow-right`、`arrow-up`、`arrow-down`、`chevron-left`、`chevron-up`、`home`、`map-pin`、`globe`、`compass`、`locate`、`map` |
| 动作 | 25 | `close`、`check`、`plus`、`minus`、`search`、`settings`、`trash`、`copy`、`download`、`upload`、`share`、`refresh`、`filter`、`more-horizontal`、`more-vertical`、`external-link`、`link`、`send`、`zoom-in`、`zoom-out`、`qr-code`、`save`、`power`、`log-in`、`log-out` |
| 编辑 | 7 | `edit`、`bold`、`italic`、`underline`、`align-left`、`align-center`、`align-right` |
| 状态 | 12 | `info`、`alert-circle`、`alert-triangle`、`check-circle`、`close-circle`、`help-circle`、`clock`、`loader-circle`、`battery`、`wifi`、`sun`、`moon` |
| 对象 | 18 | `eye`、`calendar`、`user`、`lock`、`unlock`、`eye-off`、`star`、`heart`、`bookmark`、`shield`、`key`、`users`、`contact`、`building`、`briefcase`、`smartphone`、`laptop`、`id-card` |
| 通信 | 8 | `bell`、`mail`、`phone`、`inbox`、`message-circle`、`message-square`、`phone-call`、`mic` |
| 媒体 | 8 | `play`、`pause`、`volume-high`、`volume-mute`、`audio-lines`、`video`、`camera`、`headphones` |
| 文件 | 6 | `image`、`file`、`folder`、`file-text`、`files`、`paperclip` |
| 布局 | 6 | `list`、`list-checks`、`layout-dashboard`、`grid-2x2`、`menu`、`table` |
| 商务 | 8 | `shopping-cart`、`wallet`、`package`、`gift`、`receipt`、`credit-card`、`truck`、`tag` |

### Extend 1000

| 分类 | 数量 |
| --- | ---: |
| 导航 | 110 |
| 动作 | 114 |
| 编辑 | 64 |
| 状态 | 107 |
| 对象 | 350 |
| 通信 | 55 |
| 媒体 | 59 |
| 文件 | 58 |
| 布局 | 42 |
| 商务 | 41 |
| **合计** | **1000** |

完整扩展名单以 `VX_ICON_EXTEND_NAMES` 和文档站为准；不在 readme 重复 1000 行。码点以 [`libs/icons/codepoints.ts`](libs/icons/codepoints.ts) 为准。

## 说明

- 图标默认是展示件，不触发点击；单独可点时开 `hit` 撑出 44×44 热区，点击事件绑在组件上即可。按钮、单元格里的图标不开 `hit`，热区由外层控件提供。
- `sm` 14 / `md` 18 / `lg` 22。`sm` 只放简单轮廓，齿轮、日历这类复杂图形用 `md` 或 `lg`。
- `regular` 线性、`fill` 实心，名字和码点同一套。`fill` 给选中和强调，同一组不要混用。
- 用到 extend 图标必须引入 `icons-extend.css`，否则字形不加载；core 组件不依赖它。
- 图标名是公开契约：只追加、不改名、不复用。
- 字体随包分发，不依赖网络：App 和小程序内嵌 base64，Web 用 woff2，extend 分四段按 `unicode-range` 只下用到的段。


## PC 交互（第二十七批）

- **默认装饰**：没有显式名称时，桌面下根节点 `aria-hidden="true"`，字形节点也隐藏，读屏不会念出字体码点；不给所有图标加 `role="img"`，静态图标不进 Tab。
- **显式含义**：给 `ariaLabel`（模板写 `aria-label` 也会按 kebab-case 绑到这个 prop），或调用方写 `aria-labelledby`，图标就是 `role="img"` + 可读名称，仍不 tabindex。名称按 `ariaLabel` → `aria-labelledby`；`ariaLabel` 生效时会摘下调用方的 `aria-labelledby`，清空 / null 再写回。调用方自己写 `role` / `aria-hidden` 时不覆盖。
- **独立可点**：只有真的绑定 `@click`（`vnode.props.onClick`）**且**有可读名称时，PC 下才是 `role="button"` + `tabindex="0"` + `vx-pc-focusable` 的单一 Tab 停靠点（焦点环沿用全局 2px / -3px / currentColor）。Enter / Space 走根节点原 `click` 出口（保留 `@click` 的参数与修饰符），忽略 `repeat` / `isComposing`。没有 `ariaLabel` / `aria-labelledby` 的 `@click` 图标**不会**变成无名按钮，仍是装饰 `aria-hidden`（鼠标点击照旧）。
- **hit** 只撑 44×44 热区，不单独赋予交互语义：只 `hit` 没 `@click` 仍是装饰；有名称的 `@click` 不带 `hit` 也仍是 button，只是没有 44px 热区。
- **动态对账**：`name` / `size` / `type` / `variant` / `color` / `hit` 只改字形与外观，不动语义；`ariaLabel` 清空 / null、同一实例增删 `@click`、keyed 重建后重新对账。可点图标获焦时撤掉 `@click` / `ariaLabel`，焦点按文档 Tab 顺序接下一站。
- **600 / legacy** 收回 `role` / `tabindex` / `aria-label` / `aria-hidden` / 焦点环类，显式 `ariaLabel` 仍按旧 attrs 写回根节点。不改字体码点、`line-height`、hit 44px 布局与颜色主题；Web 字形包了一层 `.vx-icon__glyph` 便于单独 `aria-hidden`。
- 演示页 `pages/demo/pc-icon/pc-icon`；冒烟 `scripts/smoke-pc-icon.mjs`。
