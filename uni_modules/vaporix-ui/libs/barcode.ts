/**
 * 条码编码：把一段内容压成一条黑白模块序列，供 vx-barcode 用 view 画。
 *
 * 两种制式：
 * - CODE128：可打印 ASCII（32–126）。纯数字且长度为偶数时用 C 码组（一符两数），
 *   长单号能省一半模块；其余用 B 码组。不做 B/C 中途切换——那是给超长混合串省宽度用的，
 *   这里多出来的模块还画得下。
 * - EAN-13：12 位自动补校验位，13 位先校验再用；只接受数字，空格和连字符会被忽略。
 *
 * 纯函数，不依赖 canvas 和平台 API。和二维码一样由组件用 view 画，
 * 这样 App（canvas 是独立原生层）、Web 和小程序的落点和表现一致。
 */

/** 条码制式。 */
export type VxBarcodeFormat = 'code128' | 'ean13'

/** 失败原因：empty 为空内容，invalid 内容不合制式，tooLong 宽度不够画；空串表示成功。 */
export type VxBarcodeError = '' | 'empty' | 'invalid' | 'tooLong'

/**
 * modules 为 null 时 error 说明原因，组件据此显示空状态或错误提示，
 * 不把失败当成一条空码画出来。成功时 modules 里 1 是条、0 是空，不含左右静区。
 * text 是人眼可读文本：EAN-13 会带上补齐的校验位。
 */
export type VxBarcodeResult = {
	modules: Array<number> | null
	text: string
	error: VxBarcodeError
}

export type VxBarcodeSize = 'sm' | 'md' | 'lg'

/**
 * 三档宽度和条高，和 variables.css 的 --vx-barcode-width-* / --vx-barcode-height-*
 * 手工保持一致：模块要按整数像素排，读不到 CSS 变量，只能在这里算一次。
 */
export const VX_BARCODE_WIDTH: Record<VxBarcodeSize, number> = {
	sm: 160,
	md: 220,
	lg: 280
}

export const VX_BARCODE_HEIGHT: Record<VxBarcodeSize, number> = {
	sm: 48,
	md: 64,
	lg: 80
}

/**
 * 左右静区，按模块数算。GS1 规定 EAN-13 左侧 11、右侧 7 个模块，
 * ISO/IEC 15417 要求 CODE128 两侧各 ≥ 10；默认取 12 同时满足两者并留一格余量。
 */
export const VX_BARCODE_MARGIN_DEFAULT = 12
export const VX_BARCODE_MARGIN_MIN = 4
export const VX_BARCODE_MARGIN_MAX = 32

/** 条高允许的范围，太矮扫不出、太高挤版面。 */
export const VX_BARCODE_HEIGHT_MIN = 24
export const VX_BARCODE_HEIGHT_MAX = 200

/** 人眼可读文本一行的高度，和 --vx-line-sm 同档。 */
export const VX_BARCODE_TEXT_HEIGHT = 18

/**
 * CODE128 的 107 组模块宽度，按「条、空、条、空、条、空」交替排列，
 * 每组 6 个数字（终止符 7 个），和 ISO/IEC 15417 的符号表一致。
 * 值 103/104/105 是三个起始符，106 是终止符。
 */
const VX_CODE128_PATTERNS: Array<string> = [
	'212222', '222122', '222221', '121223', '121322', '131222', '122213', '122312', '132212', '221213',
	'221312', '231212', '112232', '122132', '122231', '113222', '123122', '123221', '223211', '221132',
	'221231', '213212', '223112', '312131', '311222', '321122', '321221', '312212', '322112', '322211',
	'212123', '212321', '232121', '111323', '131123', '131321', '112313', '132113', '132311', '211313',
	'231113', '231311', '112133', '112331', '132131', '113123', '113321', '133121', '313121', '211331',
	'231131', '213113', '213311', '213131', '311123', '311321', '331121', '312113', '312311', '332111',
	'314111', '221411', '431111', '111224', '111422', '121124', '121421', '141122', '141221', '112214',
	'112412', '122114', '122411', '142112', '142211', '241211', '221114', '413111', '241112', '134111',
	'111242', '121142', '121241', '114212', '124112', '124211', '411212', '421112', '421211', '212141',
	'214121', '412121', '111143', '111341', '131141', '114113', '114311', '411113', '411311', '113141',
	'114131', '311141', '411131', '211412', '211214', '211232', '2331112'
]

