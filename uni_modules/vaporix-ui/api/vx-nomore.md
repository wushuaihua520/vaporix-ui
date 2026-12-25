# vx-nomore

列表到底的收尾标记。默认一句「没有更多了」加两侧细线，也可以只留圆点或去掉线。

## 示例

```vue
<vx-nomore />
<vx-nomore text="我是有底线的" />
<vx-nomore text="NO MORE" size="lg" />
<vx-nomore dot />
<vx-nomore dot aria-label="列表已经到底" />
<vx-nomore :line="false" text="没有更多了" />
<vx-nomore text="NO MORE" color="#a12f3b" line-color="#f0d3d8" />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| text | string | `'没有更多了'` | 收尾文案，单行；传空串只保留线条或圆点 |
| dot | boolean | `false` | 用 6px 圆点代替文案 |
| size | `sm` \| `md` \| `lg` | `md` | 只改文案字号和标记高度，不改 16 的上下留白 |
| line | boolean | `true` | 两侧画 1px 细线 |
| color | string | `''` | 文案和圆点颜色，字面值；不传时文案次要灰、圆点禁用灰 |
| lineColor | string | `''` | 两侧细线颜色，字面值；不传时用 `--vx-color-divider` |
| ariaLabel | string | `''` | 桌面读屏名称；不传时：有可见文案读原文 → 只有圆点读 text（空 / 空白回本地化「没有更多了」）→ 根节点原 aria-label。空 / 空白 / null 不粘旧值 |

没有事件和插槽。

## 说明

- 上下留白 16，文案 13 / 20，`lg` 时 15 / 22；和同尺寸的 `vx-loadmore` 一样高。
- 默认线比卡片描边浅一档，两侧各占一半，中间给文案留 12。
- `dot` 优先于 `text`；`text=""` 且 `dot=false` 时两条线接成一条，线也关掉时高度为 0。
- `color` 只改文案和圆点，`lineColor` 只改线，都是字面值；只作品牌收尾，不表达状态。
- 收尾文案保持单行，建议两到六个字；不放按钮、链接和长说明。

## PC 交互与读屏

桌面下 `vx-nomore` 仍是静态收尾标识：不加 `role` / `role=button` / `role=status` / `aria-live`，不 `tabindex`、没有焦点环、点击或键盘监听，不抢焦点。`line` 的两条细线与 `dot` 圆点只是装饰，桌面下 `aria-hidden`；不改分隔线、圆点、间距、上下留白与 `color` / `lineColor` 规则。

- 有可见文案时（未传 `text` 或 `text=null` 时是当前 locale 的「没有更多了」）保持普通文本，读屏直接读原文，不叠第二份默认名；`text` 本来已含「没有更多」时也不会多读一句。
- `text=""` / 纯空白且 `dot=false`：只留线时线是装饰，不凭空生成「没有更多了」；`line=false` 仍是高度 0 的空实例。
- `dot=true` 且没有可见文案：视觉只剩圆点 / 线时，视觉隐藏的 `.vx-nomore__sr` 读一次当前 locale 的「没有更多了 / 沒有更多了 / No more data」；`text` 非空（含纯空白以外）时读 `text`，空 / 纯空白才回退本地化默认名。
- 名称优先级为 `ariaLabel`（trim 后非空）→ 根节点原 `aria-label`（快照）→ 上面的普通文本 / dot 默认名。显式名称生效时可见原文 `aria-hidden`，避免与名称读两遍；清空 / 空白 / null 立即回到当前可见原文或当前 locale 的 dot 默认名，不粘旧值。
- 动态 `text` / `dot` / `line`、locale、`size` / `color` / `lineColor` 与多条收尾都重新对账；和 `vx-loadmore` 并排时各自只读自己的那一句，`vx-nomore` 不叠第二层 `status` / live，`vx-loadmore` 的状态归属以它自己的文档为准。
- 600 宽 / legacy 收回 `.vx-nomore__sr` 与新增的 `aria-hidden` / 默认名；显式 `ariaLabel` 仍按旧 attrs 约定写回根节点 `aria-label`，跨 600 往返保留根节点原 `aria-label` 快照。`text` / `color` / `lineColor` 的 null 与非字符串按空串保护，`text=null` 在 PC 与 legacy 都回到本地化默认文案。
- 只影响读屏语义，不改变 `sm` / `md` / `lg` 字号与行高、16px 上下留白、1px 两侧线、6px 圆点、高度 0 的空态或默认颜色。
