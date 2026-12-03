import { createI18n } from 'vue-i18n'
import { zhHansMessages } from './messages/zh-Hans'
import { zhHantMessages } from './messages/zh-Hant'
import { enMessages } from './messages/en'

/**
 * 示例工程自己的文案。
 *
 * 分工和业务项目一样：组件自带文案在库的 libs/locale.ts，走 vxSetLocale；
 * 页面自己的文案在这里，走 vue-i18n。两边由 pages/demo/shared/locale.ts 桥接。
 */
export const i18n = createI18n({
	legacy: false,
	locale: 'zh-Hans',
	fallbackLocale: 'zh-Hans',
	messages: {
		'zh-Hans': zhHansMessages,
		'zh-Hant': zhHantMessages,
		'en': enMessages
	}
})
