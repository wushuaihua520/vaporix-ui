import { computed, ref } from 'vue'

/**
 * 全局控件风格。default 是默认实底风格；liquid-glass 让支持玻璃化的组件默认走
 * 液态玻璃面（iOS 系统材质、Android/鸿蒙/Web CSS 磨砂、小程序实底近似）。
 * 组件读 isGlassStyle 拼 glass modifier class 或做模板分支；
 * 组件 prop 两态语义：传 true 强制玻璃，不传或 false 跟随全局。
 * 不做「显式 false 强制关」——Vue 对无 default 的 Boolean prop 缺席即 false（web / 小程序），
 * App 端缺席是 null，缺席检测跨端不一致（坑：0.82 实测）。
 * 状态不落盘：持久化是应用侧的事（参考 demo 的 pages/demo/shared/style.ts）。
 */

export type VxStyleKey = 'default' | 'liquid-glass'

export const vxStyle = ref<VxStyleKey>('default')

export const isGlassStyle = computed((): boolean => vxStyle.value === 'liquid-glass')

export function vxSetStyle(style : VxStyleKey) : void {
	vxStyle.value = style
}

/**
 * 组件玻璃开关的判定：传 `true` 强制玻璃，不传或 `false` 跟随全局控件风格。
 *
 * 11 个组件过去各自写一遍 `props.liquidGlass === true || isGlassStyle.value`，
 * 规则本身（以及「不做三态」的理由）只留在这一个函数里。
 * 组件自己的适用条件（按钮的禁用 / 纯文字、气泡的 surface 变体）仍写在各自那一行。
 *
 * 在组件的 computed 里调用时，读 isGlassStyle.value 仍会被依赖收集，切风格会实时重算。
 */
export function vxGlassActive(liquidGlass?: boolean): boolean {
	return liquidGlass === true || isGlassStyle.value
}
