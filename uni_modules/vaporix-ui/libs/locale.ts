import { ref } from 'vue'
import { VX_MESSAGES_ZH_HANS } from './locales/zh-Hans'
import { VX_MESSAGES_ZH_HANT } from './locales/zh-Hant'
import { VX_MESSAGES_EN } from './locales/en'

/**
 * 组件文案的语言层。
 *
 * 和 libs/global-style.ts 同一套模式：模块级 ref 驱动，组件在 setup 里用 computed 取值，
 * 切语言时所有组件跟着重算，不重建页面、不重新进路由。
 *
 * 只收组件自己的文案：按钮、空态、校验提示。开发者诊断（画布取不到上下文之类）不进语言包，
 * 那些是给接页面的人看的，不进用户界面。
 *
 * 库不落盘：持久化是应用侧的事，参考演示工程的 pages/demo/shared/locale.ts。
 * 应用自己的业务文案也不归这里，用 vue-i18n 或自己的字典；桥接配方见文档站「多语言」。
 *
 * 语言包要在应用挂载前注册（内置三个包在模块加载时就注册好了）。运行中再调 vxSetMessages，
 * 已经在屏上的组件要等下一次重渲染才取到新包，不要在切换语言的动画里改字典。
 */

/** 语言标签，按 BCP 47 写，例如 zh-Hans、zh-Hant、en、fr。 */
export type VxLocaleCode = string

/** 一套语言包。键形如 vx.<区域>.<字段>，值里可以带 {0}、{1} 位置占位。 */
export type VxMessages = Record<string, string>

/** 内置语言，顺序就是演示页切换器的顺序。 */
export const VX_LOCALE_BUILTIN: Array<string> = ['zh-Hans', 'zh-Hant', 'en']

/**
 * 各语言的本地写法，切换器直接用它，不随当前语言变。
 * 这里写的是「用这种语言的人怎么称呼这种语言」，不是翻译，所以不算进语言包。
 */
export const VX_LOCALE_LABEL: Record<string, string> = {
	'zh-Hans': '简体中文',
	'zh-Hant': '繁體中文',
	'en': 'English'
}

/** 兜底语言：当前语言缺键时先走同语族的另一套，最后落英文。 */
const VX_LOCALE_FALLBACK = 'en'

/**
 * 连系统语言都读不到时的默认语言。
 * 用简中而不是英文：0.93 之前组件的默认文案都是中文，读不到语言就变英文等于给老项目换了界面。
 */
const VX_LOCALE_DEFAULT = 'zh-Hans'

/** 一个语言包层。同语言后注册的优先，业务可以只覆盖其中几条。 */
type VxMessageLayer = {
	locale: string
	messages: VxMessages
}

const vxLayers: Array<VxMessageLayer> = []

/** 把系统或应用给的语言串收成 BCP 47 标签；空串按默认语言，认不出的原样返回，由回退链兜底。 */
export function vxNormalizeLocale(raw: string): string {
	if (raw == null || raw.length === 0) return VX_LOCALE_DEFAULT
	const text = raw.split('_').join('-').toLowerCase()
	if (text.startsWith('zh')) {
		// 繁体优先按地区认，其次看后缀：tw / hk / mo 都是繁体习惯区。
		if (text.indexOf('hant') >= 0) return 'zh-Hant'
		if (text.indexOf('-tw') >= 0 || text.indexOf('-hk') >= 0 || text.indexOf('-mo') >= 0) return 'zh-Hant'
		return 'zh-Hans'
	}
	if (text.startsWith('en')) return 'en'
	return text
}

/**
 * 读应用语言，其次系统语言，都拿不到时落默认语言（简中）。
 * App 端没有 uni.setLocale，应用内切换由 vxSetLocale 自己做；这里只决定初始值。
 */
export function vxResolveLocale(): string {
	let raw = ''
	try {
		raw = uni.getAppBaseInfo().appLanguage
	} catch (ignored) {
		raw = ''
	}
	if (raw == null || raw.length === 0) {
		try {
			raw = uni.getDeviceInfo().osLanguage
		} catch (ignored) {
			raw = ''
		}
	}
	return vxNormalizeLocale(raw)
}

