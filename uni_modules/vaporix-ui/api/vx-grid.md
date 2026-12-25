# vx-grid

宫格容器。负责排列、外框和四角裁切，列数、尺寸、内容和点击都在 `vx-grid-item` 上。`variant="card"` 是默认的描边卡片；`plain` 只保留 `surface` 底，适合放进已有卡片或浅色区块。

## 示例

```vue
<vx-grid>
	<vx-grid-item v-for="(entry, index) in entries" :key="entry.title" :columns="3" :index="index"
		:icon="entry.icon" :title="entry.title" @click="open(entry.title)" />
</vx-grid>

<vx-grid>
	<vx-grid-item :columns="3" :index="0" icon="wallet" title="钱包" />
	<vx-grid-item :columns="3" :index="1" icon="receipt" title="订单" />
	<vx-grid-item :columns="3" :index="2" icon="truck" title="物流" />
	<vx-grid-item :columns="3" :index="3" icon="headphones" title="客服" />
	<vx-grid-item :columns="3" :index="4" icon="heart" title="收藏" />
	<vx-grid-item :columns="3" :index="5" icon="settings" title="设置" />
</vx-grid>

<vx-grid variant="plain">
	<vx-grid-item :columns="2" :index="0" icon="grid-2x2" title="工作台" description="审批、日程和待办" />
	<vx-grid-item :columns="2" :index="1" icon="users" title="通讯录" description="同事和外部联系人" />
</vx-grid>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| variant | `card` \| `plain` | `card` | 描边卡片，或只保留 surface 底的平面宫格 |
| ariaLabel | string | `''` | PC 组级可读名称；不传时依次回退根节点原 `aria-label` → 调用方 `aria-labelledby` → 本地化「宫格」。清空 / null 不粘旧值，legacy 仍写回根节点 `aria-label` |

## 插槽

| 插槽 | 说明 |
| --- | --- |
| default | 格子，通常放 `vx-grid-item` |

## 说明

- 容器只负责排列和外观；列数、尺寸和内容写在格子上，避免两处不同步。
- `card` 用 `surface` 底、1px 描边和 `md` 圆角并裁四角；`plain` 去掉描边和圆角。
- 不加阴影、渐变和外部间距；最后一行没排满时留白，剩余格子不拉伸。

## PC 组语义

只在 Web 的 `vxDesktopInteraction` 为真时启用；600 宽 / legacy 收回本批新增的 `role` 与 `aria-*`，显式 `ariaLabel` 仍按旧 attrs 约定写回根节点 `aria-label`。外观、列数、分隔线、布局和 `vx-grid-item` 的点击都不改。

- 根节点是 `role="group"`，不是 landmark，也不冒充 `list` / `listitem` 或 `grid` / `gridcell`：宫格只是局部布局容器，列数写在每个格子上。根节点没有 `tabindex`、`role="button"`、焦点环、点击或键盘监听；它不会改写默认插槽里的 heading、链接、按钮、嵌套 `vx-list-view` / 嵌套 `vx-grid`，不会把它们的可读文字并入组名，也不会 `aria-hidden` 插槽内容。
- 可读名称依次取：`ariaLabel`（trim）→ 调用方根节点原 `aria-label` → 调用方原 `aria-labelledby`（引用外部节点）→ 当前 locale「宫格 / 宮格 / Grid」。空串 / 纯空白 / null 立刻回落当前 locale 的默认名，不写空 `aria-label`。组件没有内建标题，不会引用插槽里的 heading；也没有需要生成的节点 id。
- `aria-label` 在 ARIA 名称计算里低于 `aria-labelledby`：显式 `ariaLabel`（或根节点原 `aria-label`）生效时会先把调用方的 `aria-labelledby` 暂时摘下，让读屏真的念到这个更优先的名称；清空 / null 后再写回调用方原本的 `aria-labelledby`。调用方动态撤掉 `aria-labelledby`（例如外部标题被 `v-if` 收走）时，会立刻清掉旧引用并回落默认名，不留悬空引用。
- 多个实例各自对账，名称互不覆盖；`ariaLabel` / locale / 模式切换和默认插槽的增删（没有默认槽时根节点仍按原 `v-if` 不渲染）都不改变列宽与分隔线。`ariaLabel` 在 legacy 仍写回根节点。
- `vx-grid` 自身不给 `vx-grid-item` 补 `role` / `tabindex` / 键盘；可点格子自己的透明 `role="button"` 代理、名称、Enter / Space 与 disabled / 焦点接续由 `vx-grid-item` 的 PC 批次提供（见 vx-grid-item 的「PC 桌面交互」）。父级 group 名称不会并入格子 button 的名称。
