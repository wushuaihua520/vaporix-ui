# vx-qrcode

二维码展示件。`text` 是内容，内部按 UTF-8 字节编码，自动选版本 1–40 和最优掩码；连续深色模块收成块后用 `view` 绘制，不依赖 canvas，也不铺原生层。支持三档边长、自定义像素边长、四种纠错级别、自定义深浅色和中心图标；内容为空和超出容量各有自己的提示。

## 示例

```vue
<vx-qrcode text="xyz0900100200" />

<vx-qrcode text="xyz0900100200" size="lg" />

<vx-qrcode text="https://www.vaporix-ui.com/components/qrcode" level="Q" />

<vx-qrcode text="xyz0900100200" width="224px" />

<vx-qrcode text="xyz0900100200" color="#0b7c46" bg-color="#f4fbf7" />

<vx-qrcode text="xyz0900100200" level="H" logo="/static/logo.png" :logo-size="0.22" />

<vx-qrcode :text="emptyText" empty-text="二维码内容为空" />

<vx-qrcode :text="tooLongText" level="H" error-text="内容过长，无法生成二维码" />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| text | string | `''` | 二维码内容，按 UTF-8 编码；为空时显示空状态 |
| size | `sm` \| `md` \| `lg` | `md` | 边长 120 / 160 / 200，对应 `--vx-qrcode-size-*` |
| width | string | `''` | 自定义边长，需带 px，如 `224px`；其他单位忽略 |
| level | `L` \| `M` \| `Q` \| `H` | `M` | 纠错级别，大约能补回 7% / 15% / 25% / 30% 的码字 |
| color | string | `''` | 深色模块颜色，字面值；默认 `#1a1d26` |
| bgColor | string | `''` | 底色和空白边距颜色，字面值；默认 `#ffffff` |
| margin | number | `2` | 空白边距，按模块数算，收敛到 0–8 |
| logo | string | `''` | 中心图片地址 |
| logoSize | number | `0.22` | 中心图片占方阵内容宽度的比例，收敛到 0.12–0.3 |
| emptyText | string | `暂无二维码内容` | `text` 为空时的提示文案 |
| errorText | string | `内容超出容量` | 超出 40 版容量时的提示文案 |
| ariaLabel | string | `''` | PC 读屏的整只二维码可读名称；不传时成功读「二维码：内容」，空 / 超容量读 emptyText / errorText 或本地化空态；空 / 空白 / null 回退 |

无事件、插槽和方法：二维码只负责编码和展示，点击、刷新、保存和详情跳转由外面的按钮、列表行或卡片承载。

## 说明

- 只做字节模式（UTF-8），不优化数字和字母数字模式的容量；一个汉字 3 字节，emoji 4 字节。40 版上限：`L` 2953、`M` 2331、`Q` 1663、`H` 1273 字节。
- 版本和掩码自动选；UI 里的二维码建议控制在 10 版以内，长文换短链接。
- 默认深码浅底，不跟随亮暗主题：反色二维码很多扫码器认不出来。`color` / `bgColor` 是不透明字面值。
- 模块边长向下取整到整数像素，多出的收进空白边距；`width` 过小时退成小数像素，只保证能看。
- `margin` 默认 2，独立放在彩色底上时传 4，和标准一致。
- 中心图标建议同时把 `level` 提到 `H`；图标加载失败时隐藏整层，方阵保持完整。
- 内容为空和超出容量各显示自己的提示，都不渲染空白方阵。
- 二维码是展示件，不提供点击、禁用和加载态；点按放大、长按保存由业务实现。
- 从 ThorUI `tui-qrcode` 迁移：不再需要 canvas 和 `weapp-qrcode.js`；`width` / `height` 合并成 `width`，`colorDark` → `color`，`colorLight` → `bgColor`，`correctLevel` → `level`（取值改成字符串 `H`）。

## PC 交互与读屏（Web）

只在 Web 的 `vxDesktopInteraction` 为真时启用。二维码是图形信息，不是装饰，也不变成按钮：桌面下根节点是 `role="img"`，没有 `tabindex` / 焦点环 / 键盘监听 / 点击 / `aria-live`；不把模块网格、字形或空 `alt` 当名称。`ariaLabel` 是新增可选 prop（默认 `''`）。

- **名称优先级**：`ariaLabel`（trim 后非空）→ 根节点原 `aria-label` → 调用方 `aria-labelledby` → 当前 locale 默认名。成功时默认名由 `vx.qrcode.label` 给出（「二维码：<text>」/「二維碼：<text>」/「QR code: <text>」），原文完整进入名称；`text` 为空读 `emptyText`（`null` 回本地化「暂无二维码内容」），超出容量读 `errorText`（`null` 回本地化「内容超出容量」）。`emptyText` / `errorText` 显式传空串（业务刻意不显示文字）时，读屏仍回退到对应本地化空态，绝不挂空 `aria-label`。`ariaLabel` 空 / 空白 / null 逐级回落，不粘旧 locale。
- **只读一次**：桌面下成功方阵 `.vx-qrcode__canvas`（含 logo）与空 / 错误态容器 `.vx-qrcode__empty` 整层 `aria-hidden`，名称只由根节点读一次；不另放 img / 隐藏文本或空 alt 重复。`aria-label` 在 ARIA 算名里低于 `aria-labelledby`：显式 `ariaLabel`（或根节点原 `aria-label`）生效时先摘下调用方的 `aria-labelledby`，清空 / null 后写回当前引用；调用方在桌面期间动态改绑 `aria-labelledby` 会即时跟随，删掉引用后回落默认名。
- **动态**：`text` / `level` 变化重新编码并同步名称，空态 ↔ 成功 ↔ 超容量即时对账；`emptyText` / `errorText` / locale 切换同步可见文案与名称；`color` / `bgColor` / `margin` / `size` / `width` / `logo` / `logoSize` 只改外观，不改名称与编码。logo 加载失败只收起中心图片层，不破坏方阵与名称，换地址后重新尝试。不改纠错算法、模块矩阵、生成算法、尺寸、边距与颜色。
- **600 / legacy**：收回 `role` / `aria-label` / `aria-labelledby` 与方阵、空态的 `aria-hidden`，显式 `ariaLabel` 仍按旧 attrs 约定写回根节点 `aria-label`，调用方根节点原 `aria-label` 保留。没有新增事件 / 插槽 / 方法；新增三语 `vx.qrcode.label`。