/** 当前语言。切语言只改这里，不要在组件里另存一份。 */
export const vxLocale = ref<string>(vxResolveLocale())

/** 当前语言的标签，给缓存键、埋点这类不走 vxT 的地方用。 */
export function vxGetLocale(): string {
	return vxLocale.value
}

/** 切语言。非内置语言也能设，缺键时按回退链取。 */
export function vxSetLocale(locale: string): void {
	vxLocale.value = vxNormalizeLocale(locale)
}

/**
 * 注册或覆盖一套语言包。同语言后注册的优先，业务可以只覆盖其中几条，
 * 也可以整包加一门语言，不用改组件。
 */
export function vxSetMessages(locale: string, messages: VxMessages): void {
	vxLayers.push({ locale: vxNormalizeLocale(locale), messages: messages })
}

/** 回退链：当前语言 → 同语族的另一套 → 英文。繁体可以借简体，简体不借繁体。 */
function vxLocaleChain(locale: string): Array<string> {
	const code = vxNormalizeLocale(locale)
	const chain: Array<string> = [code]
	if (code === 'zh-Hant') chain.push('zh-Hans')
	if (code !== VX_LOCALE_FALLBACK) chain.push(VX_LOCALE_FALLBACK)
	return chain
}

/** 位置占位替换：{0}、{1} 依次换成 params[0]、params[1]。 */
function vxApplyParams(text: string, params: Array<string>): string {
	// 一次扫描完成替换。不能逐个 split/join：参数本身可能带 `{2}` 这样的文本
	// （例如图表里的分类 / 系列名），第二轮会把用户文案里的占位符再替换掉。
	let result = ''
	let cursor = 0
	while (cursor < text.length) {
		const open = text.indexOf('{', cursor)
		if (open < 0) {
			result += text.substring(cursor)
			break
		}
		const close = text.indexOf('}', open + 1)
		if (close < 0) {
			result += text.substring(cursor)
			break
		}
		const raw = text.substring(open + 1, close)
		let digits = raw.length > 0
		for (let at = 0; at < raw.length; at++) {
			const code = raw.charCodeAt(at)
			if (code < 48 || code > 57) {
				digits = false
				break
			}
		}
		const index = digits ? Number(raw) : -1
		if (digits && isFinite(index) && index >= 0 && index < params.length) {
			result += text.substring(cursor, open) + params[index]
			cursor = close + 1
		} else {
			result += text.substring(cursor, close + 1)
			cursor = close + 1
		}
	}
	return result
}

/**
 * 取一句组件文案。params 是位置参数，依次替换 {0}、{1}。
 * 三级回退都拿不到时返回键本身，缺键在界面上看得见，不会静默显示空白。
 */
export function vxT(key: string, params?: Array<string>): string {
	const chain = vxLocaleChain(vxLocale.value)
	for (let step = 0; step < chain.length; step++) {
		const code = chain[step]
		for (let index = vxLayers.length - 1; index >= 0; index--) {
			const layer = vxLayers[index]
			if (layer.locale !== code) continue
			const value = layer.messages[key]
			if (value == null) continue
			return params == null ? value : vxApplyParams(value, params)
		}
	}
	return key
}

// 内置三套包在模块加载时注册；App 端比首页渲染早。
vxSetMessages('zh-Hans', VX_MESSAGES_ZH_HANS)
vxSetMessages('zh-Hant', VX_MESSAGES_ZH_HANT)
vxSetMessages('en', VX_MESSAGES_EN)

/**
 * 空态文案的取值规则：传了就用传的，不传走语言包。
 *
 * 关键字是「空串也算传」——业务传 `''` 表示不要文案（只留图标或占位块），
 * 不能用 `||` 兜底，否则空串会被当成没传、又冒出「暂无数据」。
 *
 * 9 个带空态的组件过去各写一遍，共有三种拼法（`??`、`!= null ? :`、
 * `typeof === 'string' ? :`），行为一样但看不出来是同一个规则，所以收成这一处。
 */
export function vxEmptyText(value?: string | null, fallback?: string): string {
	if (value != null) return value
	return fallback != null ? fallback : ''
}
