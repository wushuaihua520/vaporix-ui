/**
 * 弹层公共底座：层级、进出场时长、安全区、滚动锁，以及进出场的时序。
 * 不持有组件状态：三个标志位由组件自己 ref 出来传进 `vxOverlayTransition`，
 * 这里只管排定时器和锁，所以这个模块不引 vue。各端生命周期仍在组件里。
 * 数值与 variables.css、DESIGN.md 手工对齐：组件读不到 CSS 变量，脚本里要排像素。
 */

/**
 * 默认层级：弹层压在页面内容、吸顶条和导航栏上，低于数字键盘。
 *
 * App 端页面里的 scroll-view 是独立原生层，层序在普通页面内容之上；底座原先用 90
 * 时会被压在滚动层下面：看得见交互、看不见面板，触摸仍被遮罩接住（多实例页面
 * 表现为整页点按失活）。这里把整组弹层层级抬到 1000，保持原有相对顺序，
 * 同时仍在常见页面层（< 10）和业务自绘浮层（通常 < 100）之上。
 */
export const VX_OVERLAY_LAYER = 1000

/** 数字键盘的 sheet：压在弹层上，略低于消息提示。 */
export const VX_OVERLAY_KEYBOARD_LAYER = 1005

/** 消息提示：压在弹层和数字键盘上。 */
export const VX_OVERLAY_TIPS_LAYER = 1010

/** 图片预览：压在消息提示上，弹框自然叠在预览层上，预览里能再弹确认。 */
export const VX_OVERLAY_GALLERY_LAYER = 1015

/** 弹框：压在消息提示上，低于加载浮层。 */
export const VX_OVERLAY_MODAL_LAYER = 1020

/** 加载浮层和加载动画浮层：只低于轻提示。 */
export const VX_OVERLAY_LOADER_LAYER = 1050

/** 轻提示：全库最高的一档。 */
export const VX_OVERLAY_TOAST_LAYER = 1100

/** 默认进出场时长，单位毫秒；与 variables.css 的 --vx-duration-normal 手工保持一致。 */
export const VX_OVERLAY_DURATION = 220

/** duration 传 0 时直接切换，不挂过渡类，也不等动画。 */
export const VX_OVERLAY_DURATION_NONE = 0

/**
 * 换场留的一帧，单位毫秒。
 * 挂载和落位分两帧，过渡才有起点；退场等 duration 加上这一帧再卸载，
 * 少等于把最后一帧删掉，面板会从中间状态直接消失。
 */
export const VX_OVERLAY_FRAME = 16

/**
 * 贴边方向 → 需要让开的安全区边。
 * 只有上下贴边由面板内边距让开顶部或底部；左右面板的侧边安全区每档都要让，
 * 居中面板由组件自己留 24。
 */
export function vxOverlaySafeEdge(placement: string): 'top' | 'bottom' | '' {
	if (placement === 'top') return 'top'
	if (placement === 'bottom') return 'bottom'
	return ''
}

/**
 * 圆角档位 → 每侧半径（px 数值）。贴边那条边固定 0，剩下的由调用方决定挂在哪两角。
 * 与 variables.css 的 --vx-radius-sm / md / lg（6 / 8 / 12）手工保持一致。
 */
export function vxOverlayRadius(round: string): number {
	if (round === 'none') return 0
	if (round === 'sm') return 6
	if (round === 'md') return 8
	return 12
}

/**
 * 滚动锁的类名，Web 和小程序共用。
 * 样式写在 variables.css：组件的样式带 [data-v-*] 作用域，够不到页面根节点。
 */
export const VX_SCROLL_LOCK_CLASS = 'vx-scroll-lock'

/**
 * 同页可能叠两个弹层，锁用一个计数记着：第一个打开时写类名，最后一个收起时才移除。
 * Web 的页面根节点是 body；小程序拿不到页面根节点，App 没有等价手段，函数体在编译时整段移除，
 * 换成遮罩上的手势拦截，平台差异见组件 readme。
 */
let pageLockCount = 0

export function vxLockPageScroll() {
	// #ifdef WEB
	pageLockCount += 1
	if (pageLockCount > 1) return
	if (typeof document === 'undefined') return
	document.body.classList.add(VX_SCROLL_LOCK_CLASS)
	// #endif
}

export function vxUnlockPageScroll() {
	// #ifdef WEB
	if (pageLockCount > 0) pageLockCount -= 1
	if (pageLockCount > 0) return
	if (typeof document === 'undefined') return
	document.body.classList.remove(VX_SCROLL_LOCK_CLASS)
	// #endif
}

