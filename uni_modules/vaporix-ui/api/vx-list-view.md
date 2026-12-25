# vx-list-view

列表分组。标题在卡片外，右侧可放「查看全部」；行由 `vx-list-cell` 提供。`variant="plain"` 去掉描边和圆角，适合直接落在页面底色上。

## 示例

```vue
<vx-list-view title="账户与订单" description="今天有 2 笔待付款">
	<vx-list-cell title="我的钱包" value="¥128.00" arrow @click="openWallet" />
	<vx-list-cell title="待付款订单" value="2 笔" arrow @click="openOrders" />
	<vx-list-cell title="收货地址" value="上海市浦东新区" arrow :divider="false" @click="openAddress" />
</vx-list-view>

<vx-list-view title="通知设置" variant="plain">
	<vx-list-cell title="系统通知" value="已开启" arrow @click="toggleSystem" />
	<vx-list-cell title="营销推送" value="已关闭" arrow :divider="false" @click="toggleMarketing" />
</vx-list-view>

<vx-list-view title="最近消息">
	<template #extra>
		<view class="list-action" @click="openMessages">
			<text class="list-action__text">查看全部</text>
		</view>
	</template>
	<vx-list-cell title="呼噜猪" description="上线打游戏了！" :divider="false">
		<template #prefix>
			<vx-icon name="message-circle" size="lg" type="primary" />
		</template>
	</vx-list-cell>
</vx-list-view>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title | string | `''` | 分组标题，显示在卡片外 |
| description | string | `''` | 标题下的补充说明 |
| size | `sm` \| `md` \| `lg` | `md` | 标题区左右内边距。默认和 `lg` 为 16，`sm` 为 12，和同档列表行对齐。不传给里面的行 |
| variant | `card` \| `plain` | `card` | 描边卡片，或不带描边和圆角的平面分组 |
| ariaLabel | string | `''` | PC 分组可读名称；不传时依次用 title、description、本地化「列表分组」。清空 / null 不粘旧值，legacy 仍写回根节点 `aria-label` |

## 插槽

| 插槽 | 说明 |
| --- | --- |
| default | 分组内容，通常放 `vx-list-cell` |
| extra | 标题右侧的操作，颜色和字号自己带 |

## 说明

- 分组只提供标题与外观，不负责行的内容和点击。
- `card` 用 `surface` 底、1px 描边和 `md` 圆角；`plain` 只保留底色。
- 标题 15 / 22 / 500，说明 13 / 20 次要色；标题在卡片外，默认和 `lg` 左右缩进 16，`sm` 为 12。
- 分组最后一行传 `:divider="false"`，避免和卡片底边叠成两条；分组之间留 24。
- 卡片分组会裁掉溢出，行里不要放需要越出卡片的浮层。

## PC 桌面交互

只在 Web 的 `vxDesktopInteraction` 为真时启用；600 窄屏 / legacy 收回本批的全部属性，不改变原有外观与 `vx-list-cell` 的行语义。

- 分组根节点是 `role="group"`，**不是** `role="list"`，也不给行或插槽加 `listitem`。根节点没有 `tabindex`、`focusable`、`role="button"` 或点击处理：默认插槽里的 `vx-list-cell` 仍各自是命名 button，`vx-button` / `vx-link` / 自带 heading / 嵌套 `vx-list-view` 保留自己的角色和 Tab 停靠点，插槽内容不会被 `aria-hidden`，也不会有 button 套 button。
- 可读名称按 `ariaLabel` → 调用方根节点原 `aria-label` → 当前传入的 `aria-labelledby`（含运行中动态改绑）→ `title` → `description` → 当前 locale「列表分组 / 列表分組 / List group」回落；`ariaLabel` 清空 / null 不粘旧名。标题存在时用本实例生成的稳定 id 做 `aria-labelledby`；标题是 `role="heading"` + `aria-level="2"`。说明同时存在时走 `aria-describedby`；没有标题时 `description` 可以成为名称，此时撤掉 `describedby`，不把同一句说明重复读两遍；标题和说明都空时回退本地化默认名，不挂空名。全空且无任何插槽的实例仍按原来的 `v-if` 不渲染。
- 每个实例的 title / description id 独立且重渲染稳定；同名分组、`v-for` keyed 重排、同页对比以及 `vx-modal` 弹层内的 list-view 都不会共享或串用 id。`aria-describedby` 与调用方 token 按当前 DOM 合并，不覆盖业务自己的 token。
- `title` / `description` / `ariaLabel` / locale 和条件插槽变化会重新对账；标题固定 `aria-level=2`（与 `vx-calendar` 的月份标题同档），没有新增层级 prop。`card` / `plain` 的底色、边框、圆角、标题 `sm` 12 与 `md` / `lg` 16 的内边距、标题 15 / 22 / 500 与说明 13 / 20 的档位、说明的 4px 标题偏移、插槽布局和长标题换行都没有改。
- 600 / legacy 收回 `role`、`aria-labelledby`、`aria-describedby`、`aria-label`、标题的 `role` / `aria-level` 与本实例生成的 id；只把显式 `ariaLabel` 按旧 attrs 约定写回根节点。没有 `disabled` / loading，也不负责行的点击：只有 `vx-list-cell` 的入口和插槽控件可交互。
