import { VxSize } from '../../libs/types/common'

/** 外框形态：描边盒，或浅底无框。 */
export type VxNumberBoxVariant = 'outline' | 'soft'

/** 外轮廓：默认圆角、胶囊、平角。 */
export type VxNumberBoxShape = 'rounded' | 'pill' | 'square'

export type VxNumberBoxProps = {
	min?: number
	max?: number
	step?: number
	size?: VxSize
	variant?: VxNumberBoxVariant
	shape?: VxNumberBoxShape
	disabled?: boolean
	invalid?: boolean
	bgColor?: string
	color?: string
	iconColor?: string
	/**
	 * 减号按钮的无障碍名称（aria-label），不传时用本地化的「减少」。
	 * 同页有多个数字框时带字段名，避免读屏时多个按钮同名。
	 */
	decreaseLabel?: string
	/** 加号按钮的无障碍名称，不传时用本地化的「增加」。 */
	increaseLabel?: string
}
