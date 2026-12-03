/**
 * 示例工程自己的文案（中文）。
 *
 * 组件自带文案在库的 libs/locales 里；两边由 pages/demo/shared/locale.ts 桥接。
 * 键名按区域分：tab.* 标签栏，chrome.* 共享框架（页脚、上下页导航），index.* 目录页，cat.* 分类。
 */
export const zhHansMessages: Record<string, string> = {
	'tab.components': '组件',
	'tab.api': '接口',
	'tab.mine': '我的',

	'chrome.footerTitle': '元汽UI · MIT',
	'chrome.footerSub': 'VAPORIX UI · 组件演示 · {version}',
	'chrome.prev': '上一个',
	'chrome.next': '下一个',
	'chrome.first': '已经是第一个',
	'chrome.last': '已经是最后一个',

	'index.pillTokens': '统一令牌',
	'index.pillMit': 'MIT 开源',
	'index.pillDemos': '独立演示',
	'index.slideComponentsTitle': '{n} 组件，开箱即用',
	'index.slideComponentsDesc': '基础、表单、反馈、布局与导航组件，一套设计令牌贯通全部示例。',
	'index.slidePlatformTitle': '一次开发，多端交付',
	'index.slidePlatformDesc': 'uni-app x 原生渲染，Android、iOS、Web 与小程序同构交付。',
	'index.slideThemeTitle': '亮暗主题，一键切换',
	'index.slideThemeDesc': '全部组件接入设计令牌，点导航栏右侧图标即刻体验暗色模式。',

	'cat.base': '基础',
	'cat.form': '表单',
	'cat.feedback': '反馈',
	'cat.layout': '布局',
	'cat.nav': '导航与展示',
	'cat.baseGroup': '基础组件',
	'cat.formGroup': '表单组件',
	'cat.feedbackGroup': '反馈组件',
	'cat.layoutGroup': '布局组件',
	'cat.navGroup': '导航与展示'
}
