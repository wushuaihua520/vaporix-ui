# vx-white-space

上下留白。只占纵向空间，不放内容、不接点击、不画外框；宽度跟随父级，高度取间距令牌或自定义值。

## 示例

```vue
<vx-white-space />
<vx-white-space size="lg" />
<vx-white-space height="24px" />
<vx-white-space height="64rpx" />
<vx-white-space height="var(--vx-space-xl)" />
<vx-white-space size="sm" height="32px" />
<vx-white-space height="8px" bg-color="var(--vx-color-primary-soft)" />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| size | `sm` \| `md` \| `lg` | `md` | 8 / 12 / 16，对应 `--vx-space-sm/md/lg` |
| height | string | `''` | 自定义高度，需带单位；传了盖过 `size` |
| bgColor | string | `''` | 自定义底色，字面值；默认透明 |

## 说明

- `size` 直接取间距令牌：`sm` 8、`md` 12、`lg` 16；要 24 / 32 用 `height`，不要叠两个 `md`。
- `height` 接受 px、rpx、百分比和 `var()`，必须带单位，缺单位时回落到 `size`。
- 固定间距用 px，只有确实随屏宽变化时才用 rpx；百分比高度要求父级有确定高度。
- `bgColor` 只用于确实需要一条色带时，是字面值、不接受渐变和图片，也不表达状态。
- 组件没有插槽和事件；要上下留白包住内容就前后各放一个，或由页面容器补 `padding`。
- 从 ThorUI `tui-white-space` 迁移：`size` 改 `sm` / `md` / `lg`，`height` 必须带单位，`background` → `bgColor`；默认插槽和 `click` 不再提供。

## PC 复核与无障碍

第三十批复核结论：`vx-white-space` 是**纯布局、无需 ARIA**。它只占纵向空间，没有文本、插槽、事件和按下态；桌面交互（`vxDesktopInteraction`）下根节点仍不挂 `role` / `aria-label` / `aria-labelledby` / `aria-describedby` / `aria-live` / `tabindex` / `aria-hidden`，也不补 `role="separator"` / `group` / `listitem`。不要为了“加语义”把空占位读成内容。

- 空 `uni-view` 在 Chrome 里只有无名称的 generic 容器，`ariaSnapshot()` 为空，也没有 focusable 属性；Tab 从前一个业务控件直接落到后一个，`focus()` 也不会把焦点送进去。根节点没有点击 / 键盘监听；需要内容就放前后业务元素，不把文本或按钮塞进留白。
- `size` 只认 `sm` / `md` / `lg`（8 / 12 / 16），其它值回落 `md`。`height` 带单位时盖过 `size`，接受 `px`、`rpx`（H5 由框架换算）、百分比、`var()` 与 `vh`；`height="0px"` 是合法零高度。负数、缺单位、数字、非法字符串在 Web 上会被 `CSS.supports` 过滤，回落到当前 `size` 档位；`height` / `bgColor` 为 `null` 或非字符串时按未传处理，不抛 `.length` 错误。`CSS.supports` 过滤也修掉了 uni-h5 增量更新时“合法值 → 非法值”会残留上一轮行内高度 / 底色的问题。
- `bgColor` 仍是字面底色：`var(--vx-color-*)` / `#RRGGBB` 生效，`transparent` 是合法值，非法值回透明；它只是装饰色带，不表达状态。以上都不改原有高度映射、CSS 变量与布局。
- 插入 / 移除 / 改高度 / 改底色只重算样式：前后节点的阅读顺序、无障碍树与焦点都不变；多实例、嵌套纵向 flex、父级 `flex-shrink:0` 不压扁的原行为保持。600 宽 / legacy 与 1440 的 DOM、属性、高度一致（本来就没有 PC 专属语义可收回），locale 变化不产生任何默认名。
- 没有新增 props / 事件 / 插槽 / locale 文案。需要左右留白用 `vx-wing-blank`，不要把 `vx-white-space` 放进横向 flex 当宽度占位。
