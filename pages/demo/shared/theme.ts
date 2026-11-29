// 普通 .ts 模块不在 uvue 的自动引入范围内，这里显式引入 ref。
import { ref } from 'vue'
import { vxNavTheme } from '@/uni_modules/vaporix-ui/libs/theme'

/**
 * 示例项目的主题状态。
 *
 * 页面根节点用 vx-theme-light / vx-theme-dark 切令牌；
 * 原生导航栏和窗口底色读不到 CSS 变量，由这里同步。
 * 底部标签栏是 vx-tabbar，读 CSS 变量自动跟主题，不用单独同步。
 * 主题存在本地缓存里，重新打开应用仍然是上次的选择。
 */

const VX_DEMO_THEME_KEY = 'vaporix-demo-theme'

export const demoIsDark = ref(uni.getStorageSync(VX_DEMO_THEME_KEY) === 'dark')

/** 原生导航栏和页面窗口底色跟着主题走。 */
export function applyDemoPageTheme() {
	const dark = demoIsDark.value
	const theme = vxNavTheme(dark)
	uni.setNavigationBarColor({
		frontColor: theme.front,
		backgroundColor: theme.navBackground
	})
	// 小程序没有 setPageStyle；Android、iOS 蒸汽模式会忽略 backgroundColorContent，页面底色靠主题 class。
	// #ifndef MP
	const pages = getCurrentPages()
	const page = pages[pages.length - 1]
	if (page != null) {
		page.setPageStyle({
			backgroundColor: theme.windowBackground,
			backgroundColorContent: theme.windowBackground
		})
	}
	// #endif
}

/** 写主题、落缓存、刷新当前页的原生外观。 */
function commitTheme(dark: boolean) {
	demoIsDark.value = dark
	uni.setStorageSync(VX_DEMO_THEME_KEY, dark ? 'dark' : 'light')
	applyDemoPageTheme()
}

/** tab 页切主题：底栏是 vx-tabbar，自己跟令牌走，只刷页面和导航栏。 */
export function setDemoTabTheme(dark: boolean) {
	commitTheme(dark)
}

/** 演示页切主题：没有 tabBar，只换页面和导航栏。 */
export function toggleDemoPageTheme() {
	commitTheme(!demoIsDark.value)
}

/** 演示页 onShow：把当前主题补到原生导航栏和窗口底色。 */
export function syncDemoTheme() {
	applyDemoPageTheme()
}

/** tab 页 onShow：把当前主题补到原生导航栏和窗口底色。 */
export function syncDemoTabTheme() {
	applyDemoPageTheme()
}
