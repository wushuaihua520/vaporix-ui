# vx-image

图片底座。加载中铺占位底色，成功后 200ms 淡入，失败只回落一次；圆角只作用于外框，图片一起裁切。点击、加载和失败都只抛事件，预览、长按保存和裁剪不属于这一件。

## 示例

```vue
<vx-image src="/static/demo/card/cover.jpg" width="240px" :ratio="1.78" radius="md" />

<vx-image src="/static/demo/card/thumb-1.jpg" width="120px" height="80px" radius="sm" />

<vx-image src="/static/demo/card/avatar-cs.png" width="64px" height="64px" radius="circle" />

<vx-image src="/static/demo/card/missing.jpg" height="120px" error-text="图片加载失败"
	@error="onImageError" />

<vx-image :src="cover" height="180px" :fade="false" lazy-load @load="onImageLoad" @click="openGallery" />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| src | string | `''` | 图片地址；空串直接走失败态 |
| mode | `aspectFill` \| `aspectFit` \| `scaleToFill` \| `center` | `aspectFill` | 透传给原生 `image` 的 `mode`，其它值回落到 `aspectFill` |
| width | string | `'100%'` | 宽度，需带单位 |
| height | string | `''` | 高度，需带单位；空串时由 `ratio` 或父级高度决定 |
| ratio | number | `0` | 宽 / 高，例如 `1.78`；`0` 表示不按比例，只在 `width` 是 px 或 rpx 时生效 |
| radius | `none` \| `sm` \| `md` \| `lg` \| `circle` | `none` | 外框圆角；`circle` 取 `--vx-radius-pill` |
| placeholder | boolean | `true` | 加载中铺占位底色；失败态始终铺 |
| errorIcon | string | `'image'` | 失败态图标，取 `libs/icons/codepoints.ts` 里已有的名字；extend 图标要先引入 `icons-extend.css` |
| errorText | string | `''` | 失败态文案；空串只显示图标 |
| bgColor | string | `''` | 占位与失败态的底色，字面值；传了盖过 `--vx-color-default-soft`；成功态也留在外框上，`aspectFit` 的留白落在它上面 |
| lazyLoad | boolean | `false` | 懒加载，仅 Web 和小程序生效；App 端由平台决定 |
| fade | boolean | `true` | 加载完成后 200ms 淡入；关闭后直接出现 |
| alt | string | `''` | 图片说明。PC 下作为可读名称首选，同时写到内部 img 的 `alt`；空 / null 不覆盖已有语义，不使用 URL 或文件名兜底 |
| ariaLabel | string | `''` | PC 可读名称次选（`alt` 为空时使用）；不替代 `alt`，空 / null 回退当前 locale 的「图片」 |
| onClick | `() => void` | — | 内部：`@click` 监听的显式 prop 形态（同一实例增删监听时对账用）；业务只写 `@click`，不要直接传 |

## 事件

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| load | 图片加载完成时触发一次 | 无 |
| error | 地址读不到时触发一次；`src` 为空直接显示失败态，不抛事件 | 无 |
| click | 点击图片时触发，失败态也触发 | 无 |

## 说明

- 三态：加载中只铺占位底色，成功按 `fade` 淡入，失败显示图标加文案并在框内垂直居中。
- 尺寸优先级：`height` → `ratio` 换算 → `100%`；前两者都没有时父级必须有确定高度，否则盒子高 0。
- `ratio` 只在 `width` 是 px 或 rpx 时生效，百分比和 `auto` 回落到父级高度并只警告一次；渲染时算好，第一帧不跳。
- `radius` 只写在外框，`circle` 取胶囊圆角，其余取 `sm` / `md` / `lg`。
- 失败只回落一次，不重试也不清空 `src`；重试由业务换 `src` 或 `:key`。同一个地址重新赋值不会触发新的 `load`。
- 只承载图片本身：不提供预览、长按保存、裁剪和占位插槽；预览用 Pro 的 `vx-gallery`，骨架用 `vx-skeleton`。

## PC 交互（第二十二批）

- 没有 `clickable` / `disabled`：`click` 事件原本就会一直抛。桌面下只有调用方实际绑定 `@click` 的实例才按入口处理：根 `role="button"` + `tabindex="0"` + `vx-pc-focusable`，只有一个 Tab 停靠点，Enter / Space 走原 `emit('click')` 并忽略 `repeat` / `isComposing`；未绑定 `@click` 的静态图保持展示态（不生成 button / tabindex / 焦点环）。鼠标点击从内部 image 冒泡到根和外层容器的旧行为不变。
- 名称 `alt` → `ariaLabel` → 本地化「图片」（`vx.image.label`）；清空 / null / locale 切换不粘旧值。内部 `<img>` 的 `alt` 只放显式 `alt` / `ariaLabel`，两者都没有时写 `alt=""`（按装饰图处理），不让浏览器拿 URL / 文件名冒充描述。uni-h5 的 `<img>` 要等加载完成才插入，`@load` 后再对账一次。
- 占位 `vx-icon` 在桌面下 `aria-hidden`；交互态的 loading / error 通过根的 `aria-description` 说明（`vx.common.loading`，失败取 `errorText` → 本地化 `vx.common.imageFailed`）；失败态可见文案在交互时也 `aria-hidden`（信息由 aria-description 承载），静态错误仍读可见 `errorText`。不加 `aria-live`。
- 动态 `src`（loading → success / error → 再成功）、`alt` / `ariaLabel` / locale、空 `src`（不抛 error）、坏地址（只抛一次 error）、多实例、keyed 重建和 `@click` 监听切换都重新对账；同一实例只增删 `@click`（不换 key）也会立即撤回 / 恢复 button 语义。实现上 `click` 不再列在 `defineEmits`，改由内部 `onClick` prop 接住模板里的 `@click`，这样 Vue 才会在只改监听时更新子组件；调用方仍只写 `@click`，`click` 事件参数仍为空。
- 焦点环用全局 `.vx-pc-focusable:focus-visible`（2px / -3px / currentColor 内收）；满幅图片会盖住 outline，可点根内还有一层只在 `:focus-visible` 显示的 `.vx-image__focus`（3px 内收、2px 实线、currentColor、`pointer-events:none`）。
- legacy / 600 宽度收回 role / tabindex / aria-label / aria-description / alt / aria-hidden 与焦点环类，宽屏恢复；焦点原本在根内时先按文档顺序交给根外下一站（没有则上一站），不落 body。显式 `ariaLabel` 在 legacy 仍按旧 attrs 写回根节点。没有 clickable / disabled / 插槽 / preview；不改 `load` / `error` / `click` 出口与参数、原生长按 / 缩放、`mode` / object-fit、`width` / `height` / `ratio`、`radius`、`lazyLoad`、`placeholder` 与 `fade`。

## 平台支持

| 平台 | ratio | lazyLoad | fade |
| --- | --- | --- | --- |
| Web | `width` 为 px / rpx 时按脚本换算；百分比和 auto 不生效 | 生效 | `opacity` 过渡 200ms |
| App（Android / iOS / 鸿蒙） | 同上 | 由平台处理，安卓默认懒加载 | 支持过渡时淡入，否则直接落位 |
| 微信小程序 | 同上 | 生效 | `opacity` 过渡 200ms |
