# vx-time-axis

时间轴，按 `items` 从上到下画节点、竖线、标题、说明和时间。有 `title` 的是阶段，没有 `title` 的是同一阶段下的事件：事件缩成圆点，并和上一条贴得更近。不提供容器加子项的组合写法。

## 示例

```vue
<view class="page vx-theme-light">
	<vx-time-axis :items="logistics" />
</view>
```

```ts
const logistics = [
	{
		title: '已签收',
		description: '您的订单已由本人签收。感谢您在商城购物，欢迎再次光临。',
		time: '2019-05-01 18:48:26',
		icon: 'check',
		type: 'primary'
	},
	{
		title: '运输中',
		description: '您的订单已到达 XX【北京 XX 营业部】',
		time: '2019-05-01 16:17:32',
		icon: 'truck'
	},
	{ description: '您的订单已在 XX【北京 XX 营业部】收货完成', time: '2019-05-01 08:40:32' },
	{ description: '您的订单由 XXXX 送往 XX【北京 XX 营业部】', time: '2019-05-01 08:17:32' }
]
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| items | Array&lt;VxTimeAxisItem&gt; | `[]` | 记录，按从上到下的顺序排列；空数组不渲染 |
| size | `sm` \| `md` \| `lg` | `md` | 节点和文案档位 |
| lineColor | string | `''` | 竖线颜色，字面值；不传时用 `--vx-color-border` |
| ariaLabel | string | `''` | PC 读屏组名；清空 / 空白 / null 回退根节点原 `aria-label` → 本地化「时间轴」；legacy 下仍写回根节点 `aria-label` |

`items` 的每一项：

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title | string | `''` | 阶段标题；不传时按事件渲染，和上一条贴得更近 |
| description | string | `''` | 说明文案，可以换行 |
| time | string | `''` | 时间或补充文案，组件不解析内容 |
| icon | VxIconName | — | 节点图标；不传时用圆点 |
| iconVariant | `regular` \| `fill` | `regular` | 图标字重 |
| type | `primary` \| `success` \| `info` \| `warning` \| `danger` \| `default` | `default` | 节点语义色 |

没有事件、插槽和方法。

## 说明

- 节点 20 / 24 / 28，事件圆点 6 / 8 / 10；阶段名 13 / 15 / 17 加 600 字重，说明 `sm` 13 / 20、`md` / `lg` 15 / 22，时间固定 13 / 20。
- 节点到内容 8 / 12 / 16；阶段之间留 24、事件之间留 12，下一条没有 `title` 时当前条目底部自动收紧。
- `type` 只表达状态：默认浅灰节点配次要灰图标，语义色用实心底配 `on-*`；没有 `icon` 时缩成圆点。
- 竖线 1px，两端收在首尾节点中心，单条记录不画线；`lineColor` 是字面值。
- 只承载阶段、事件和说明，不放按钮、表单和主操作，也不提供点击和横向时间轴。
- 从 ThorUI `tui-time-axis` 迁移：容器加子项换成 `items`，`content` / `node` 插槽换成 `title` / `description` / `time` / `icon`，节点颜色改用 `type`。

## PC 交互与读屏

只在 `vxDesktopInteraction` 为真的 Web 桌面启用；600 宽与 legacy 收回根 / 条目的 `role`、`aria-*` 和装饰 `aria-hidden`，显式 `ariaLabel` 仍按旧 attrs 约定写回根节点 `aria-label`。组件只读：没有点击、事件、插槽、active 或方向，也不增加 tabindex、焦点环或键盘监听。

- 根节点 `role="list"`，名称 `ariaLabel`（trim 后）→ 根节点原 `aria-label` → 当前传入的 `aria-labelledby`（含运行中动态改绑）→ 当前 locale「时间轴 / 時間軸 / Timeline」；空 / 空白 / null 不粘旧 locale。显式 `ariaLabel` 生效时先摘下优先级更高的 labelledby，清空 / null 再写回。
- 有可读文案（`title` / `description` / `time` 任一 trim 后非空）的记录是 `listitem`，带 `aria-setsize`（可读记录总数）和 `aria-posinset`（按 `items` 顺序的 1 起序号）。空白 / 纯空白记录不挂 `listitem`，也不占 `setsize` / `posinset`；只有 `time` 或只有 `description` 的记录仍是可读 `listitem`。
- 有 `title` 的阶段是 `aria-level=1`；其后（直到下一个 `title`）的无 `title` 事件是 `aria-level=2`。这是 `items` 里真实的阶段 / 事件层级，DOM 仍是原来的平铺结构，用 ARIA 1.2 允许的 `listitem` `aria-level` 表达；不伪造 heading / grid / 嵌套 list。列表开头、还没有阶段时的无 `title` 记录按 level 1。
- 竖线、节点图标、圆点都是装饰，PC 下 `aria-hidden`；`title` → `description` → `time` 沿用可见 DOM 的原文顺序（不按 `time` 排序、不解析 `time`），长说明全文不截断；重复的 `title` / `time` 仍各占一条 `listitem`。`type` 只表达视觉状态，不把颜色拼成可读名称。
- `items` 动态增删 / 重排 / 变空（整个根 `v-if` 卸载）/ 恢复、`ariaLabel` / locale 切换、多实例都重新对账；`items` 传 null / 非数组按空列表，数组里的 null 项按空记录处理（不崩、不占 `listitem`）。没有 `aria-live`、`aria-current` 或任何键盘行为。
