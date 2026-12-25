# vx-datetime

日期时间选择器。底部弹层里的滚轮，`mode` 决定出现哪几列（年、月、日、时、分、秒），默认年月日加时分。打开时停在已选值，滚动只改草稿，点确定才写回 `v-model`。支持年份区间、分钟 / 秒步长、单位置顶和自定义输出格式。`ref` 上暴露 `open()` / `close()`。

## 示例

```vue
<vx-datetime v-model="bookDate" v-model:show="dateVisible" mode="date" title="选择预约日期" />

<vx-datetime v-model="bookTime" v-model:show="timeVisible" mode="time" format="HH:mm" />

<vx-datetime v-model="birthday" v-model:show="birthdayVisible" mode="date" :start-year="1950"
	:end-year="2026" />

<vx-datetime v-model="remindAt" v-model:show="remindVisible" :minute-step="5" unit-position="top" />
```

`mode` 决定列数和默认格式，取值见下表；`v-model` 的写法跟着 `mode` 走。

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | string | `''` | 已确定的值，支持 `v-model`；写法按 `mode` |
| show | boolean | `false` | 显示面板，支持 `v-model:show` |
| mode | `VxDatetimeMode` | `datetime` | 选择模式，决定出现哪几列 |
| title | string | `''` | 头部标题，可选 |
| ariaLabel | string | `''` | PC 对话框的读屏名称；不传时依次用 `title`、本地化「日期时间选择」 |
| cancelText | string | `'取消'` | 取消按钮文案 |
| confirmText | string | `'确定'` | 确定按钮文案 |
| startYear | number | `1980` | 年份下限，收口到 1000–2999 |
| endYear | number | `2050` | 年份上限 |
| minuteStep | number | `1` | 分钟步长，1–30 |
| secondStep | number | `1` | 秒步长，1–30 |
| unitPosition | `inline` \| `top` | `inline` | 单位跟数值后面，或单独一行 |
| format | string | `''` | 输出格式，不传按 `mode` |
| maskClosable | boolean | `true` | 点遮罩关闭并抛 `cancel` |
| maskColor | string | `''` | 自定义遮罩色，字面值 |
| zIndex | number | `1000` | 浮层层级 |

`mode` 的取值和默认格式：

| 值 | 列 | 默认格式 |
| --- | --- | --- |
| `year` | 年 | `YYYY` |
| `year-month` | 年、月 | `YYYY-MM` |
| `month-day` | 月、日 | `MM-DD` |
| `date` | 年、月、日 | `YYYY-MM-DD` |
| `date-hour` | 年、月、日、时 | `YYYY-MM-DD HH` |
| `datetime` | 年、月、日、时、分 | `YYYY-MM-DD HH:mm` |
| `datetime-second` | 年、月、日、时、分、秒 | `YYYY-MM-DD HH:mm:ss` |
| `time` | 时、分 | `HH:mm` |
| `time-second` | 时、分、秒 | `HH:mm:ss` |
| `minute-second` | 分、秒 | `mm:ss` |

## 事件

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| confirm | 点确定时触发，面板同时收起 | 格式化后的 string |
| cancel | 点取消或可关闭的遮罩时触发 | 无 |
| change | 滚动停止、值真的变化时触发 | 格式化后的 string |
| update:show | `v-model:show` 同步，收起时回传 `false` | boolean |
| update:modelValue | `v-model` 同步，只在确定时回传 | string |

## 方法

| 方法 | 说明 |
| --- | --- |
| open() | 打开面板 |
| close() | 立刻收起，不抛 `cancel`，不改 `v-model` |

## 键盘与读屏（PC 桌面交互）

- 面板 `role="dialog"` / `aria-modal="true"`，名称取 `ariaLabel` → `title` → 本地化「日期时间选择」；`aria-describedby` 指向视觉隐藏的 `.vx-datetime__status`（`role="status"` / `aria-live="polite"` / `aria-atomic="true"`），文本是本地化前缀加当前草稿按 `format` 拼出的字符串，随步进和 locale 更新。
- 每一列是 `role="listbox"`、`tabindex=0`，名称按字段本地化为「年 / 月 / 日 / 时 / 分 / 秒」；选项 `role="option"` 带 id，当前项 `aria-selected="true"`，列上的 `aria-activedescendant` 指当前项。顶部单位行与分隔线在 PC 下 `aria-hidden`。
- Tab 顺序：取消 → 各列（从左到右）→ 确定 → 取消 循环，Shift+Tab 反向；打开时焦点进第一列（随 mode 是年 / 时 / 分），关闭 / 取消 / 确认后归还打开者。动态列重建（例如切 mode）让焦点掉到 body 时按原列下标接回，超出收在最后一列，没有列就退到取消。
- 列上 ↑↓ 步进一个候选，Home / End 到候选首尾（年份是 `startYear` / `endYear`，分钟 / 秒是步长网格首尾，日是当月 1 日 / 最后一天）；←→ 在相邻列之间移焦，不循环、不改值；Enter 走原确认出口（写回 `v-model`、抛 `confirm`、关闭）；Esc 由 vx-popup 的共享层栈在栈顶时走 `cancel()`。`repeat`、`isComposing` 与 Alt / Ctrl / Meta 组合键不处理。
- 候选列表直接按 `startYear` / `endYear`、`minuteStep` / `secondStep`、当月天数（含闰年）生成：越界年份、步长外刻度、当月没有的日期不会出现在 DOM 里，因此没有 disabled option；年份区间至少一项、步长至少两个刻度、每月至少 28 天，列恒非空。没有逐列名称配置、combobox / type-ahead、12 小时制。
- 滚轮拖动 / 惯性、遮罩、`confirm` / `cancel`、`v-model` 与 `open()` / `close()` 都保持原行为；桌面下背景祖先兄弟节点铺 `inert` + `aria-hidden`（遮罩保留可点，引用计数还原），Tab 只在本面板内循环。legacy / 触摸宽度不写 role / aria / tabindex，不挂 `vx-pc-focusable`；显式 `ariaLabel` 仍按旧 attrs 透传给根节点。

## 说明

- 面板贴底、只圆上两角，最大宽度 480px；底部安全区由面板内边距承担。
- 头部高 52：取消用次要色、确定用主色，标题 17 / 24 / 600 居中，太长单行省略。
- 滚轮每行 44、可视区五行，指示器高度必须等于行高；行文字 15 / 22，选中加 600 字重，六列时收一档到 13 / 20。
- 暗色下原生蒙层会在两端发白，组件已换成透明，选中行靠字重和颜色区分。
- 打开时把 `v-model` 解析成草稿，读不出来或超出年份区间时回落到当前时间 / 区间边界。
- 滚动只改草稿，点确定才写回；取消、遮罩和 `close()` 都不动已提交的值。
- 天数跟着年月走，换月换年时选中的日超出当月会收口。
- `format` 认 `YYYY` / `MM` / `DD` / `HH` / `mm` / `ss`，其余字符原样保留；只改输出文本，不做时区换算。
- 挂在页面根节点，层级 1000，低于弹框；同一屏只开一个。
- 从 ThorUI `tui-datetime` 迁移：数字 `type` 换成 `mode`（`1` → `datetime`、`2` → `date`、`4` → `time` 等），`setDateTime` 换成 `v-model`，`hoursData` / `minutesData` 换成 `minuteStep` / `secondStep`，`unitTop` 换成 `unit-position="top"`；`confirm` 只抛格式化后的字符串。
