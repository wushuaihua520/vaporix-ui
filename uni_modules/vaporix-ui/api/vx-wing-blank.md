# vx-wing-blank

左右留白。给默认插槽加左右内边距；宽度跟随父级，高度由内容撑开。不画外框、不加外部间距，外轮廓交给外层容器。

## 示例

```vue
<vx-wing-blank>
	<view class="block">左右各留 12</view>
</vx-wing-blank>

<vx-wing-blank size="sm">
	<view class="block">左右各留 8</view>
</vx-wing-blank>

<vx-wing-blank gap="64rpx">
	<view class="block">随屏宽留白</view>
</vx-wing-blank>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| size | `sm` \| `md` \| `lg` | `md` | 8 / 12 / 16，对应 `--vx-space-sm/md/lg` |
| gap | string | `''` | 自定义左右内边距，需带单位；传了盖过 `size` |

## 插槽

| 插槽 | 说明 |
| --- | --- |
| default | 内容，宽度在左右留白之内 |

## 说明

- `size` 取间距令牌 8 / 12 / 16，`lg` 和页面左右边距同值。
- `gap` 是左右内边距，不是子项间距，传了盖过 `size`，必须带单位；百分比按父级宽度算，不要用负值。`gap="0"` 是合法的零内边距；负数 / 缺单位 / 非法值按未传处理、回落当前 `size` 档位，`gap` 传 `null` / 非字符串也按未传处理，不抛错。
- 宽度固定 100%、按 `border-box` 计算，高度由内容撑开，纵向不收缩；不铺底色，不加描边、圆角和外部间距。
- 点击由插槽里的按钮、列表行或链接提供；需要底色和圆角时外层包 `view` 或直接用 `vx-card`。
- 页面边距只留一次：页面已有 16 时再套 `lg` 就是 32。
- 从 ThorUI `tui-wing-blank` 迁移：`size` 改 `sm` / `md` / `lg`，`gap` 必须带单位；`background` / `radius` / `click` 交给外层或插槽内容。

## PC 交互与读屏

- **布局组件，无需 semantic**：桌面 / PC 模式也不给根节点加 `role`、`aria-label`、`aria-labelledby`、`aria-describedby`、`aria-live`、`tabindex`、`aria-hidden`，不把整只容器 aria-hidden，也不补 `role=list` / `group` / `region`；没有焦点环、点击或键盘监听。不要依赖根节点名称为内容命名，请让默认插槽里的真实控件带自己的名称。
- 默认插槽里的 `vx-button` / `vx-input` / `vx-link` 保留各自角色、名称与 Tab 顺序；全局焦点环 2px / -3px / currentColor 内收在子控件 border 内，padding 与平台的 overflow 盒不会裁掉它。Tab 只停在子控件上，wing-blank 根不是停靠点，也不吞 Enter / Space / 方向键。
- `size` / `gap` 可以动态改：合法 `gap` 盖过 `size`、`gap="0"` 是合法零内边距；负数 / 缺单位 / 非法 `gap` 与 `gap=null` 按未传处理，回落当前 `size` 档位（不会留下上一轮的行内 padding）。`rpx` 由框架按视口换算，`%` 按包含块宽度算。
- 没有默认插槽时根节点按 `v-if` 不渲染；多个子节点共享同一层 padding，嵌套时内边距相加。
- 放进横向 flex 时给本实例 `flex:1; min-width:0`，放进 grid 时用 `minmax(0,1fr)` 列：长文本能换行、宽度跟着父级收缩。父级布局问题不要改成 wing-blank 的 padding 算法。
- 600 宽 / legacy 与 1440 切换时，wing-blank 的 DOM、属性、内边距与阅读顺序都不变（本来就没有 PC 分支）；没有新增 props / 事件 / 插槽 / locale 文案。
