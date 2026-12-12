import { VxButtonVariant, VxSemantic, VxSize } from '../../libs/types/common'

/** 一个动作。按钮复用 vx-button 的语义色与视觉层级，文案建议 2–4 个字。 */
export type VxActionBarItem = {
	/** 按钮文案，建议 2–4 个字；三个动作时再短一档，超长会换行。 */
	text: string
	/** 语义色，默认 default。主操作传 primary，危险动作传 danger。 */
	type?: VxSemantic
	/** 视觉层级，默认 solid。次操作常用 plain 或 soft，和主操作拉开层级。 */
	variant?: VxButtonVariant
	/** 禁用后不响应点击，按钮转灰。 */
	disabled?: boolean
	/** 加载中：拦住点击并显示转圈。 */
	loading?: boolean
}

export type VxActionBarProps = {
	/** 动作按钮，建议 1–3 个，等宽铺满右侧；空数组整条不渲染。 */
	items?: Array<VxActionBarItem>
	/** 栏高、按钮档位和文案档位，默认 md；栏高 48 / 56 / 64。 */
	size?: VxSize
	/** 固定在页面底部，默认打开。 */
	fixed?: boolean
	/** 固定时在文档流里补一个等高占位，默认打开。 */
	placeholder?: boolean
	/** 为底部手势条留白，默认打开；只在固定时生效，底色一直铺到屏幕底边。 */
	safeArea?: boolean
	/** 顶部 1px 分割线，默认打开。玻璃态由发丝描边替代，本项不生效。 */
	divider?: boolean
	/** 固定时的浮层层级，默认 1，和标签栏、固定页脚同档。 */
	zIndex?: number
	/** 整条底色，字面值；不传用 surface。玻璃态不接底色。 */
	bgColor?: string
	/** 顶部分割线颜色，字面值；不传用 border。玻璃态不接描边色。 */
	borderColor?: string
	/** 液态玻璃面：传 true 强制玻璃；不传或 false 跟随全局控件风格（libs/global-style 的 isGlassStyle）。
	 * 两态语义：Vue 对无 default 的 Boolean prop 缺席即 false（web / 小程序），App 端缺席是 null，
	 * 缺席检测跨端不一致（0.82 实测坑），不做「显式 false 强制关」。
	 * iOS 用 glass-effect-view 系统材质（iOS 26+ 真液态玻璃，15~25 降级为系统毛玻璃，跟随系统外观），
	 * Android / 鸿蒙 / Web 用 backdrop-filter 磨砂，小程序实底近似。 */
	liquidGlass?: boolean
}