/**
 * 弹层进出场的时序。9 个弹层过去各自抄一份，注释逐字相同，改一处要改九处
 * （而且其中 5 个抄丢了 inState，关闭就退化成直接 display: none）。
 *
 * 这里只排时序，不持有状态：三个标志位由组件自己 `ref` 出来传进来，
 * 所以库这边不引 vue，组件里的响应式形状也和改前完全一样。
 *
 * 三个标志位的分工（改动前就在用，别合并）：
 *   rendered —— 根节点在不在。首次打开后一直为 true，原生子树不销毁。
 *   hidden   —— 整层是不是 display: none。只换它，不摘节点，否则 App 上反复建原生层会整层不画。
 *   inState  —— 面板在不在终点。进出场只过渡它。
 *
 * 时序：
 *   打开 —— 先挂节点去掉隐藏，等一帧再落位，过渡才有起点；从退场里重开直接回到落位。
 *   关闭 —— 先退回起点，等 duration + 一帧再只加隐藏；退场里重开会取消计时，从当前位置回来。
 */
export type VxOverlayStateRef = { value: boolean }

export type VxOverlayTransitionOptions = {
	rendered: VxOverlayStateRef
	hidden: VxOverlayStateRef
	inState: VxOverlayStateRef
	/** 本次过渡时长（ms）。0 表示直接切换，不挂过渡。 */
	duration: () => number
	/** 是否还该落位：等一帧的途中被关掉时用它挡一下，组件可省略。 */
	stillOpen?: () => boolean
	/** 是否锁页面滚动，省略表示锁。 */
	lock?: () => boolean
	/** 隐藏落定之后再做组件自己的清理（量高的组件用）。 */
	afterLeave?: () => void
}

/** setTimeout 在 App 上返回 number，0 表示没有在计时。 */
export function vxOverlayTransition(options: VxOverlayTransitionOptions) {
	let settleTimer = 0
	let leaveTimer = 0
	let locked = false

	const clearSettle = () => {
		if (settleTimer === 0) return
		clearTimeout(settleTimer)
		settleTimer = 0
	}

	const clearLeave = () => {
		if (leaveTimer === 0) return
		clearTimeout(leaveTimer)
		leaveTimer = 0
	}

	const setLock = (next: boolean) => {
		// lock() 只决定「这个实例要不要上锁」，不能拿来挡解锁：
		// 关的那一下 visible 已经是 false，挡掉解锁会把页面永久锁死。
		if (next && options.lock != null && !options.lock()) return
		if (locked === next) return
		locked = next
		if (next) vxLockPageScroll()
		else vxUnlockPageScroll()
	}

	const enter = () => {
		const duration = options.duration()
		clearSettle()
		clearLeave()
		const justMounted = !options.rendered.value
		const wasHidden = options.hidden.value
		options.rendered.value = true
		options.hidden.value = false
		if (duration === VX_OVERLAY_DURATION_NONE) {
			options.inState.value = true
		} else if (justMounted || wasHidden) {
			settleTimer = setTimeout(() => {
				settleTimer = 0
				// 这一帧里被关掉就不落位了，免得关了还在播入场。
				if (options.stillOpen != null && !options.stillOpen()) return
				options.inState.value = true
			}, VX_OVERLAY_FRAME)
		} else {
			// 已经开着还往终点拉：不重新播入场，直接回位。
			options.inState.value = true
		}
		setLock(true)
	}

	const leave = () => {
		const duration = options.duration()
		clearSettle()
		clearLeave()
		if (!options.rendered.value) {
			setLock(false)
			return
		}
		// 还没落位就关：没有起点可演，直接隐藏。
		if (!options.inState.value) {
			options.hidden.value = true
			setLock(false)
			return
		}
		options.inState.value = false
		if (duration === VX_OVERLAY_DURATION_NONE) {
			options.hidden.value = true
			setLock(false)
			if (options.afterLeave != null) options.afterLeave()
			return
		}
		leaveTimer = setTimeout(() => {
			leaveTimer = 0
			options.hidden.value = true
			setLock(false)
			if (options.afterLeave != null) options.afterLeave()
		}, duration + VX_OVERLAY_FRAME)
	}

	/** 卸载时调一次：停表、解锁，别把页面永久锁住。 */
	const dispose = () => {
		clearSettle()
		clearLeave()
		setLock(false)
	}

	return { enter: enter, leave: leave, dispose: dispose }
}

/**
 * Web 键盘浮层层栈。
 *
 * 每个受管的鼠标键盘浮层打开时领一个 token，关闭时归还。Esc 和 Tab 只让栈顶处理，
 * 否则 Modal 里再开 Select 时两层一起响应 Esc，会一次关两层。
 * 层栈只记顺序，不持有组件状态；焦点移动仍由使用它的组件完成。
 */
let vxOverlayTokenSeed = 0
const vxOverlayTokens: Array<number> = []

export function vxRegisterOverlayLayer(): number {
	vxOverlayTokenSeed += 1
	vxOverlayTokens.push(vxOverlayTokenSeed)
	return vxOverlayTokenSeed
}

export function vxUnregisterOverlayLayer(token: number): void {
	const index = vxOverlayTokens.indexOf(token)
	if (index < 0) return
	vxOverlayTokens.splice(index, 1)
}

export function vxIsTopOverlayLayer(token: number): boolean {
	if (vxOverlayTokens.length === 0) return false
	return vxOverlayTokens[vxOverlayTokens.length - 1] === token
}
