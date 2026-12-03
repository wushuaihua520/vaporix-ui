// 普通 .ts 模块不在 uvue 的自动引入范围内，这里显式引入 ref。
import { ref } from 'vue'
import { VX_LOCALE_LABEL, vxLocale, vxNormalizeLocale, vxSetLocale } from '@/uni_modules/vaporix-ui/libs/locale'
import { i18n } from '../../../i18n'

/**
 * 示例应用的语言开关。组件实时跟库 store 走，这里只管持久化：
 * 选择落本地缓存，重启由 App.uvue onLaunch 调 restoreDemoLocale 恢复。
 *
 * 和 style.ts 同一套写法：库不落盘，落盘是应用侧的事。
 */

const VX_DEMO_LOCALE_KEY = 'vaporix-demo-locale'

/** 当前语言，初始化时读库里的值（库自己按系统语言选过一次）。 */
export const demoLocale = ref<string>(vxLocale.value)

/** 内置语言的展示名，按库里的顺序，演示页直接铺成选项。 */
export const demoLocaleLabels: Array<string> = [
	VX_LOCALE_LABEL['zh-Hans'],
	VX_LOCALE_LABEL['zh-Hant'],
	VX_LOCALE_LABEL['en']
]

/** 切语言：写库 store（组件实时跟随）+ 落缓存。 */
export function setDemoLocale(locale: string) {
	// 先归一化：缓存里可能是旧写法（zh / zh_TW / en-US），两边要拿同一个标签。
	const normalized = vxNormalizeLocale(locale)
	demoLocale.value = normalized
	// 两边一起切：库管组件自带文案，vue-i18n 管页面自己的文案。
	vxSetLocale(normalized)
	i18n.global.locale.value = normalized
	uni.setStorageSync(VX_DEMO_LOCALE_KEY, normalized)
}

/** 启动恢复：App.uvue onLaunch 调一次。没存过就保留库读到的系统语言。 */
export function restoreDemoLocale() {
	const stored = uni.getStorageSync(VX_DEMO_LOCALE_KEY)
	const locale = stored != null ? `${stored}` : ''
	if (locale.length > 0) setDemoLocale(locale)
}
