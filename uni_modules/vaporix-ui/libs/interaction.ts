import { computed, ref } from 'vue'

/**
 * PC 交互模式。
 *
 * 这是组件「要不要启用桌面交互」的总开关，不是设备型号判断，也不改变主题或尺寸。
 * legacy 保持所有已发布页面原样；desktop 用来验收；touch 用来模拟纯触摸和回归；
 * auto 按可用宽度与主指针能力判断。后续验收稳定后可把默认值切到 auto。
 */
export type VxInteractionMode = 'legacy' | 'auto' | 'touch' | 'desktop'

/** 当前模式。模块级 ref 和 vxStyle、vxLocale 一样，切换后已挂载的组件实时重算。 */
export const vxInteractionMode = ref<VxInteractionMode>('legacy')

/** 自动模式只对宽屏且主指针为 fine 的 Web 环境成立，不读取 User-Agent。 */
const vxAutoDesktop = ref(false)

// #ifdef WEB
if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
	const query = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)')
	vxAutoDesktop.value = query.matches
	if (typeof query.addEventListener === 'function') {
		query.addEventListener('change', (event: MediaQueryListEvent) => {
			vxAutoDesktop.value = event.matches
		})
	}
}
// #endif

/** 当前是否走桌面交互。仅组件里的 Web 专属逻辑读取它，App 和小程序不受影响。 */
export const vxDesktopInteraction = computed((): boolean => {
	// #ifdef WEB
	const mode = vxInteractionMode.value
	if (mode === 'desktop') return true
	if (mode === 'auto') return vxAutoDesktop.value
	// #endif
	return false
})

/** 切换模式。未知值回退 legacy，避免调试时传错字符串把全站交互打乱。 */
export function vxSetInteractionMode(mode: VxInteractionMode): void {
	if (mode === 'auto' || mode === 'touch' || mode === 'desktop' || mode === 'legacy') {
		vxInteractionMode.value = mode
		return
	}
	vxInteractionMode.value = 'legacy'
}