const VX_CODE128_START_B = 104
const VX_CODE128_START_C = 105
const VX_CODE128_STOP = 106

/** EAN-13 的左边奇校验编码（L 码）。 */
const VX_EAN13_L: Array<string> = [
	'0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'
]

/** EAN-13 的右边编码（R 码）；左边偶校验（G 码）是 R 码的反转，用时算。 */
const VX_EAN13_R: Array<string> = [
	'1110010', '1100110', '1101100', '1000010', '1011100', '1001110', '1010000', '1000100', '1001000', '1110100'
]

/** 首位数字决定左 6 位用 L 还是 G：L 用 L 码，G 用 R 码反转。 */
const VX_EAN13_PARITY: Array<string> = [
	'LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'
]

function vxBarcodeReverse(text: string): string {
	let out = ''
	for (let index = text.length - 1; index >= 0; index--) {
		out += text.charAt(index)
	}
	return out
}

/** 把一组「条、空、条…」的模块宽度追加到序列里，第 0 位是条。 */
function vxBarcodeAppendPattern(modules: Array<number>, pattern: string): void {
	for (let index = 0; index < pattern.length; index++) {
		const width = pattern.charCodeAt(index) - 48
		const isBar = index % 2 === 0
		for (let step = 0; step < width; step++) {
			modules.push(isBar ? 1 : 0)
		}
	}
}

function vxBarcodeAppendBits(modules: Array<number>, bits: string): void {
	for (let index = 0; index < bits.length; index++) {
		modules.push(bits.charCodeAt(index) - 48)
	}
}

/**
 * EAN-13 校验位：从左边第 1 位起，奇数位权重 1、偶数位权重 3，总和补到 10 的整数倍。
 * 传入必须是 12 位数字，否则返回 -1。
 */
export function vxBarcodeEan13CheckDigit(digits: string): number {
	if (digits.length !== 12) return -1
	let sum = 0
	for (let index = 0; index < 12; index++) {
		const code = digits.charCodeAt(index)
		if (code < 48 || code > 57) return -1
		const digit = code - 48
		sum += index % 2 === 0 ? digit : digit * 3
	}
	return (10 - (sum % 10)) % 10
}

function vxBarcodeEan13(value: string): VxBarcodeResult {
	// 印刷号常带空格和连字符（6 900123 456789），这两种字符忽略，其余非数字直接判错，
	// 免得把一串带字母的内容悄悄截成数字，编出一个「看着对」的错码。
	let cleaned = ''
	for (let index = 0; index < value.length; index++) {
		const char = value.charAt(index)
		if (char === ' ' || char === '-') continue
		const code = value.charCodeAt(index)
		if (code < 48 || code > 57) return { modules: null, text: value, error: 'invalid' }
		cleaned += char
	}
	if (cleaned.length === 0) return { modules: null, text: value, error: 'empty' }

	let text = cleaned
	if (cleaned.length === 12) {
		const check = vxBarcodeEan13CheckDigit(cleaned)
		if (check < 0) return { modules: null, text: value, error: 'invalid' }
		text = `${cleaned}${check}`
	} else if (cleaned.length === 13) {
		const check = vxBarcodeEan13CheckDigit(cleaned.slice(0, 12))
		if (check < 0 || check !== cleaned.charCodeAt(12) - 48) {
			return { modules: null, text: cleaned, error: 'invalid' }
		}
	} else {
		return { modules: null, text: cleaned, error: 'invalid' }
	}

	const modules: Array<number> = []
	// 左侧起始符 + 6 位（首位决定 L/G 组合）+ 中间分隔符 + 6 位右码 + 右侧终止符，合计 95 个模块。
	const parity = VX_EAN13_PARITY[text.charCodeAt(0) - 48]
	vxBarcodeAppendBits(modules, '101')
	for (let index = 1; index <= 6; index++) {
		const digit = text.charCodeAt(index) - 48
		if (parity.charAt(index - 1) === 'L') vxBarcodeAppendBits(modules, VX_EAN13_L[digit])
		else vxBarcodeAppendBits(modules, vxBarcodeReverse(VX_EAN13_R[digit]))
	}
	vxBarcodeAppendBits(modules, '01010')
	for (let index = 7; index <= 12; index++) {
		vxBarcodeAppendBits(modules, VX_EAN13_R[text.charCodeAt(index) - 48])
	}
	vxBarcodeAppendBits(modules, '101')

	return { modules: modules, text: text, error: '' }
}

