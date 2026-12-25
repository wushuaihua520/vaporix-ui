# vx-tips

消息提示是浮层，不占布局。顶部是整条横幅，居中和底部是圆角浮层；`duration` 到点自动收起，也可以常驻后手动关闭。

## 示例

```vue
<vx-tips v-model:show="tipsVisible" text="操作成功" type="success" />
<vx-tips v-model:show="tipsVisible" position="top" type="warning" text="网络连接已断开" />
<vx-tips v-model:show="tipsVisible" position="bottom" icon="check-circle" text="已保存到草稿" />
<vx-tips v-model:show="tipsVisible" text="点一下关闭" :duration="0" closable />
<vx-tips v-model:show="tipsVisible" position="top" type="primary" :opacity="0.6" text="整条半透明" />
```

`ref` 上暴露 `open()` / `close()`，重复触发同一条提示时改 props 再调 `open()`，计时会重新开始，不用叠两个实例。

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | boolean | `false` | 显示提示，支持 `v-model:show`；自动关闭会同步回 `false` |
| text | string | `''` | 提示文案；传默认插槽时忽略 |
| type | `primary` \| `success` \| `info` \| `warning` \| `danger` \| `default` | `default` | 语义色 |
| position | `top` \| `center` \| `bottom` | `center` | 顶部横幅、垂直居中、底部浮层 |
| duration | number | `2000` | 自动关闭时间，单位毫秒；`0` 常驻 |
| offset | number | `0` | 贴边微调，单位 px；`top` 往下、`bottom` 往上。顶部已经在导航栏下方，这里只加额外距离 |
| maxWidth | string | `'320px'` | 浮层最大宽度，需带单位；`top` 忽略 |
| icon | `VxIconName` | — | 文案前的图标，取值见 `libs/icons/codepoints.ts` |
| closable | boolean | `false` | 显示关闭图标；legacy 点整条关闭并抛 `close`。PC 下关闭图标是独立关闭按钮，支持 Enter / Space，显示时还有栈顶 Esc |
| zIndex | number | `1010` | 浮层层级 |
| bgColor | string | `''` | 自定义底色，字面值 |
| bgOpacity | number | `1` | 底色不透明度，0–1；只作用在底色上 |
| color | string | `''` | 自定义文字和图标色，字面值 |
| opacity | number | `1` | 整条提示的不透明度，0–1；底色、文字、图标和阴影一起淡 |
| liquidGlass | boolean | — | 底层换液态玻璃面：磨砂透底加发丝描边，页面内容从条下透出。传 `true` 强制玻璃，不传跟随全局控件风格；玻璃面不接 `bgColor`，语义底色 `type` 同样让位，文字用正文色 |

## 事件

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| close | 自动关闭、点关闭或调 `close()` 时触发 | 无 |
| update:show | `v-model:show` 同步，自动关闭时回传 `false` | boolean |

## 插槽

| 插槽 | 说明 |
| --- | --- |
| default | 消息正文，替换 `text`；颜色和字号自己带 |

## 方法

| 方法 | 说明 |
| --- | --- |
| open() | 显示并重新计时；同一条提示重复触发用它 |
| close() | 立刻收起并抛 `close` |

## 说明

- 提示是浮层，挂在页面根节点、和滚动容器平级；放进 `scroll-view` 会被滚动带走或裁掉。
- `top` 铺满整条、直角，贴在导航栏下方（原生导航栏和自绘导航栏都算），Web 和小程序读安全区；`center` / `bottom` 是 `md` 圆角盒子，默认最大宽度 320。
- `type` 是实心底加 `on-*` 前景，`default` 用正文反相底，亮暗自动互换。
- `duration` 到点自动关，`0` 常驻；自动关闭、手动关闭都抛 `close`，父组件改 `show` 不回抛。
- `bottom` 在安全区之外再多留 16；自定义底栏用 `offset` 抬高。
- `bgColor` / `bgOpacity` 只改底色，`color` 改文字和图标；`opacity` 让整条一起淡，与 `bgOpacity` 同时传时相乘。
- 文案超出一行时在 `maxWidth` 内换行，浮层跟着长高；长文案要加 `duration` 或常驻。

## PC 交互（第二十二批）

