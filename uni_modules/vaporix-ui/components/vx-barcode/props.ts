import { VxSize } from '../../libs/types/common'
import { VxBarcodeFormat } from '../../libs/barcode'

export type VxBarcodeProps = {
	/** 条码内容。CODE128 收可打印 ASCII；EAN-13 收 12 位（自动补校验位）或 13 位（校验后使用）。和 vx-qrcode 一样叫 text。 */
	text?: string
	/** 条码制式，默认 code128；ean13 只收数字，空格和连字符会被忽略。 */
	format?: VxBarcodeFormat
	/** 宽度档位，默认 md；width 传了有效像素值时以 width 为准。 */
	size?: VxSize
	/** 自定义宽度，需带 px，如 '240px'；其他单位忽略，回落到 size。 */
	width?: string
	/** 条的像素高度；不传时按档位取 48 / 64 / 80，收敛到 24–200。 */
	height?: number
	/** 条的颜色，字面值；不传用 --vx-barcode-dark，不跟随亮暗主题反转。 */
	color?: string
	/** 底板和静区的颜色，字面值；不传用 --vx-barcode-light。 */
	bgColor?: string
	/** 是否在条码下方显示人眼可读文本，默认显示。 */
	showText?: boolean
	/** 最小左右静区，按模块数算，默认 12，收敛到 4–32；宽度余量会并进静区。 */
	margin?: number
	/** 内容为空时的提示文案。 */
	emptyText?: string
	/** 内容不合制式或宽度放不下时的提示文案。 */
	errorText?: string
	/** PC 读屏名称；不传时按内容 / 错误态生成本地化名称，包含可读的条码值（EAN-13 带校验位）。空 / 空白 / null 回退，不粘旧 locale。 */
	ariaLabel?: string
}
