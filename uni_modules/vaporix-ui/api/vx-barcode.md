# vx-barcode

条码展示件。CODE128 收可打印 ASCII，纯数字偶数位自动用 C 码组（一符两数），长单号更窄；EAN-13 收 12 位自动补校验位、13 位先校验再用。连续的黑条用绝对定位的 `view` 画，不依赖 canvas，也不铺原生层。

条恒为深色、底恒为浅色，**不跟随亮暗主题反转**——反色条码多数扫码器认不出。模块按整数像素排，宽度不够时显示错误态，不会把条糊在一起。

## 示例

```vue
<vx-barcode text="VX-2026-00123" />

<vx-barcode format="ean13" text="590123412345" />

<vx-barcode format="ean13" text="5901234123457" />

<vx-barcode text="VX-0002" size="lg" :height="96" />

<vx-barcode text="VX-2026" width="300px" :height="88" />

<vx-barcode text="VX-2026" color="#0b7c46" bg-color="#f4fbf7" :margin="14" />

<vx-barcode text="VX-2026" :show-text="false" />

<vx-barcode text="中文内容" error-text="这个内容编不出条码" />

<vx-barcode text="VX-2026-00123" aria-label="快递单号" />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| text | string | `''` | 条码内容；CODE128 收可打印 ASCII，EAN-13 收 12 或 13 位数字 |
| format | `code128` \| `ean13` | `code128` | 制式；`ean13` 只收数字，空格和连字符会被忽略 |
| size | `sm` \| `md` \| `lg` | `md` | 宽度档位 160 / 220 / 280，对应 `--vx-barcode-width-*` |
| width | string | `''` | 自定义宽度，需带 px，如 `300px`；其他单位忽略，回落到 size |
| height | number | `0` | 条的像素高度；0 表示按档位取 48 / 64 / 80，传入后收敛到 24–200 |
| color | string | `''` | 条的颜色，字面值；不传用 `--vx-barcode-dark` |
| bgColor | string | `''` | 底板和静区的颜色，字面值；不传用 `--vx-barcode-light` |
| showText | boolean | `true` | 是否在条码下方显示人眼可读文本 |
| margin | number | `12` | 最小左右静区，按模块数算，收敛到 4–32 |
| emptyText | string | `暂无条码内容` | `text` 为空时的提示文案 |
| errorText | string | `内容不合条码规则` | 内容不合制式或宽度放不下时的提示文案，两种原因共用 |
| ariaLabel | string | `''` | PC 读屏的图片名称；不传时按内容 / 空态 / 错误态生成本地化名称。空 / 空白 / null 回退，不粘旧 locale |

无事件、插槽和方法：条码只负责编码和展示，点击、刷新、保存和扫码结果由业务承载。

## 说明

- CODE128 用 B 码组覆盖可打印 ASCII（32–126）；纯数字且长度为偶数时整串切到 C 码组，一个符号带两位数字。不做 B/C 中途切换——那是给超长混合串省宽度用的，这里多出来的模块还画得下。
- 不做 FNC1、GS1-128、EAN-8、UPC-A 和 CODE39 / ITF；`中文` 这类非 ASCII 内容直接显示错误态，不截断成半个码。
- EAN-13 12 位补校验位、13 位校验；校验位不对显示错误态。`590 1234 123457` 里的空格和连字符会被忽略，其余非数字字符直接判错，避免悄悄把字母截掉、编出一个看着对的错码。
- 三档宽度 160 / 220 / 280（`--vx-barcode-width-*`），条高另算（默认 48 / 64 / 80，`--vx-barcode-height-*`），两者不联动。
- 静区默认 12 个模块：GS1 规定 EAN-13 左 11、右 7，CODE128 要求两侧各 ≥ 10，默认值同时满足两者并留一格余量。它是**最小值**：宽度按整数像素分配后剩下的余量会并进左右静区，条在底板里居中，底板始终铺满声明的宽度。
- 模块宽度向下取整到整数像素，余量留在底板两侧；`width` 只认 px，rpx 和百分比回落到档位。算不出一格整数像素时显示错误态，不画半糊的码。
- 条不跟随暗色主题反色：默认深码 `#1a1d26`、浅底 `#ffffff`。`color` / `bgColor` 是不透明字面值，组件不做明暗推导，对比度由业务保证。
- 人眼可读文本显示编码内容：EAN-13 是补齐校验位后的 13 位，CODE128 是原字符串；`showText="false"` 时只留条。
- 条码是展示件，不提供点击、禁用和加载态；长按保存、点击放大由业务实现。
- **不去空白**：传什么编什么，前后空格也是内容——悄悄裁掉会让扫出来的字符串和业务数据对不上。只有空串算空内容；EAN-13 例外，它按制式忽略空格和连字符。

## PC 交互与读屏

只在 `vxDesktopInteraction` 为真的 Web 桌面启用；legacy / 600 宽回退收回新增语义并恢复根节点原有 aria 快照。条码是图形信息，不是控件：不加 tabindex / 焦点环 / 键盘 / 点击 / aria-live。

- 桌面下根节点 `role="img"` + 可读名称。默认名按实际编码后的内容生成：有效码读当前 locale 的「条码：VX-2026-00123 / 條碼：… / Barcode: …」，EAN-13 读补齐校验位后的 13 位，不是原始 12 位输入。`showText` 的可见文字照常显示（`showText=false` 才不渲染），但桌面下条 / 模块 / 底板 / 空态占位和可见文本整层 `aria-hidden`，读屏只读根名称一次，不会把字形 / 隐藏文本 / 循环的条再念一遍；`showText=false` 时名称仍然包含可读内容。
- 名称优先级：`ariaLabel`（trim 后非空）→ 根节点原 `aria-label` → 调用方 `aria-labelledby` → 默认名。`ariaLabel` 默认空串，空 / 空白 / null 立即回到当前 locale 的默认名，不粘旧值；显式名称生效时先摘下优先级更高的调用方 `aria-labelledby`，清空后按当前绑定写回。
- 空态 / 错误态不伪造成功：`text` 为空或 null 读「条码：暂无条码内容」（`emptyText` 覆盖时用业务文案）；内容不合制式、EAN-13 校验位不对、EAN-13 非数字读「条码无效：<errorText 或 locale 原因>」；宽度放不下整数像素读「条码无效：宽度不够，条码放不下」。`emptyText` / `errorText` 传空串只留图标时，可读名称仍回退到当前 locale 的原因，不出现「条码无效：」的空尾巴。
- 动态：`text` / `format` / `showText` / `width` / `height` / `size` / `margin` / `color` / `bgColor` / `emptyText` / `errorText` / `ariaLabel` / locale 变化都重新对账；编码、整数模块宽度、静区、条高、配色、可见文本位置和尺寸算法都不改。600 / legacy 收回 `role` / `aria-*` 与子节点 `aria-hidden`，按旧 attrs 约定把显式 `ariaLabel` 写回根节点，并恢复根节点之前由调用方写入的 aria 快照。
