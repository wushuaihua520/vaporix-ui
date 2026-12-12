# vx-action-bar

页面底部的主操作条。左侧放摘要（价格、合计、已选数量），右侧 1–3 个动作等宽排开。默认固定在页面底部，固定时补一个等高占位，正文不会被盖住。动作本身复用 `vx-button`，语义色、视觉层级、禁用和加载都沿用按钮的规则。

## 示例

```vue
<vx-action-bar :items="actions" @click="onAction" />

<vx-action-bar :items="orderActions" @click="onAction">
	<template #prefix>
		<text class="total">合计 ¥199</text>
	</template>
</vx-action-bar>

<vx-action-bar :items="saveActions" size="sm" :fixed="false" />

<vx-action-bar liquid-glass :items="actions" :placeholder="false" />
```

```ts
import { VxActionBarItem } from '@/uni_modules/vaporix-ui/components/vx-action-bar/props'

const actions: VxActionBarItem[] = [
	{ text: '驳回', variant: 'plain' },
	{ text: '通过', type: 'primary' }
]

const orderActions: VxActionBarItem[] = [
	{ text: '加购', variant: 'soft', type: 'primary' },
	{ text: '立即购买', type: 'primary' }
]

const saveActions: VxActionBarItem[] = [{ text: '保存' }]

const onAction = (index: number, item: VxActionBarItem) => {
	// index 是动作在 items 里的下标，item 是原始对象
}
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| items | `VxActionBarItem[]` | `[]` | 动作按钮，建议 1–3 个，等宽铺满右侧；空数组整条不渲染 |
| size | `sm` \| `md` \| `lg` | `md` | 栏高、按钮档位和文案档位，栏高 48 / 56 / 64 |
| fixed | boolean | `true` | 固定在页面底部；关闭后留在文档流里 |
| placeholder | boolean | `true` | 固定时补一个等高占位；占位留在组件所在的位置 |
| safeArea | boolean | `true` | 为底部手势条留白；只在固定时生效，底色一直铺到屏幕底边 |
| divider | boolean | `true` | 顶部 1px 分割线；玻璃态由发丝描边替代，本项不生效 |
| zIndex | number | `1` | 固定时的浮层层级，和标签栏、固定页脚同档 |
| bgColor | string | `''` | 整条底色，字面值；不传用 surface。玻璃态不接底色 |
| borderColor | string | `''` | 顶部分割线颜色，字面值；不传用 border。玻璃态不接描边色 |
| liquidGlass | boolean | `false` | 液态玻璃面：传 `true` 强制玻璃，不传或 `false` 跟随全局控件风格 |

`items` 的每一项是 `VxActionBarItem`：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| text | string | 是 | 按钮文案，建议 2–4 个字；三个动作时再短一档，超长会换行 |
| type | `primary` \| `success` \| `info` \| `warning` \| `danger` \| `default` | 否 | 语义色，默认 `default`；主操作传 `primary` |
| variant | `solid` \| `plain` \| `soft` \| `link` | 否 | 视觉层级，默认 `solid`；次操作用 `plain` 或 `soft` |
| disabled | boolean | 否 | 禁用后不响应点击，按钮转灰 |
| loading | boolean | 否 | 加载中拦住点击并显示转圈 |

## 事件

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| click | 点击可用动作时触发；禁用和加载中的动作不抛 | `index: number`、`item: VxActionBarItem` |

## 插槽

| 插槽 | 说明 |
| --- | --- |
| prefix | 左侧摘要区：价格、合计、已选数量、客服入口。固定在按钮左侧，不参与等宽 |

## 说明

- 动作只接受文案，不放图标；客服、购物车这类图标入口放在 `prefix`，事件和读屏文案由业务自己接。
- 动作等宽：1 个动作铺满右侧，2–3 个平分剩余宽度；前缀区按内容宽度占位，不参与平分。4 个及以上会挤成一行窄按钮，建议换成更多页面。
- 栏高由 `size` 定：`sm` 48、`md` 56、`lg` 64，等于按钮高度上下各留 8。前缀区内容不要高过这一档（两行价格说明正好，三行会顶出栏外）。
- 占位跟着组件走：放在滚动区外、滚动区吃剩余高度时，占位让滚动区让出高度；放进滚动区末尾时，占位留在内容底部。两种放法都不会被栏盖住，不要两处都放。
- 手势条留白只在 `fixed` 时生效；`fixed=false` 时传了 `safeArea` 也不会多出一条空档。底色由组件自己铺到屏幕底边，页面不需要再垫一层。
- 不要和 `vx-tabbar` 叠在同一条底边。同一页既要标签栏又要操作条时，操作条是页面级浮层，层级和避让由业务算，组件不替它挪标签栏。
- 键盘弹起时组件不自动避让：表单页把操作条放进 `vx-page` 的 `bottomInset`，或在输入聚焦时自己收起。
- `zIndex` 默认 1，和固定页脚、标签栏同档；弹层从 1000 起，正常不会互相压。需要操作条盖住弹层时再调大，这通常说明层级设计有问题。
- 玻璃态：`bgColor` / `borderColor` 不生效，底色和描边归 `--vx-glass-*`；iOS 系统材质的明暗跟随系统外观，组件在材质节点上叠了一层主题底色把它压回应用主题。小程序没有模糊引擎，玻璃是给足不透明度的实底近似。
- 前缀区里的图标入口（客服、购物车）自己带点击和读屏文案：组件只渲染插槽，不接管里面的交互。