function vxBarcodeCode128(value: string): VxBarcodeResult {
	let digitsOnly = true
	for (let index = 0; index < value.length; index++) {
		const code = value.charCodeAt(index)
		if (code < 48 || code > 57) {
			digitsOnly = false
			break
		}
	}

	// 纯数字且偶数位用 C 码组：一个符号带两位数字，快递单号这种长串能省一半模块。
	const useC = digitsOnly && value.length >= 2 && value.length % 2 === 0
	const symbols: Array<number> = []
	symbols.push(useC ? VX_CODE128_START_C : VX_CODE128_START_B)

	if (useC) {
		for (let index = 0; index < value.length; index += 2) {
			symbols.push((value.charCodeAt(index) - 48) * 10 + (value.charCodeAt(index + 1) - 48))
		}
	} else {
		for (let index = 0; index < value.length; index++) {
			const code = value.charCodeAt(index)
			// B 码组只覆盖可打印 ASCII；中文、控制字符编不出来，交给组件显示错误态。
			if (code < 32 || code > 126) return { modules: null, text: value, error: 'invalid' }
			symbols.push(code - 32)
		}
	}

	// 校验位：起始符权重 1，之后每个数据符乘自己的位序，对 103 取模。
	let sum = symbols[0]
	for (let index = 1; index < symbols.length; index++) {
		sum += symbols[index] * index
	}
	symbols.push(sum % 103)
	symbols.push(VX_CODE128_STOP)

	const modules: Array<number> = []
	for (let index = 0; index < symbols.length; index++) {
		vxBarcodeAppendPattern(modules, VX_CODE128_PATTERNS[symbols[index]])
	}

	return { modules: modules, text: value, error: '' }
}

/**
 * 编码入口。**不去空白**：传什么就编什么，前后空格也是内容——
 * 悄悄裁掉会让扫出来的字符串和业务数据对不上。只有空串算空内容；
 * EAN-13 例外，它按制式忽略输入里的空格和连字符（制式本身不收空格），
 * 清洗后一位不剩时同样算空内容。
 */
export function vxBarcodeEncode(value: string, format: VxBarcodeFormat): VxBarcodeResult {
	const text = value ?? ''
	if (text.length === 0) return { modules: null, text: '', error: 'empty' }
	if (format === 'ean13') return vxBarcodeEan13(text)
	return vxBarcodeCode128(text)
}

/** 一条连续的条：col 是起始模块下标，cols 是宽度（模块数）。 */
export type VxBarcodeRun = {
	col: number
	cols: number
}

/** 把模块序列压成连续的条，供组件一 view 一条地画。 */
export function vxBarcodeRuns(modules: Array<number>): Array<VxBarcodeRun> {
	const list: Array<VxBarcodeRun> = []
	let index = 0
	while (index < modules.length) {
		if (modules[index] !== 1) {
			index += 1
			continue
		}
		let length = 1
		while (index + length < modules.length && modules[index + length] === 1) {
			length += 1
		}
		list.push({ col: index, cols: length })
		index += length
	}
	return list
}
