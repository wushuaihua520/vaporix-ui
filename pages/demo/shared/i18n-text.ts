import type { DemoComponent } from './catalog'
import type { DemoApiModule } from '@/pages/api/shared/modules'

/**
 * 目录文案的取法：组件名/描述/分类都以 key 进词条表（catalog.<key>.name 等），
 * 词条缺失时回退到目录里登记的中文，页面不会因为漏登记而空白。
 */
export type DemoTranslate = (key: string, named?: Record<string, string | number>) => string

export function catalogName(t: DemoTranslate, item: DemoComponent): string {
	const key = 'catalog.' + item.key + '.name'
	const value = t(key)
	return value === key ? item.name : value
}

export function catalogDesc(t: DemoTranslate, item: DemoComponent): string {
	const key = 'catalog.' + item.key + '.desc'
	const value = t(key)
	return value === key ? item.desc : value
}

/** 分类的中文是内部键（分组、图标、色点都按它查表），显示时再翻。 */
const CATEGORY_LABEL: Record<string, string> = {
	'基础': 'cat.base',
	'表单': 'cat.form',
	'反馈': 'cat.feedback',
	'布局': 'cat.layout',
	'导航与展示': 'cat.nav',
	'会员': 'cat.pro'
}

export function catalogCategory(t: DemoTranslate, category: string): string {
	const key = CATEGORY_LABEL[category]
	if (key == null) return category
	const value = t(key)
	return value === key ? category : value
}

export function apiModuleName(t: DemoTranslate, item: DemoApiModule): string {
	const key = 'api.' + item.key + '.name'
	const value = t(key)
	return value === key ? item.name : value
}

export function apiModuleSummary(t: DemoTranslate, item: DemoApiModule): string {
	const key = 'api.' + item.key + '.summary'
	const value = t(key)
	return value === key ? item.summary : value
}

/** 接口分组按顺序编号，分组数组本身没有 key。 */
export function apiGroupTitle(t: DemoTranslate, index: number): string {
	const key = 'api.group' + index
	const value = t(key)
	return value === key ? '' : value
}
