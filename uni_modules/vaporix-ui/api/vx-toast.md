# vx-toast

轻提示。全屏浮层、盒子居中，图标加一句短文案，默认 2000ms 自动收起。提示期间整层接住点击，点浮层可以提前关闭。

## 示例

```vue
<vx-toast v-model:show="toastVisible" text="操作成功" type="success" />
<vx-toast v-model:show="toastVisible" text="提示信息，无图标" type="info" :show-icon="false" />
<vx-toast v-model:show="toastVisible" image="https://cdn.example.com/icon.png" text="已加入收藏" />
<vx-toast v-model:show="toastVisible" :duration="0" text="常驻提示，点一下关闭" />
```

`ref` 上暴露 `open()` / `close()`；重复触发同一条时先改 props 再调 `open()`。

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | boolean | `false` | 显示提示，支持 `v-model:show`；自动关闭会同步回 `false` |
| text | string | `''` | 提示文案；超过最大宽度时换行 |
| type | `primary` \| `success` \| `info` \| `warning` \| `danger` \| `default` | `default` | 语义类型，只决定默认图标 |
| duration | number | `2000` | 自动关闭时间，单位毫秒；`0` 常驻 |
| maxWidth | string | `'240px'` | 盒子最大宽度，需带单位 |
| icon | `VxIconName` | — | 自定义字体图标；不传时跟 `type` |
| image | string | `''` | 自定义图标图片地址，优先于 `icon` |
| variant | `regular` \| `fill` | `regular` | 字体图标字重；`image` 不受影响 |
| showIcon | boolean | `true` | 显示图标；关掉后是纯文字提示 |
| zIndex | number | `1100` | 浮层层级 |
| bgColor | string | `''` | 自定义底色，字面值 |
| bgOpacity | number | `0.9` | 底色不透明度，0–1；只作用在底色上 |
| color | string | `''` | 自定义文字和字体图标色，字面值 |
| liquidGlass | boolean | — | 盒子换液态玻璃面：磨砂透底加发丝描边，页面内容从盒下透出。传 `true` 强制玻璃，不传跟随全局控件风格；玻璃面不接 `bgColor`，文字用正文色 |

## 事件

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| close | 自动关闭、点浮层或调 `close()` 时触发 | 无 |
| update:show | `v-model:show` 同步，自动关闭时回传 `false` | boolean |

## 方法

| 方法 | 说明 |
| --- | --- |
| open() | 显示并重新计时；重复触发同一条时用它 |
| close() | 立刻收起并抛 `close` |

## 说明

- 轻提示挂在页面根节点，放进 `scroll-view` 会被滚动带走或裁掉。
- 盒子最小 120、最大 240，内边距 24，图标 40，文案 15 / 22。
- `type` 只决定默认图标，盒子固定用正文反相底，亮暗自动互换；默认 0.9 不透明度。
- `duration` 到点自动关，`0` 常驻；自动关闭、点浮层和 `close()` 都抛 `close`。
- `image` 优先于 `icon`，固定 40 × 40 等比展示；extend 图标要先引入 `icons-extend.css`。
- `bgColor` / `bgOpacity` 只改底色，`color` 改文案和字体图标，不影响图片。
- 层级默认 1100，同一屏只放一条。

## PC 交互（第二十批）

`vxDesktopInteraction` 为真时（`auto` 命中宽屏精细指针，或显式 `desktop`）：

- 仍是**非模态短暂提示**：不补 `role="dialog"` / `aria-modal`、不做焦点陷阱、不自动 `focus()`、不加 `tabindex` 或 `vx-pc-focusable`，Tab 顺序不经过它。
- 桌面下 `.vx-toast` 整层改为 `pointer-events: none`，只有 `.vx-toast__box` 接指针。页面其他控件照常可点 / 可输入；点击提示盒仍走原 `onTap` → `close()`（legacy / 触摸下仍是整层点击关闭）。`z-index`、定位、动画和盒子样式不变。
- 可见 `.vx-toast__box` 及其图标 / 图片加 `aria-hidden`；读屏只读一个视觉隐藏的 `.vx-toast__live` live region。live region 先以空内容插入，下一拍写入 `text`，保证内容变化能被播报且只播报一次；不设 `aria-label`（名称就是 `text`，没有本地化默认名可粘旧值）。
- 语义映射：`default` / `primary` / `success` / `info` → `role="status"` + `aria-live="polite"`；`warning` / `danger` → `role="alert"` + `aria-live="assertive"`；两者都 `aria-atomic="true"`。`type` 动态切换会同步 role / aria-live 并重新播报一次。
- 重复 `show` / 已显示时调用 `open()` / 改 `text` 都会「清空 → 下一拍写回」，同一句也能重新播报；`show=false`（含自动关闭、点击盒、`close()`、外部写回、`v-if` 卸载）会清空 live region。
- `duration=0` 常驻，自动关闭仍按原计时；多实例各有一个自己的 live region，互不覆盖（视觉仍沿用同屏居中叠层，建议一屏只放一条）。
- 文字超长仍在 `maxWidth` 内换行；`icon` / `image` / `showIcon` 的显示逻辑不变。legacy / 窄屏（600）时收回 `vx-toast--pc` 类、`aria-hidden`、role / aria-live 与 live region，恢复原整层点击关闭与 DOM。
- 回调与 `open()` / `close()` 方法不变；`open()` 在已显示时仍会重新计时。
- `text` / `image` / `maxWidth` / `color` / `bgColor` / `icon` 传 `null` 或非字符串不再读 `.length` 抛错，按空串处理。