`vxDesktopInteraction` 为真时（`auto` 命中宽屏精细指针，或显式 `desktop`）：

- 仍是**非模态短暂提示**，不是 dialog：不补 `role="dialog"` / `aria-modal`，不做焦点陷阱、不自动 `focus()`，根节点没有 `tabindex` / `vx-pc-focusable`。`z-index`、定位、贴边、`offset` / `maxWidth`、安全区、入场动画和 `pointer-events`（整层不接指针，只有盒子接）都不变；没有遮罩，也不锁页面滚动。
- `text` 模式（没有默认插槽）把视觉 `.vx-tips__text` 与图标层 `aria-hidden`，另用一个视觉隐藏的 `.vx-tips__live` 作为唯一 live region：先在显示时插入空节点，下一拍再写文案。`default` / `primary` / `success` / `info` → `role="status"` + `aria-live="polite"`；`warning` / `danger` → `role="alert"` + `aria-live="assertive"`；两者都是 `aria-atomic="true"`。不设 `aria-label`（不造默认名，空 `text` 就保持空）。
- 已经显示时再 `open()`、改 `text` / `type` 都走「清空 → 下一拍写回」，同一句也能重新播报一次。只改 `position` / `duration` 不重新播报（只影响布局和计时）；`duration` 到点自动关、`close()`、点整条盒、外部 `show=false`、卸载只清理 live，不重复播报，也不多抛一次 `close`。
- 使用**默认插槽**时不能隐藏插槽（里面可能有链接 / 按钮）：不渲染隐藏 live，改为把 `role="status" | "alert"`、`aria-live`、`aria-atomic` 挂在 `.vx-tips__content` 上，插槽内容仍保留自己的语义 / Tab。整条 `.vx-tips__box` 不会变成 `role="button"`。
- `closable=true` 时，PC 下 `.vx-tips__close` 是独立 `role="button"` + `tabindex="0"` + `vx-pc-focusable`，名称是本地化 `vx.tips.close`（简中「关闭提示」/ 繁中「關閉提示」/ en「Close tip」）加当前 `text`；Enter / Space 走同一个 `close()` 出口并忽略 `repeat` / `isComposing`。整条盒子仍可鼠标点击关闭。关闭叉在 Tab 顺序内且 Tab 可以离开（不加循环）；`closable=false` 时没有 Tab 停靠点。关闭后再次显示会重新拿到 role / 名称 / tabindex 与焦点环。
- 显示时（桌面且 `closable`）登记共享浮层层栈 token；Esc 只在栈顶时响应（忽略 `repeat` / `isComposing`），关闭并抛一次 `close`。多条 closable 提示按显示登记顺序只有最后一条响应；和 `vx-popup` / `vx-modal` / `vx-select` 等共用栈时，只关栈顶那层。`closable=false` 的提示不占栈、不拦 Esc；点遮罩（本组件没有遮罩）无额外行为。
- 显示时记录当前焦点为打开者；关闭（自动关闭、`close()`、Esc、Enter / Space、外部 `show=false`、卸载）时若焦点正在提示内或已丢到 `body`，下一拍归还给仍连接的打开者（否则按文档顺序找下一个 / 上一个可聚焦元素）。用户已经自己移走焦点时不抢；关闭后可正常重开。
- 多实例各有自己的 live region / 计时 / 层栈 token / close，互不覆盖。`duration=0` 常驻、自动关闭、外部 `show` 写入、动态 `text` / `type` / `position` / `duration` / 再 `show` / 重复 `open()`、空 `text` 与 `null` 或非字符串的 `text` / `color` / `bgColor` / `maxWidth` / `icon` 都沿用原逻辑并安全收口。
- 与 `vx-toast` 的隐藏 live、`vx-countdown` 的 `role="timer"` + `aria-live="off"` 不共享节点、不互相改写；tip 只在桌面按自己的语义播报，countdown 仍不播报。
- legacy / 600 窄宽会收回 live region、role / aria-live / aria-atomic / aria-hidden、关闭叉的 role / tabindex / aria-label / 焦点环类，恢复原来的图标与整条点击关闭；收回关闭叉 tabindex 时若焦点原本在提示内，按文档顺序接根外下一站（没有则上一站），不落 body。
