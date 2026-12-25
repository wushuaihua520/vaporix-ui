# vx-rolling-news

滚动消息。一条一条轮播新闻、热词和通告，纵向往上或横向往左；当前条滑出、下一条滑入，走到头从第一条接着走。默认 3 秒一条，按下暂停，两侧插槽可以放标签、图标和短操作。

## 示例

```vue
<vx-rolling-news :items="news" icon="volume-high" arrow @click="openNews" />
<vx-rolling-news :items="news" direction="horizontal" icon="volume-high" />
<vx-rolling-news :items="news" variant="soft" shape="pill" :interval="1200" />
<vx-rolling-news :items="hotSearch" variant="soft" shape="pill" icon="search">
	<template #prefix>
		<vx-tag type="danger" variant="soft" size="sm" text="热" />
	</template>
	<template #suffix>
		<view class="more" @click="refresh">换一批</view>
	</template>
</vx-rolling-news>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| items | `VxRollingNewsItem[]` | `[]` | 消息列表，按顺序轮播；空数组不渲染 |
| direction | `vertical` \| `horizontal` | `vertical` | 纵向往上走一格，横向往左走一格 |
| variant | `card` \| `soft` \| `plain` | `card` | 描边卡片、浅底、透明 |
| shape | `rounded` \| `pill` \| `square` | `rounded` | 外轮廓；描边占位不随形状变化 |
| size | `sm` \| `md` \| `lg` | `md` | 行高 32 / 40 / 48，字号 13 / 15 / 17 |
| icon | `VxIconName` | — | 左侧图标；不传时左侧留空 |
| iconColor | string | `''` | 左侧图标颜色，默认 `primary` |
| bgColor | string | `''` | 底色，字面值或主题令牌 |
| color | string | `''` | 文案颜色，字面值或主题令牌 |
| interval | number | `3000` | 两次切换的间隔，单位毫秒 |
| autoplay | boolean | `true` | 自动轮播；关掉后停在第一条 |
| arrow | boolean | `false` | 右侧箭头；传 `suffix` 时以插槽为准 |
| clickable | boolean | `true` | 整条可点；静态展示传 `false` |
| disabled | boolean | `false` | 禁用点击入口：PC 下保留 `role` 与 `vx-pc-focusable`，写 `aria-disabled=true`、`tabindex=-1`，鼠标 / 键盘都不抛 `click`；自动轮播不受影响 |
| ariaLabel | string | `''` | 点击入口的可读名称；不传时取当前可见条 `text` → `id` → 本地化「第 N 条消息，共 M 条」 |

`VxRollingNewsItem`：

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| text | string | `''` | 文案，单行省略 |
| id | string | — | 业务标识，原样带回 `click` |

## 事件

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| click | 点击整条时触发，`clickable=false` 或 `disabled` 不抛 | 索引 number、消息对象 `VxRollingNewsItem` |

## 插槽

| 插槽 | 说明 |
| --- | --- |
| prefix | 替换左侧图标，放标签、头像或自定义图形 |
| suffix | 替换右侧箭头，放短操作、标签或关闭按钮 |

## 说明

- 行高 32 / 40 / 48，字号取 `--vx-font-*`，左右内边距 12 / 16，图标 14 / 18 / 22 跟档位。
- 两层用 `transform` 位移：当前条滑出、下一条滑入，落位后在视口外对调，不往回滚；过渡 220ms。
- 间隔从这一格开始算，小于等于 0 按 3000 处理；改间隔只重新计时，换方向从第一条重来。
- 只有一条时不轮播也不铺第二层，空数组不渲染；换数组或改文案会回到第一条。
- 按下整条时暂停，松手后重新计时；Web 上的鼠标点按不触发这条逻辑。
- `prefix` / `suffix` 是独立目标，点它们不触发整条的 `click`，传了插槽就不再渲染内置图标或箭头。
- `card` 给独立通告条，`soft` 给工具条和搜索框，`plain` 放进卡片且不补左右内边距。
- `icon` 是唯一强调色，默认 `primary`；`bgColor` / `color` / `iconColor` 是字面值，对比度由业务保证。
- 只承载轮播、点击和两侧插槽，不做详情、路由和关闭逻辑。
- 从 ThorUI `tui-roll-news` 迁移：`list` → `items`，`vertical` → `direction`，`click` 参数从对象改成 `(index, item)`；`lines`、`bold` 和自定义字号不再支持，文案固定单行省略。

### PC 交互（第十九批）

桌面模式下（`vxInteractionMode` 为 `desktop`，或 `auto` 命中宽屏精细指针的 Web）：

- 当前可见的这一条有一个覆盖整条的透明 `role="button"` 代理：它和内容同级（不包住 prefix / suffix 插槽，所以不会 button 套 button）、`pointer-events:none`，鼠标点击仍走原来的 `.vx-rolling-news__hit` 层。Enter / Space 与点击走同一个 `click(index, item)` 出口，`index` 就是名称对应的那条。
- 代理名称依次取 `ariaLabel` → 当前条 `text` → 当前条 `id` → 本地化「第 N 条消息，共 M 条」。`ariaLabel` 清空后回落到当前条内容；locale 切换会即时重新计算默认名，不粘旧值。可点时 PC 下内置图标 / 箭头和文字视口标 `aria-hidden`（两层轮播文字只由入口名称承载，静态展示 `clickable=false` 不隐藏文字）。
- `disabled` 时入口保留 role 与 `vx-pc-focusable`，写 `aria-disabled=true` / `tabindex=-1`，鼠标和键盘都不再抛 click；`clickable=false` 不渲染入口、不进 Tab。自动轮播不受 `disabled` 影响，`autoplay=false` 或只有一条时不轮播。
- 没有上一条 / 下一条控制，所以没有方向键 / roving，只有一个可点入口可聚焦。**不加 `aria-live` / `role=status`**：每隔 interval 的自动切换不是用户操作，不播报；名称随当前可见条更新，当前 / total 只体现在名称（`text` / `id` / 第几条）上。`paused` / hover 状态不写 ARIA：沿用原来的 touch 按下暂停，PC hover / focus 不暂停（要停住用 `autoplay=false`）。
- 动态 items / 文案 / 重排后名称和 index 重新对账；清空 items 会卸载 root，若焦点在入口上，下一拍交给文档顺序的下一个可聚焦元素（没有则上一个）；填回或重新 `clickable=true` 后 role / tabindex / 名称恢复。`items` 传 null 按空数组处理。`clickable` 从 true 改 false 只卸载代理时，焦点按原文档顺序交给仍在的可聚焦控件（包括同一 root 里 prefix / suffix 插槽自己的按钮）；items 清空导致 root 整个卸载时才跳过 root 的后代。只有一条时只渲染一层，重复文案按 index / id 各自独立；插槽里的 button 保持自己的语义。
