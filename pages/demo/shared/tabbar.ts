import type { VxTabbarItem } from '@/uni_modules/vaporix-ui/components/vx-tabbar/props'

/**
 * 示例项目底部标签栏。
 *
 * 原生 tabBar 已从 pages.json 移除，三个 tab 页各挂一条 vx-tabbar：
 * 它跟随全局控件风格（libs/global-style），液态玻璃档自动收成玻璃胶囊。
 * 页面不再是 tabBar 页，tab 之间用 reLaunch 清栈跳转，等价原生 switchTab 的栈语义。
 */

/** 页面里传自己的 t：模块作用域直接调 i18n.global.t 追不到依赖，切语言不会重算。 */
export type DemoTranslate = (key: string) => string

export function demoTabItems(t: DemoTranslate): VxTabbarItem[] {
	return [
		{ text: t('tab.components'), icon: 'grid-2x2' },
		{ text: t('tab.api'), icon: 'file-text' },
		{ text: t('tab.mine'), icon: 'user' }
	]
}

const DEMO_TAB_PATHS: string[] = ['/pages/index/index', '/pages/api/api', '/pages/mine/mine']

/** 跳到另一个 tab：reLaunch 清栈重建，和原生 switchTab 的栈语义一致（tab 页上不出现返回箭头）。
    点当前项不会走到这里，vx-tabbar 对选中项只抛 click。 */
export function switchDemoTab(index: number): void {
	if (index < 0 || index >= DEMO_TAB_PATHS.length) return
	uni.reLaunch({ url: DEMO_TAB_PATHS[index] })
}
