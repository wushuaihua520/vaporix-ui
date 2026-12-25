# vx-avatar

头像。`src` 有值时先加载图片，失败后按 `text` 首字 → `icon` → `user` 图标逐级回落；`src` 变化会重新尝试。首字按 code point 取，emoji 不会被截成半个。描边画在外框内侧，不改变 32 / 40 / 48 的外框尺寸。

## 示例

```vue
<vx-avatar src="/static/demo/card/avatar-cs.png" />
<vx-avatar text="汽" />
<vx-avatar icon="camera" type="primary" />
<vx-avatar text="😀" size="lg" ring type="primary" />
<vx-avatar :src="avatarUrl" text="汽" clickable @error="onAvatarError" @click="openProfile" />
<vx-avatar :src="avatarUrl" alt="张三的头像" text="张" clickable @click="openProfile" />
<vx-avatar icon="camera" aria-label="打开相机设置" clickable @click="openCamera" />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| src | string | `''` | 图片地址；空串直接走首字，不经过图片节点 |
| text | string | `''` | 首字，先 `trim` 再按 code point 取第一个字符 |
| icon | string | `''` | 字体图标名，取 `libs/icons/codepoints.ts` 里已有的名字；空值回落到 `user` |
| size | `sm` \| `md` \| `lg` | `md` | 外框 32 / 40 / 48 |
| shape | `circle` \| `rounded` \| `square` | `circle` | 圆形 / 小圆角 / 直角 |
| type | `default` \| `primary` \| `success` \| `warning` \| `danger` \| `info` | `default` | 首字与图标的浅底和前景 |
| ring | boolean | `false` | 2px 内描边，画在外框内侧，不改变外框尺寸 |
| bgColor | string | `''` | 字面值，覆盖 `type` 的底色；图片态也铺 |
| color | string | `''` | 字面值，覆盖首字和图标的前景色 |
| mode | `aspectFill` \| `aspectFit` | `aspectFill` | 透传给原生 `image` 的填充方式 |
| clickable | boolean | `false` | 可点击：按下变淡并抛 click；只写 `@click` 不传也算可点 |
| alt | string | `''` | 图片替代说明；PC 可读名称的首选，也会写进内部 `img` 的 alt |
| ariaLabel | string | `''` | 可读名称；alt 为空时次选，优先于 text / icon / 默认名；legacy 下仍写回根节点 `aria-label` |

## 事件

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| error | 图片加载失败时触发一次；`src` 为空不抛事件 | 无 |
| click | 有 `@click` 监听或 `clickable` 为 true 时触发；显式 `clickable=false` 和静态头像不拦外层点击 | 无 |

## 说明

- 回落链：`src` → `text` 首字 → `icon` → `user`。图片失败只记一次不重试，`src` 变化后重新走一遍。
- 首字先 `trim`，取第一个 code unit；是高位代理时连取两个，emoji 和中文首字都不会乱码。
- 外框 32 / 40 / 48，首字 12 / 14 / 16，图标 14 / 16 / 18，图标不走 `vx-icon` 的三档。
- 底色取 `*-soft`、前景取 `*-pressed`，`warning` 取 `warning-ink`；图片态不铺底色，除非传了 `bgColor`。
- `ring` 是内层 2px 描边，外框不加 `border`，尺寸不会变大。
- 只写 `@click` 也算可点，按下变淡并停在头像上；显式 `clickable=false` 时不淡、不拦外层点击。
- 不做徽章、在线状态点、裁剪上传和长按保存：徽章用 `vx-badge` 的 `absolute` 包一层。

## PC 交互与读屏

只在 `vxDesktopInteraction` 为真的 Web 桌面启用；legacy 和 600 宽回退后收回本批加的全部属性，保留原 DOM。没有 `disabled` prop，也没有插槽。

- 真可点时（`clickable=true`，或业务只写 `@click` 且没有显式 `clickable=false`，沿用 `vnode.props` 上的既有 `listenerClickable` 判定）根节点是 `role="button"` + `tabindex="0"` + `vx-pc-focusable`：全局焦点环 2px / -3px / currentColor，满幅图片上另叠一圈只在 `:focus-visible` 时出现的同值焦点覆盖层。Enter / Space 与鼠标走同一个 `click` 出口（无参数），忽略 `event.repeat` 与 `event.isComposing`，不会重复触发。可点时的鼠标点击仍在头像处 `stopPropagation`；`clickable=false` 时点击不拦、继续冒泡、不抛 `click`。
- 不可点的静态头像是展示件：`role="img"` + `aria-label`，没有 `tabindex`、不进 Tab 顺序、不带焦点环类，也不会成为 button。可读名称：`alt` → `ariaLabel` → `text`（trim 后）→ 显式图标名（`vx.avatar.iconName`，如「头像图标：camera」）→ 当前 locale 的用户头像（`vx.avatar.user`，简中「用户头像」/ 繁中「使用者頭像」/ 英文「User avatar」）。空串 / 纯空白 / null 逐级回落，不粘旧 locale，也不拿 `src` 或文件名当名称。未知图标按 user 回退。
- 内部 `img` 的 alt 只放显式说明（`alt` → `ariaLabel`，否则空串）；uni-h5 在图片加载完成后才插内部 `<img>`，`@load` 后再对账。首字 `.vx-avatar__text`、图标 `.vx-avatar__glyph` 与内部 `img` 在 PC 下都 `aria-hidden`（Chrome 仍会把带 alt 的内部 img 留在可访问树里，与根 `aria-label` 同名读两遍），名称只读一次；legacy / 600 还原内部 img 的 aria-hidden。图片失败 / 空 `src` 后仍按 text → icon → user 回落并保持正确名称。坏地址只抛一次 `error`，`src` 变化才重新给一次机会。
- `clickable` 动态 true → false 会立刻收回 button 语义并把焦点按文档 Tab 顺序交给下一站（没有再给上一站），再切回来恢复；keyed 重建 / 卸载时同样接续焦点。宽屏 ↔ 600 / legacy 由共享 `vxUsePcLegacyFocusHandOff` 接续。
- 不改 32 / 40 / 48 尺寸、圆角、对齐、类型色、`bgColor` / `color`、`ring`、`mode` 裁剪；`ariaLabel` 显式值在 legacy 仍按旧 attrs 约定写回根节点。
