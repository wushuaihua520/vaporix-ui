# vx-row

栅格行。只管排列：列间距、行间距、水平排列、垂直对齐和换行；不画底色、描边和圆角，外观由列里的内容决定。

## 示例

```vue
<vx-row :gutter="12" :line-gutter="12">
	<vx-col v-for="card in cards" :key="card.title" :span="12" :md="8" :lg="6">
		<view class="card">{{ card.title }}</view>
	</vx-col>
</vx-row>

<vx-row justify="center" align="center" :gutter="12">
	<vx-col :span="6">
		<view class="tile">6</view>
	</vx-col>
	<vx-col :span="6">
		<view class="tile">6</view>
	</vx-col>
</vx-row>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| gutter | number | `0` | 列间距，单位 px；一半铺在列的两侧，行抵掉外侧半格 |
| lineGutter | number | `0` | 行间距，单位 px；落在换行后每一列的上方，行抵掉第一行 |
| justify | `'start'` \| `'center'` \| `'end'` \| `'between'` \| `'around'` \| `'evenly'` | `'start'` | 一行没占满时的水平排列方式 |
| align | `'start'` \| `'center'` \| `'end'` \| `'stretch'` | `'stretch'` | 同一行里各列的垂直对齐方式 |
| wrap | boolean | `true` | 放不下时换行；关掉后一行按比例压缩 |

## 插槽

| 插槽 | 说明 |
| --- | --- |
| default | 一个或多个 `vx-col`；整行没有内容时用 `v-if` 去掉行 |

## 说明

- `gutter` 的一半铺在列的左右内边距上，行用等量负外边距抵掉外侧半格，首尾列内容仍贴住父级内边距；超过 48 按 48。
- `lineGutter` 落在换行后每一列的上外边距上，行抵掉第一行；多行网格要和 `gutter` 一起传。
- 行不写宽度，靠 `align-self: stretch` 撑满纵向容器；默认 `align="stretch"` 让同一行列等高，列里的卡片要一起撑满还得自己写 `flex: 1`。
- 默认插槽存在但当前渲染 0 个 `vx-col`、或全部列都被 `span=0` / 断点隐藏时，行不铺 `gutter` / `lineGutter` 的负外边距：空行不会把后面的内容往上拽。有可见列时负外边距回到原逻辑。
- `wrap=false` 是既有 flex 压缩：放不下的列按比例缩窄（不是改列宽算法）。列里放按钮 / 输入时请留出可用宽度，例如用 `wrap=true` 或减少列数。
- 从 ThorUI `tui-row` 迁移：`space-around` / `space-between` 改为 `around` / `between`，`top` / `middle` / `bottom` 改为 `start` / `center` / `end`；`isFlex`、`marginTop` / `marginBottom` 不再提供。

## PC 交互与读屏（第三十批复核）

结论：`vx-row` 是纯布局容器，这一批**没有新增** ARIA、props、事件、插槽或 locale 文案，只补验证与文档。不要为了栅格给行补 `role`、`aria-label`、`aria-labelledby`、`aria-describedby`、`aria-live`、`tabindex` 或 `aria-hidden`——行与列都不冒充 `list` / `listitem` / `group` / `grid`，也都不该被封成焦点停靠点；子内容自己的 heading、`vx-button`、`vx-link`、`vx-input` 保留语义、名称与 Tab 顺序。

- 行与列根节点无 `role` / `tabindex` / 焦点环 / 键盘监听；Tab 只经过插槽里的真实控件。`justify`（六个值）、`align`（四个值）、`wrap`、`gutter` / `lineGutter` 只改视觉位置与间距：DOM 顺序、Tab 顺序与子控件语义不变。
- `span=0` 或断点隐藏的列走 `vx-col--hidden` 的 `display:none`，不写 `aria-hidden`、不把子控件 `tabindex` 改成 `-1`；DOM 保留，切回宽度时同一节点恢复，Tab 回到原位置。隐藏列祖先的焦点由浏览器移走，恢复显示不自动抢焦点。
- `gutter` 四舍五入后一半铺在列左右内边距、行用等量负左右外边距抵掉；0 / 负数 / 非数字不铺，超过 48 按 48。`lineGutter` 同理，落在每列上边、行抵掉第一行。
- 空行修复：`v-for` 0 项、或全部列在当前宽度都 `span=0` 时，行不再铺负 `lineGutter`，否则会把后面的块向上拽 24px。实现是 `vx-col` 向 `vx-row` 报可见性，行仅在「至少一个可见列」时写负外边距；正常有列布局不变。
- `wrap=false` 时 12 个 `span=8` 列会被压成约 1/12 行宽（既有 flex 算法，不改）；按钮 / 输入仍可聚焦、输入、Enter 触发，短文案不裁切；约 76px 的输入框 placeholder 会被窄盒截断，但输入值仍可编辑。更窄或更多列时请自行减少列数或改回 `wrap=true`。
- 动态 class / style 与行内联 margin 合并，不丢原有间距；keyed 重建、嵌套行、大量列、多实例、长文本、600 宽 legacy / 1440 往返下都没有新增语义，也不隐藏子内容。
- 600 宽 / legacy 下本就没有要收回的 PC 属性（行 / 列从未添加）；`vx-button` 等子控件按组件自己的 legacy 约定回退，回宽屏恢复。
