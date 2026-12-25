# vx-button

按钮。一屏只有一个实心主操作；视觉层级用 `variant`，形状用 `shape`。`plain`、`round` 是旧写法，保留兼容，新代码不要与 `variant` / `shape` 混用。

## 示例

```vue
<vx-button text="页面主操作" type="primary" />
<vx-button text="页面辅助操作" type="danger" variant="plain" />
<vx-button text="查看说明" type="info" variant="soft" />
<vx-button text="胶囊按钮" type="primary" shape="pill" />
<vx-button text="渐变按钮" type="primary" gradient="linear-gradient(to right, #6366f1, #ec4899)" />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| type | `primary` \| `success` \| `info` \| `warning` \| `danger` \| `default` | `default` | 语义类型 |
| variant | `solid` \| `plain` \| `soft` \| `link` | `solid` | 实心、镂空、浅底、纯文字 |
| shape | `rounded` \| `pill` \| `square` | `rounded` | 默认圆角、胶囊、平角 |
| size | `sm` \| `md` \| `lg` | `md` | 尺寸，对应 `--vx-control-height-*` |
| text | string | `''` | 按钮文案，也可用默认插槽 |
| plain | boolean | `false` | 兼容旧写法，等价于 `variant="plain"`；`variant` 不是默认的 `solid` 时以它为准 |
| round | boolean | `false` | 兼容旧写法，等价于 `shape="pill"`；`shape` 不是默认的 `rounded` 时以它为准 |
| shadow | boolean | `false` | 显式强调阴影，只作用于实心与浅底按钮 |
| gradient | string | `''` | 渐变背景，如 `linear-gradient(to right, #6366f1, #ec4899)`；只作用于启用的实心按钮 |
| block | boolean | `false` | 占满整行；优先于 `width` |
| width | string | `''` | 自定义宽度，需带单位，如 `160px`、`100%` |
| height | string | `''` | 自定义高度，需带单位，如 `64px` |
| disabled | boolean | `false` | 禁用 |
| loading | boolean | `false` | 加载中，不触发 click，不渲染默认插槽 |
| liquidGlass | boolean | — | 液态玻璃面：中性实心、浅底和镂空换玻璃面，语义实心底、纯文字和禁用保持原样。传 `true` 强制玻璃；不传或 `false` 跟随全局控件风格（libs/global-style） |

## 事件

| 事件 | 说明 |
| --- | --- |
| click | 可点击时触发，不带参数 |

## 说明

- 一屏一个实心 `primary`。
- `info` 只表示提示。
- `plain` / `soft` 给次要操作，可以多个。
- `link` 只留文字。导航用链接。
- `shadow` 只加在实心和浅底上。镂空、纯文字、禁用没有。
- `gradient` 只作用于启用的实心按钮；镂空、浅底、纯文字和禁用态保持原外观。渐变按钮隐藏可见边框，但保留 `1px` 边框宽度，避免尺寸变化。App 端方向用 `to right` / `to bottom` 等关键字，不用角度；渐变不支持时回落到 `type` 的纯色底。`type` 仍决定文字和非渐变状态的边框颜色，深色渐变通常配 `type="primary"`。
- `liquidGlass` 玻璃化的面只有中性 solid、`soft` 和 `plain`：底色描边让位给玻璃（语义信号留在文字色上），对齐 iOS 26 的玻璃按钮——面玻璃化、内容着色，突出按钮保持填充实色。语义实心底、`link` 和禁用不玻璃化。玻璃态 `gradient` 不上（渐变盖住磨砂），`shadow` 换玻璃分层阴影。各端表现：iOS 用 `glass-effect-view` 系统材质（iOS 26+ 真液态玻璃，跟随系统外观），Android / 鸿蒙 / Web 用 backdrop-filter 磨砂，小程序实底近似。全局控件风格见 `libs/global-style`。
- `width` / `height` 只给特殊布局。常规页面用 `sm | md | lg`。
- PC 交互（首批）：开启 `vxDesktopInteraction` 后，按钮可聚焦，Enter / Space 与点击走同一个 `click` 出口，禁用和加载时移出 Tab 顺序，键盘焦点显示焦点环；关闭该模式时这些属性和监听全部收回。
