# vx-divider

分割线。横向占满宽度，纵向由父级 flex 排布；支持虚线、中间文字和自定义间距。没有插槽、箭头、图标和点击态——它就是一条线。

## 示例

```vue
<vx-divider />
<vx-divider text="最近更新" align="left" />
<vx-divider dashed text="更多内容" />
<vx-divider spacing="24px" />

<view class="stat-row">
	<view class="stat-row__item">...</view>
	<vx-divider direction="vertical" />
	<view class="stat-row__item">...</view>
</view>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| direction | `horizontal` \| `vertical` | `horizontal` | 方向；纵向由父级 flex 排布 |
| text | string | `''` | 横线中间的文字；空串就是一条线 |
| align | `left` \| `center` \| `right` | `center` | 有文字时的位置；不认识的值按 `center` 处理 |
| dashed | boolean | `false` | 1px 虚线 |
| spacing | string \| number | `''` | 间距：数字按 px，字符串需带单位；横向是上下外边距，纵向是左右外边距；空串横向 12、纵向 16 |
| color | string | `''` | 字面值，覆盖线色与文字色 |
| height | string | `''` | 纵向线高度，需带单位；空串时撑满父级 |
| ariaLabel | string | `''` | 桌面 separator 的读屏名称；空串时带文字用 text，无文字不造名（不挂空 aria-label） |
| decorative | boolean | `false` | 纯视觉装饰线；桌面下整条 `aria-hidden`，不挂 separator 语义；不改线条外观 |

## 说明

- 横线 1px，默认 `--vx-color-border`；不用列表行内的 `divider` 令牌。
- 带文字时两侧各画一段等宽线，`align` 决定文字位置：`left` 只画右侧线，`right` 只画左侧线。文字 13 / 20 次要灰，和线之间留 12。
- 虚线只换 `border-style`；1px 虚线比实线淡，重要分隔用实线，不要加粗到 2px。
- 竖线宽 1px，`align-self: stretch` 撑满父级那一行，`height` 传了才固定高度。
- `spacing` 数字按 px，字符串必须带单位；横向是上下外边距，纵向是左右外边距。
- `color` 是字面值，同时改线色和文字色，不表达状态。
- 没有插槽、图标和点击态；需要图标或点击时用 `vx-list-cell` 或 `vx-section`。
- 不要用分割线代替区块留白，外边距会叠加在相邻元素之后。

## PC 交互与读屏

- 桌面下（`vxDesktopInteraction`）分割线是静态结构，不是控件，也不做可调分隔条：根节点 `role="separator"` + `aria-orientation="horizontal"` / `"vertical"`，**不写 `tabindex`**、不进 Tab、没有焦点环 / 键盘监听 / click / `aria-live`。无文字时仅 `role="separator"`（+ orientation），不挂 `aria-label`，不给所有线同一句默认名，也不写空名。
- 带文字时根节点仍是同一个 separator，名称只取一份：`ariaLabel`（trim 后的显式名）→ 根节点原 `aria-label` → 调用方 `aria-labelledby` → 可见 `text`。文字节点和两侧线段在桌面下 `aria-hidden`，读屏只读到一次「separator：名称」，不会把正文再念一遍。来源为空（竖线 / `text=""` / 纯空白 / `null`）时不写 `aria-label`，回退为无名称的 separator；动态改 `text` / `direction` / `ariaLabel` 即时对账，不粘旧名。
- `align` 只决定文字位置与画几段线（`left` 只画右线、`right` 只画左线、`center` 两侧都画），不影响语义；`dashed` / `spacing` / `color` / `height` 只改外观，不会重写 aria 属性。不改 1px 线高、横线上下 12 / 竖线左右 16 的外边距、13 / 20 文字、颜色与间距令牌。
- `decorative=true` 是纯视觉开关：桌面下整条 `aria-hidden`，不挂 `role` / `aria-orientation` / 名称。默认 `false`。`ariaLabel` 传 `null` / 空白按空串保护。
- 调用方自己的 `aria-labelledby` 在没有更优先名称时仍然生效；显式 `ariaLabel` 生效时先摘下会压过它的 `aria-labelledby`，清空后写回当前引用。`role=separator` 是静态结构，可以放在句子 / 表格格的同级（所在 role 内作静态分隔），不会冒充 `listitem` / `button`。
- 600 宽 / legacy 收回 `role` / `aria-orientation` / `aria-label` / `aria-labelledby` / `aria-hidden` 与子节点 `aria-hidden`，恢复调用方 root 原属性；显式 `ariaLabel` 仍按旧 attrs 约定写回根节点 `aria-label`（新增 prop 之前 `aria-label` 会透传到根）。新增可选 props `ariaLabel`、`decorative`；没有新增事件 / 插槽 / locale 文案。
