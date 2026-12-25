# vx-loading

加载中。转圈加可选文案，横排或纵排，三种转圈形态；`overlay` 打开后铺满页面居中显示，并挡住页面点击。

## 示例

```vue
<vx-loading />
<vx-loading text="保存中" type="primary" />
<vx-loading text="正在加载..." layout="column" size="lg" />
<vx-loading text="正在加载..." variant="arc" type="info" />
<vx-loading text="正在加载..." variant="bars" type="success" />
<vx-loading v-if="saving" overlay text="正在保存..." />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| text | string | `'加载中'` | 转圈旁的文案；传空串只显示转圈 |
| wrap | boolean | `true` | 文案换行；关掉后保持单行 |
| type | `primary` \| `success` \| `info` \| `warning` \| `danger` \| `default` | `default` | 转圈颜色，不改变文案颜色 |
| size | `sm` \| `md` \| `lg` | `md` | 转圈 14 / 18 / 22，文案 13 / 13 / 15 |
| variant | `ring` \| `arc` \| `bars` | `ring` | 圆环、开口弧、十二瓣 |
| layout | `row` \| `column` | `row` | 横排或纵排；`overlay` 固定纵排 |
| overlay | boolean | `false` | 全屏浮层，面板居中，挡住页面点击 |
| mask | boolean | `true` | 浮层带遮罩；关掉后仍挡住点击，只是不压暗页面 |
| maskColor | string | `''` | 自定义遮罩色，字面值；不传时用 `--vx-color-mask` |
| zIndex | number | `1050` | 浮层层级，压在消息提示上、轻提示下 |

没有事件和插槽。

## 说明

- 行内默认横排，`layout="column"` 时转圈在上；尺寸只改转圈和文案，不加外层间距。
- `type` 只改转圈；文案在行内保持次要灰，浮层里转圈和文案一起用正文色。
- `overlay` 是整页浮层，用 `v-if` 控制显隐；面板最小 120、最大 240，`md` 圆角加阴影。
- `mask=false` 只去掉压暗，整层仍接住点击；层级 1050，不要和消息提示、轻提示叠用。
- 三种形态共用 700ms 节奏，`bars` 最重，同一页只用一种。
- 关键帧 5.31 起在 App 端可用；文案仍要能独立说明在等什么，别只靠转圈。
- 加载中不是骨架屏、进度条或百分比，需要占位或进度时换对应组件。
- 全屏浮层挂在页面根节点，不要放进 `scroll-view` 或卡片。

## PC 交互与读屏

只在 `vxDesktopInteraction` 为真的 Web 桌面启用；legacy 和 600 宽回退后收回本批加的全部属性，保留原 DOM。没有新增 props、事件或插槽，也没有 tabindex / 焦点环。

- 行内根节点是只读 `role="status"` + `aria-live="polite"` + `aria-atomic="true"`，不进 Tab、不抢焦点。名称来自可见 `text`；有文案时不再写 `aria-label`（避免名称和正文读两遍），`text=""`、纯空白或 `null` 时才把当前 locale 的「加载中 / 載入中 / Loading」写进 `aria-label`。默认（不传 `text`）的正文本来就是这份本地化文案。一行里的多个实例各有一个 status、各读自己的名字，不嵌套第二层 live。
- `overlay=true` 仍是通用 loading，不是 dialog：不加 `role="dialog"` / `aria-modal` / tabindex，不把焦点送进转圈，不写 `aria-busy`（它可能压住唯一的 status 播报）。打开时在页面根方向的兄弟节点挂 `inert` + `aria-hidden`，祖先滚动宿主临时 `tabindex="-1"`，键盘 Tab / Shift+Tab 和程序化 focus 都回不到背景；关闭（外部 `v-if` 卸载 / `overlay` 回 false / 回 legacy）按引用恢复原值和临时 tabindex，只在焦点仍丢在 body 时把焦点还给打开者。多个 overlay 同屏时保留其它 loading 的根与祖先分支（不互相 inert），祖先 `tabindex=-1` 用节点级引用计数、任一关闭顺序都不残留，共享同一个打开者、最后一个关闭时才归还。与 `vx-loader` 的 overlay 同屏也互认（keep / opener 同样跨两类）；已挂在 DOM 里、后来才用 `v-show` 展示的第二只 overlay，会先还原第一只写在自己祖先 host 上的旧隔离状态，关闭时若旧隔离还在再补回。遮罩期间 opener 被隐藏 / 删除时，关闭后按文档顺序接下一站，不留在 body。`mask=false` 只去掉压暗，shield 仍挡住点击；`zIndex` / `maskColor` / 动画不变；`maskColor=null` 或非字符串按空串回默认 `--vx-color-mask`。
- 第二十八批起，`vx-loadmore` 的根节点自己承担唯一的 status / live / 名称，内层 vx-loading 只做视觉展示（根节点 `aria-hidden`）；单独使用这里的行内 vx-loading 时仍是它自己的 status。`vx-virtual-list` 的 loading 期间尾部 / 空态 wrapper 也会让出 status（根仍 `aria-busy=true`），noMore / emptyText 时再由 wrapper 承担。
- `wrap` / `type` / `size` / `variant` / `layout` 动态变化只重绘外观，status 三件套、名称和无 Tab 不变；`text`、`overlay`、locale、mode 由 `watchEffect` 在 post 对账。原始触摸遮罩、shield 的点击拦截与空 `onOverlayClick` 出口保持。
