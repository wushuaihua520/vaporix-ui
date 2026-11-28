import { VxButtonShape, VxButtonVariant, VxSemantic, VxSize } from '../../libs/types/common'

/** 类型已移到 common.ts，这里保留导出，旧代码引用按钮 props 时不断。 */
export type { VxButtonShape, VxButtonVariant } from '../../libs/types/common'

/** 按钮语义类型。保留别名，避免旧代码引用 VxButtonType 时中断。 */
export type VxButtonType = VxSemantic

export type VxButtonProps = {
	type?: VxButtonType
	variant?: VxButtonVariant
	shape?: VxButtonShape
	size?: VxSize
	text?: string
	plain?: boolean
	round?: boolean
	shadow?: boolean
	gradient?: string
	block?: boolean
	width?: string
	height?: string
	disabled?: boolean
	loading?: boolean
	/** 液态玻璃面：传 true 强制玻璃；不传或 false 跟随全局控件风格（libs/global-style）。
	 * 两态语义：Vue 对无 default 的 Boolean prop 缺席即 false（web / 小程序），App 端缺席是
	 * null，缺席检测跨端不一致（0.82 实测坑），不做「显式 false 强制关」。 */
	liquidGlass?: boolean
}
