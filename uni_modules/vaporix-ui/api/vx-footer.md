# vx-footer

页脚承载版权、备案号和辅助链接。默认留在文档流里，`fixed` 时才贴住安全区底部。组件不内置跳转，链接点击只抛 `click`。

## 示例

```vue
<vx-footer copyright="© 2026 Vaporix UI · MIT" />

<vx-footer fixed :links="footerLinks" copyright="© 2026 Vaporix UI · MIT" @click="onFooterLink" />
```

```ts
const footerLinks = [
	{ text: '返回首页', value: 'home' },
	{ text: '帮助', value: 'help' }
]
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| copyright | string | `''` | 版权、备案号等底部说明 |
| links | `Array<VxFooterLink>` | `[]` | 链接导航，相邻项自动加竖分隔线 |
| fixed | boolean | `false` | 固定在页面底部；默认留在文档流 |
| color | string | `''` | 版权文字色，字面值 |
| linkColor | string | `''` | 链接默认文字色，字面值；链接单项的 `color` 优先 |
| borderColor | string | `''` | 分隔线与固定底栏顶部描边的颜色，字面值 |
| bgColor | string | `''` | 页脚底色，字面值；固定模式不传时用 `surface` |

## 事件

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| click | 点击链接时触发 | 该链接对象 `VxFooterLink` |

`links` 的每一项是 `VxFooterLink`：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| text | string | 是 | 链接文案 |
| value | string | 否 | 业务值，随 `click` 原样抛出 |
| color | string | 否 | 单个链接的文字色，优先于 `linkColor` |

## 插槽

| 插槽 | 说明 |
| --- | --- |
| default | 标准行上方的自定义内容，可放品牌、社交入口或补充说明 |

## 说明

- 版权走 `--vx-font-sm`，链接走 `--vx-font-md` 加 `medium`；页脚不属于控件，不借 `--vx-font-control-*`。
- 相邻链接自动加 1px 竖线，首尾不加；一行建议不超过四个，窄屏整项换行。
- 组件不内置路由，`value` 随 `click` 抛出，跳转、登录校验和埋点都放在事件里。
- 固定页脚用 `--uni-safe-area-inset-bottom` 抬到安全区外，`surface` 底加顶部 1px 描边、不加阴影；页面底部要自己留出页脚高度。
- 四个颜色 props 都是字面值，不跟主题；`links[i].color` 只覆盖单个链接。

## PC 交互与读屏

桌面交互（`vxDesktopInteraction`）下只给可点的文字链接补键盘语义，不改原有布局、颜色、分隔线或 `click` 参数。

- `links` 里有非空 `text` 的项各自是独立的 `role="button"` + `tabindex="0"` + `vx-pc-focusable` 的 Tab 停靠点；可访问名称就是它自己的 `text`，不会给每个链接再写一份相同的 `aria-label`。没有 href，所以不做 `role="link"`。
- 空串 / 纯空白 / null 的 `text`（或 null 的 link 项）不挂 role / tabindex，不产生空按钮；重复文案保留为多个独立入口。`value` 只随 `click` 原样抛出。
- Enter / Space 走同一个 `click` 出口（只抛该链接对象）一次，忽略 `repeat` / `isComposing`；不合成第二次 click。原 `@click.stop` 的鼠标出口不变。
- 分隔线在桌面下 `aria-hidden`，copyright 仍是普通文本，不进 Tab。
- 整条 footer 不做 `contentinfo` landmark（同一页可以有多只或嵌套的 vx-footer），也没有默认页脚名和新增 `ariaLabel`。调用方写在 root 上的 `role` / `aria-*` 原值保持不变。
- 链接数量 / `text` / `value` / 颜色 / `fixed` / locale 变化后重新对账。获焦链接被删除或 `text` 变空时，焦点按「同槽位仍可用的入口 → 前一个有效入口 → footer 之后的下一站 → 前一站」接续；用户已经把焦点移走时不抢。`v-for` 仍按 index 作 key。
- `fixed=true` 还是原来的固定定位与安全区：`bottom` 让出 `--uni-safe-area-inset-bottom`，焦点环（全局 2px / -3px currentColor）收在链接内部，Tab 顺序按 DOM 经过固定页脚，滚到末尾时不改底栏可达性。
- 600 宽 / legacy 收回 role / tabindex / `vx-pc-focusable` / 分隔线 `aria-hidden` 等全部新增语义；回到桌面再按当前 props 对账。`copyright` / `links` / 颜色 props 的 null 按空处理。
- 不新增 props / 事件 / 插槽 / locale 文案。
