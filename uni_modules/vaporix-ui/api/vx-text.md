# vx-text

文本。正文、说明、金额、手机号和证件都用同一套字号、字重和语义色；支持内联和块级、三档尺寸、四种字重、对齐、装饰、截断、格式化、可选中和长按复制。

## 示例

```vue
<vx-text text="订单已提交，我们会尽快为你发货。" />
<vx-text block type="secondary" text="收货地址：深圳市南山区科技园" />
<vx-text block size="lg" weight="bold" format="amount" text="5201314" />
<vx-text copyable text="订单号：VX202610300001" @copy="onCopy" />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| text | string \| number | `''` | 文本内容；数字转字符串，空串不渲染 |
| type | `default` \| `secondary` \| `primary` \| `success` \| `info` \| `warning` \| `danger` | `default` | 文本颜色；secondary 是次要灰，其余按语义表达状态 |
| size | `sm` \| `md` \| `lg` | `md` | 字号和行高，13 / 15 / 17 与 20 / 22 / 24 |
| weight | `regular` \| `medium` \| `semibold` \| `bold` | `regular` | 字重 400 / 500 / 600 / 700 |
| color | string | `''` | 自定义颜色，字面值；优先于 type，disabled 时不生效 |
| align | `left` \| `center` \| `right` | `left` | 对齐；block 或确定宽度下生效 |
| decoration | `none` \| `underline` \| `line-through` | `none` | 装饰线 |
| block | boolean | `false` | 独占一行，宽度铺满父级 |
| maxLines | number | `0` | 最多显示几行；0 不限，1 单行省略，2 以上多行截断 |
| copyable | boolean | `false` | 长按复制，成功抛 copy |
| selectable | boolean | `false` | 文本可选中；App 弹出复制菜单，Web 可选择。与 copyable 同时打开时不生效 |
| clickable | boolean | `false` | 可点击：按下变淡并抛 click |
| disabled | boolean | `false` | 停用：转 disabled-text，不抛 click 和 copy |
| format | `none` \| `phone` \| `amount` \| `bank-card` \| `id-card` | `none` | 格式化方式；先格式化再显示 |
| currency | string | `'¥'` | 金额前缀；只在 format="amount" 时生效；传 null 回默认 `¥` |
| decimals | number | `2` | 金额小数位 0–6；只在 format="amount" 时生效；传 null / 非有限值回默认 2，超界收敛 |

## 事件

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| click | 可点击文本被点击时触发；disabled 不抛，静态文本不拦事件 | 格式化后的完整文本 string |
| copy | 长按复制成功时触发；组件不调用轻提示（系统提示除外） | 格式化后的完整文本 string |

没有插槽，也没有方法。同一行多段文字各用一个实例，父级用 `flex-direction: row; flex-wrap: wrap`，间距由父级留白给。

## 说明

- 默认按内容宽度排，`block` 铺满父级；组件不加外边距、内边距、底色、描边和圆角。
- `type` 只有 `default` 和 `secondary` 是正文层级，其余语义色只表达状态；warning 用 `warning-ink`。
- `size` 是正文档位，不借控件字号；页面级 28 / 34 的展示标题仍用页面自己的 text。
- `format` 只接数值本身：phone 只处理 1 开头的 11 位，amount 默认 ¥ 和两位小数，bank-card 每四位分组，id-card 保留前 6 后 4；带标签的整串原样返回。
- `maxLines` 只影响视觉显示：`copy` 和 `click` 永远拿格式化后的完整文本，PC 按钮的 aria-label 也是完整显示文本，不随视觉省略号变短；多行截断在 App 5.21+、Web、微信小程序可用。
- `copyable` 和 `selectable` 只选一个，同时打开时按复制（selectable 不生效）。PC 桌面下 copyable 仍只有原来的长按复制，不是 Tab 停靠点、也没有键盘入口；需要键盘复制时，请由业务在旁边提供自己的命名 vx-button，并复制同一份格式化文本。
- `clickable` 抛 `click(text)` 并拦下这一笔事件。桌面下 clickable 且存在可显文本时，根节点才是可键盘激活的 `role="button"`（Enter / Space 与鼠标走同一 click 出口）；clickable=false 仍是静态文本，键盘入口由外层提供（见下面「PC 交互与读屏」）。
- `disabled` 同时关掉点击、复制和选择，文字转 `disabled-text`。
- 从 ThorUI `tui-text` 迁移：`gray` / `black` → `secondary` / `default`，`fontWeight` 数字换成 `regular` / `medium` / `semibold` / `bold`，`highlight` → `clickable`，`disable` → `disabled`。

## PC 交互与读屏

只在 `vxDesktopInteraction` 为真的 Web 桌面启用；600 宽 / legacy 收回全部新增语义。不改字号 / 行高 / 字重 / 颜色 / 对齐 / 装饰 / block / maxLines 排版与原来的点击 / 长按行为。

- **clickable 才是 button**：`clickable=true` 且 `displayText.trim()` 非空时，根节点是 `role="button"` + `tabindex="0"` + `vx-pc-focusable` 的单一 Tab 停靠点；`aria-label` 取**显示出来的文本**（`format` 之后，phone / amount / bank-card / id-card 均如此），Enter / Space 与鼠标走同一个 `emit('click', 显示文本)` 出口并忽略 repeat / isComposing。`clickable=false` 保持静态文本，没有 role / tabindex / 焦点环；`selectable` / `copyable` 不会因此自动获得 tabindex。空串 / 纯空白 / null 没有可显文本，不生成可聚焦的无名节点；数字 0 正常显示并命名「0」。
- **disabled**：保留 `role=button` 与 `vx-pc-focusable` 类，但写 `aria-disabled="true"` + `tabindex="-1"`；鼠标、Enter、Space 都不抛 `click`，长按也不复制。动态 `clickable` 关闭 / 打开、`disabled` 开关会即时收回或恢复这些属性与类；`text` 变空时同样退出 button。keyed 重建、动态 `text` / `format` / `currency` / `decimals` / locale 绑定文案会对账名称与点击参数。
- **名称与 aria**：按钮名称与 `aria-label` 都是显示后文本；因为 `aria-labelledby` 在可访问名称计算里优先于 `aria-label`，clickable 生效期间会先摘下调用方写在根上的该属性，退出按钮 / 600 / legacy 时按当前 attrs 写回。调用方根上直接写的 `aria-label` 也只在非按钮态保留，按钮态让位给显示文本。
- **格式化与 null**：`phone` 掩码、`amount` 千分位 + 小数位 + 前缀、`bank-card` 四位分组、`id-card` 掩码后的值才是 aria / click / copy 文本；`currency` 传 null 回默认 `¥`（空串仍表示不要前缀），`decimals` 传 null 回默认 2 位，`format` 传 null 按 none；不匹配格式的带标签文本原样返回。
- **maxLines**：只用 CSS 单行省略 / 多行 clamp 做视觉截断，可访问名称（aria-label）与 DOM 文本仍是完整显示文本，不会按省略号截短，也不把装饰线、字重、颜色、对齐和行高读进名称。
- **copyable 的 PC 边界**：长按仍只走原指针 / 触屏出口（复制成功才抛 `copy`，参数是格式化后的完整文本）；PC 不把它变成 Tab 停靠点，也不伪造 Ctrl / Cmd+C。需要键盘复制的业务请自己提供一个命名 `vx-button`，并复制同一份格式化文本。`selectable` 与 `copyable` 同开仍按原有规则复制优先。
- **600 / legacy**：收回 `role` / `tabindex` / `aria-label` / `aria-disabled` / `vx-pc-focusable` 并还原调用方原有 `aria-labelledby` / `aria-label`；文字、字号、行高、字重、颜色、对齐、装饰与 maxLines 外观保持原样。

- 第三十一批补验：WebKit 移除获焦节点 `tabindex` 后会异步才掉到 body；焦点接续在 nextTick / `setTimeout(0)` 后额外 50ms 兜底，仅在 activeElement 为 body 时接回下一个 Tab 序目标。
