# vx-sticky

吸顶容器。用 `scrollTop` 驱动：未吸顶时留在文档流里，吸顶后改为 `position: fixed` 并补一个等高占位。`suffix` 插槽决定吸到哪里结束。

## 示例

```vue
<view class="page vx-theme-light">
	<scroll-view class="page-scroll" direction="vertical" @scroll="onScroll">
		<vx-sticky :scroll-top="scrollTop" @change="onStickyChange">
			<view class="sticky-bar">
				<text class="sticky-bar__title">商品详情</text>
			</view>
			<template #suffix>
				<vx-list-cell title="订单 20261024001" value="待付款" :clickable="false" />
				<vx-list-cell title="订单 20261024002" value="待付款" :clickable="false" :divider="false" />
			</template>
		</vx-sticky>
	</scroll-view>
</view>
```

```ts
const scrollTop = ref(0)

const onScroll = (event: UniScrollEvent) => {
	scrollTop.value = event.detail.scrollTop
}
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| scrollTop | number | `0` | 滚动容器的滚动距离，绑定 scroll-view 的 `@scroll`；不绑定就不会吸顶 |
| offsetTop | number | `0` | 吸顶时距顶部安全区的额外距离，单位 px；负数按 0 处理 |
| zIndex | number | `10` | 吸顶时的浮层层级 |
| shadow | boolean | `false` | 吸顶时用 `--vx-shadow-md` 代替底部分割线 |
| bgColor | string | `''` | 吸顶条底色，字面值；不传时未吸顶透明、吸顶后 `surface` |
| liquidGlass | boolean | — | 吸顶后的条面换液态玻璃：磨砂透底加发丝描边，内容从条下穿过。传 `true` 强制玻璃，不传跟随全局控件风格；只在吸顶态生效，未吸顶保持透明。玻璃面不接 `bgColor`，分割线与 `shadow` 在玻璃态不画 |

## 事件

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| change | 吸顶状态切换时触发 | `boolean`，`true` 表示已吸顶 |

## 插槽

| 插槽 | 说明 |
| --- | --- |
| default | 吸顶条内容 |
| suffix | 吸顶条后面的内容；传了就只在「吸顶条 + 这段内容」范围内吸顶 |

## 方法

| 方法 | 说明 |
| --- | --- |
| refresh() | 重新测量位置和尺寸；内容变高或窗口尺寸变化后由业务调用，占位高度才会更新 |

```vue
<vx-sticky ref="stickyRef" :scroll-top="scrollTop">
	<view class="sticky-bar">
		<text class="sticky-bar__title">商品详情</text>
	</view>
</vx-sticky>
```

内容变高（折叠、图片加载完）或窗口尺寸变化后调 `refresh()`，占位高度才会更新。

## 说明

- App 不支持 `position: sticky`，组件用 `scrollTop` 在文档流和 `fixed` 之间切换，吸顶后补等高占位，各端行为一致。
- 吸顶条贴住内容区顶部：Web 自动避开导航栏，`offsetTop` 在安全区之外再让出；这是页面级吸顶，不做局部滚动区。
- 未吸顶时条透明、不加内边距，外观由插槽内容决定；吸顶后才铺 `surface` 底和 1px 分割线，`shadow` 换成阴影，`bgColor` 未吸顶也生效。
- `suffix` 里的内容参与文档流，滚到末尾时用容器底边把吸顶条顶出去；不传就一直吸到页面末尾。
- `change` 只在状态变化时触发，挂载时已经吸顶也会触发一次 `true`。
- 挂载时测量，量不到时第一次滚动补测一轮；量成功后滚动不再改吸顶线。
- `offsetTop` 变化会自动重测：自定义导航栏 `ready` 后把高度写进去，吸顶线跟着下移。
- 吸顶条只放标题、页签和状态；输入框和主操作放在 `suffix` 里，否则吸顶后的位置变化会打断输入。
- 不要放进 `fixed` 浮层、带 `transform` 的容器或原生 `list-view` 的 sticky 结构；层级默认 10。
- 从 ThorUI `tui-sticky` 迁移：`stickyTop` → `offsetTop`，`container` + `content` → `suffix`，`recalc` → `refresh()`，`sticky` 事件 → `change`。

## PC 交互与读屏（第三十批：验证为主）

`vx-sticky` 是布局容器，本批没有新增 ARIA、props、事件、插槽或 locale 文案。根、`ruler`、吸顶条、`body`、占位与分割线都不写 `role` / `tabindex` / `aria-label` / `aria-labelledby` / `aria-live` / `aria-hidden`；不把布局切换包装成 `status` / `alert`，吸顶 / 回弹也不播报。条内默认插槽的 `vx-button`、`vx-link`、`vx-input` 及文字保留自己的语义、名称与 Tab，DOM 顺序就是阅读 / Tab 顺序（`before` → 条内控件 → `suffix` 内控件 → `after`）。默认 `z-index: 10` 压在页面内容上、低于导航栏 20 与 1000 档弹层；吸顶时 header 按钮 / 链接命中点仍是自身，`vx-modal`（1020）打开后盖住吸顶条，Esc 关闭焦点回到条内 opener。聚焦后滚动到吸顶 / 退回文档流，`document.activeElement` 仍是同一个节点，2px / -3px / currentColor 焦点环不变。

- `scrollTop` 仍由业务喂入：未吸顶 → 吸顶 → 未吸顶时 `change` 只在状态变化时抛（同一状态继续滚动不重发），挂载已吸顶会抛一次 `true`；窗口滚动与内嵌 `scroll-view` 各用各自的 `scrollTop`（window 滚动改变内嵌容器位置后按文档调 `refresh()` 重测）。
- 吸顶条 `fixed` 后的 `top = 安全区 + offsetTop`，`left` / `width` 沿用 root，等高占位 = 实测条高；长内容（多行）与空 default 插槽（条高 0 不吸顶、不抛 `change`）都按原逻辑。动态 `offsetTop` 会 refresh 并对齐；`zIndex`、`shadow`、`bgColor`、`liquidGlass` 只改外观，不改变语义或 `change` 次数。玻璃态仍 `pointer-events: auto`，`bgColor` 让位、`shadow` / 分割线不画，点击 / 焦点环 / 条内按钮语义不变。多条同页各自独立计数，先后吸顶不重叠。
- 600 宽 / legacy：`vx-sticky` 本身没有 PC 专属语义可收回，行为与 1440 相同（仍按 `scrollTop` 吸顶）；条内 `vx-button` 等的 PC 语义由各自组件照常回退。本批不改吸顶计算、占位、阴影、玻璃、动画与原有粘滞体验。
- null / 非法值：`offsetTop` / `zIndex` 非有限数字时回 0 / 10，`scrollTop` 非有限数字按 0，`bgColor` 非字符串按空串（不再 `.length` 抛错）；合法值的行为不变。

验收：`pages/demo/pc-sticky/pc-sticky`（Pro 演示工程）与 `scripts/smoke-pc-sticky.mjs` 19 组。
