# vx-col

栅格列。只管占宽：24 栅格跨度、左侧偏移、视觉位移和四档断点；底色、描边、圆角和内容由插槽自己带。

## 示例

```vue
<vx-row :gutter="12" :line-gutter="12">
	<vx-col :span="24" :sm="12" :md="8" :lg="6">
		<view class="card">积分兑换</view>
	</vx-col>
	<vx-col :span="24" :sm="12" :md="8" :lg="6">
		<view class="card">优惠券</view>
	</vx-col>
</vx-row>

<vx-row :gutter="12">
	<vx-col :span="8" :offset="4">
		<view class="card">8 · 空出四列</view>
	</vx-col>
	<vx-col :span="8" :push="4">
		<view class="card">8 · 右移四列</view>
	</vx-col>
</vx-row>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| span | number | `24` | 占几列，1–24；`0` 表示当前宽度下不显示 |
| offset | number | `0` | 左侧空出几列，上限 `24 - span` |
| push | number | `0` | 视觉右移几列，不改变占位 |
| pull | number | `0` | 视觉左移几列，不改变占位 |
| sm | number | `-1` | 窗口宽度 ≥ 576 时的跨度；`-1` 不覆盖 |
| md | number | `-1` | 窗口宽度 ≥ 768 时的跨度；`-1` 不覆盖 |
| lg | number | `-1` | 窗口宽度 ≥ 992 时的跨度；`-1` 不覆盖 |
| xl | number | `-1` | 窗口宽度 ≥ 1200 时的跨度；`-1` 不覆盖 |

## 说明

- 24 份制：一份是行宽的 4.1667%，列宽向下取到 6 位小数，最后一列不会被挤到下一行。
- `span` 取 1–24，`0` 表示这一档不显示；`offset` 和跨度一起收口，写超了按 `24 - span` 算。
- `push` / `pull` 只改视觉位置、不改变占位，用 `left` 实现；两者同时传取净值。
- 断点按窗口宽度判断，不按父级宽度：列所在的 `vx-row` 用 `uni.getWindowInfo()` 量一次，`onResize` 时重算。
- 断点只覆盖 `span`，`offset` / `push` / `pull` 在所有宽度上同一个值；没传（`-1`）的那一档保持上一档。
- 列不写固定高度，嵌套只建议一层；`push` / `pull` 会让视觉顺序和读屏顺序不一致，关键内容不要靠位移调顺序。
- 从 ThorUI `tui-col` 迁移：`pushLeft` / `pullRight` 改为 `push` / `pull`，`gutter` 从 rpx 换成 px，断点改为 min-width 往上覆盖，不再有 `xs`。

## PC 布局边界（第三十批复核）

`vx-col` 是纯布局列，这一批没有新增 ARIA、props、事件或插槽，只补验证与文档：**不要**给它加 `role`、`tabindex`、`aria-label`、`aria-labelledby`、`aria-describedby` 或 `aria-hidden`，也不要把它补成 `list` / `group` / `grid`。列本身不进 Tab、没有焦点环、没有键盘监听；列里的 `vx-button` / `vx-link` / `vx-input` 与调用方自写的 `role` / `aria-*` 保留自己的语义和 Tab 顺序。

- **隐藏用 `display:none`**：`span=0`、负的 `span`（按 0 收口）或命中断点的那一档为 `0` 时，根节点挂 `vx-col--hidden`（`display:none`），内联 width 同时撤掉。整棵子树因此既不在 Tab 顺序，也不在可访问树里；列根不补 `aria-hidden`。DOM 节点会保留，切回宽屏时同一节点、同一批子内容直接显示，不重建。
- **断点看窗口宽度**：576 / 768 / 992 / 1200 只比较 `uni.getWindowInfo().windowWidth`（随 `onResize` 更新），不读父容器宽度。容器跨过这些宽度不会换档；要容器查询请由业务自己做。`-1` 不覆盖，0 隐藏，没写断点时 `span` 兜底。断点逻辑与交互模式无关，legacy / 600 下仍按窗口宽度生效，只是列本来就没有要收回的 PC 语义。
- **600 ↔ 1440 只改 width 与 class**：列仍可见时，子内容的焦点、`role` 与 `aria-*` 原样保留（同一个 DOM 节点）；`vx-button` 等在 600 legacy 下按自己的约定收回 PC 语义，回 1440 再恢复，`vx-col` 不会碰这些属性。若列在该档被 `display:none` 隐藏，浏览器会把焦点移出隐藏子树；回到宽屏只恢复显示，**不会**自动把焦点抢回去，需重新 Tab 到内容。`vx-col` 自己不接管焦点。
- **数值收口**：`offset` 和当前 `span` 一起收口到 `24 - span`（写超按上限）；`span` 超过 24 按 24，负数 / NaN 按 0；`span=24` 与空默认插槽仍按份数占宽（空列高度可为 0，宽度与节点仍在）。`push` / `pull` 各按 0–24 收口后取净值（4/4 抵消、30/5 净 19），只写 `left`，不占位、不改布局流；嵌套 `vx-row` / `vx-col` 各自按自己行的宽度算，多实例互不影响。
- **视觉顺序不等于阅读顺序**：`push` / `pull` 用 `left` 只改视觉位置，DOM 顺序、Tab 顺序和读屏顺序都不变，也**不使用 CSS `order`**。把视觉顺序当阅读顺序的业务请调整 DOM 顺序（或不要用位移承载关键顺序）；`push / pull` 的视觉 / 读屏顺序不一致是已声明边界。
- **焦点环**：子控件自己的 `vx-pc-focusable` 焦点环（全局 2px / `-3px` / currentColor）照常显示；`.vx-col` 与 `.vx-row` 的 `overflow:visible` 不裁切它。

- 空行修复联动：`vx-col` 向 `vx-row` 的上下文报当前列是否可见；一整行都被 `span=0` / 断点隐藏（或 `v-for` 0 项）时，`vx-row` 会收回 `gutter` / `lineGutter` 的负外边距，避免空行把后面内容往上拽。正常显示时行为与原先一致。
