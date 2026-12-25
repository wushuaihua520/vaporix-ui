import { getCurrentInstance, nextTick, onMounted, onUnmounted, onUpdated, watch, watchEffect } from 'vue'
import { vxDesktopInteraction } from './interaction'
import {
	vxIsTopOverlayLayer,
	vxRegisterOverlayLayer,
	vxUnregisterOverlayLayer
} from './overlay'

/**
 * 取组件自己的根元素，不依赖会与调用方 attrs.id 冲突的内部 id。
 * 只在 Web DOM 上用；根节点缺席（v-if 注释节点）时返回 null。
 */
export function vxPcRootOf(instance: any): any {
	if (instance == null) return null
	const proxy: any = instance.proxy
	const el: any = proxy != null ? proxy.$el : null
	if (el != null && el.nodeType === 1) return el
	const vnodeEl: any = instance.vnode != null ? instance.vnode.el : null
	if (vnodeEl != null && vnodeEl.nodeType === 1) return vnodeEl
	return null
}

/**
 * 给“分组脚本直接写 DOM 属性”的组件记录调用方原值。关闭 PC 模式时只恢复
 * 这些被本次脚本改过的属性，不能删掉调用方自己写在根节点或子项上的语义。
 */
export function vxPcClaimAttribute(element: any, name: string): void {
	if (element == null || typeof element.getAttribute !== 'function') return
	let saved: any = element.__vxPcSavedAttrs
	if (saved == null) {
		saved = {}
		element.__vxPcSavedAttrs = saved
	}
	if (Object.prototype.hasOwnProperty.call(saved, name)) return
	saved[name] = element.getAttribute(name)
}

export function vxPcRestoreAttribute(element: any, name: string): void {
	if (element == null || typeof element.getAttribute !== 'function') return
	const saved: any = element.__vxPcSavedAttrs
	if (saved == null || !Object.prototype.hasOwnProperty.call(saved, name)) return
	if (saved[name] == null) element.removeAttribute(name)
	else element.setAttribute(name, saved[name])
	delete saved[name]
}

/**
 * 取一段插槽 / 节点在 Web 可访问树里会读到的文字：跳过 aria-hidden、hidden 属性以及
 * CSS display:none / visibility:hidden 的子树，文本节点按 DOM 顺序用空格拼起来。
 * 只用 textContent 会把同名父组件自己 aria-hidden 的装饰图标字形也算成「文案」。
 * 仅 Web DOM；其它平台返回空串。
 */
export function vxPcReadableText(node: any): string {
	let result = ''
	// #ifdef WEB
	if (typeof document === 'undefined' || node == null) return ''
	const read = (current: any): string => {
		if (current == null) return ''
		if (current.nodeType === 3) return current.nodeValue == null ? '' : `${current.nodeValue}`
		if (current.nodeType !== 1) return ''
		if (current.getAttribute != null) {
			if (current.getAttribute('aria-hidden') === 'true') return ''
			if (current.getAttribute('hidden') != null) return ''
		}
		if (typeof getComputedStyle === 'function') {
			const style = getComputedStyle(current)
			if (style != null && (style.display === 'none' || style.visibility === 'hidden')) return ''
		}
		let text = ''
		if (current.childNodes != null) {
			for (let index = 0; index < current.childNodes.length; index++) {
				const part = read(current.childNodes[index])
				if (part.length > 0) text += ' ' + part
			}
		}
		return text
	}
	result = read(node)
	// #endif
	return result
}

/** 收集一个容器内可进入键盘顺序的节点。只在已打开的浮层内部查，不跨出作用域。 */
export function vxPcFocusableNodes(container: any): Array<any> {
	const items: Array<any> = []
	// #ifdef WEB
	if (typeof document === 'undefined') return items
	if (container == null || typeof container.querySelectorAll !== 'function') return items
	const nodes = container.querySelectorAll(
		'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),' +
		'select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"]),' +
		'[contenteditable="true"]'
	)
	for (let index = 0; index < nodes.length; index++) {
		const node: any = nodes[index]
		if (node == null) continue
		if (node.getAttribute != null && node.getAttribute('aria-disabled') === 'true') continue
		// 收起面板的正文用 inert 留在 DOM 里：不能把它算进首尾停靠点，
		// 否则 Chrome 实际跳过它，Tab 的 last 判断错位，聚焦可能逃出浮层。
		if (typeof node.closest === 'function' && node.closest('[inert]') != null) continue
		if (typeof node.getClientRects === 'function' && node.getClientRects().length === 0) continue
		items.push(node)
	}
	// #endif
	return items
}

/** Web 上用面板 id 找容器再收集；保留给先前的 Modal / Drawer 焦点 helper。 */
export function vxPcFocusables(panelId: string): Array<any> {
	// #ifdef WEB
	if (typeof document !== 'undefined') return vxPcFocusableNodes(document.getElementById(panelId))
	// #endif
	return []
}

/** 用 id 找节点并 focus。找不到或平台不支持时静默返回 false。 */
export function vxFocusById(id: string): boolean {
	// #ifdef WEB
	if (typeof document !== 'undefined') {
		const target: any = document.getElementById(id)
		if (target != null && typeof target.focus === 'function') {
			target.focus()
			return document.activeElement === target
		}
	}
	// #endif
	return false
}

/**
 * PC dialog 的背景隔离：把面板以外、还在同一棵页面树里的兄弟节点挂上
 * `inert` + `aria-hidden`，关闭时按调用顺序逐个还原。同页可能叠多层 dialog，
 * 所以每个节点记引用计数，只有最后一个引用归还时才恢复调用方原值。
 * 只认 Web DOM；组件自己决定何时调用（vx-popup 只在 dialog 模式用）。
 */
export function vxPcIsolateBackground(panel: any, keep?: Array<any>): () => void {
	let undo = (): void => {}
	// #ifdef WEB
	if (typeof document === 'undefined' || panel == null) return undo
	const kept: Array<any> = keep != null ? keep : []
	const touched: Array<any> = []
	const lifted: Array<any> = []
	// 已渲染过的弹层根节点可能被上一层的背景隔离一起盖上 inert。若这一只又要
	// 成为更上层 dialog（例如在已打开的 Modal 里再开一只 Modal / Drawer），先把
	// 自身祖先链上由隔离施加的遮蔽摘掉；否则 panel 自己就在 inert 里，焦点进不去。
	// 只摘隔离写上的值：调用方原本就加上的 inert / aria-hidden=true 不能动。
	let covered: any = panel
	while (covered != null && covered !== document.body) {
		const state: any = covered.__vxPcIsolationState
		if (state != null && state.count > 0) {
			let didLift = false
			if (state.inert == null && covered.hasAttribute('inert')) {
				covered.removeAttribute('inert')
				didLift = true
			}
			if (state.ariaHidden !== 'true' && covered.getAttribute('aria-hidden') === 'true') {
				covered.removeAttribute('aria-hidden')
				didLift = true
			}
			if (didLift) lifted.push(covered)
		}
		covered = covered.parentElement
	}
	let node: any = panel
	while (node != null && node !== document.body && node.parentElement != null) {
		const parent: any = node.parentElement
		const children: any = parent.children
		if (children != null) {
			for (let index = 0; index < children.length; index++) {
				const child: any = children[index]
				if (child === node) continue
				// 调用方点名保留的节点不动：vx-popup 的遮罩还要接 maskClosable 的点击。
				if (kept.indexOf(child) >= 0) continue
				const tag: string = child.tagName != null ? `${child.tagName}`.toUpperCase() : ''
				// 脚本和样式节点不参与可访问树，别给它们添属性。
				if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'META'
					|| tag === 'TEMPLATE' || tag === 'NOSCRIPT' || tag === 'TITLE') continue
				let state: any = child.__vxPcIsolationState
				if (state == null) {
					state = {
						count: 0,
						inert: child.getAttribute('inert'),
						ariaHidden: child.getAttribute('aria-hidden')
					}
					child.__vxPcIsolationState = state
				}
				state.count += 1
				child.setAttribute('inert', '')
				child.setAttribute('aria-hidden', 'true')
				touched.push(child)
			}
		}
		node = parent
	}
	let done = false
	undo = (): void => {
		if (done) return
		done = true
		for (let index = 0; index < touched.length; index++) {
			const child: any = touched[index]
			const state: any = child.__vxPcIsolationState
			if (state == null) continue
			state.count -= 1
			if (state.count > 0) continue
			if (state.inert == null) child.removeAttribute('inert')
			else child.setAttribute('inert', state.inert)
			if (state.ariaHidden == null) child.removeAttribute('aria-hidden')
			else child.setAttribute('aria-hidden', state.ariaHidden)
			child.__vxPcIsolationState = null
		}
		// 上一层隔离仍在生效时，把这层临时摘掉的遮蔽重新盖上；如果上一层
		// 已先关闭（state 已被上面清掉），就不能再留下 inert 污染这只面板。
		for (let index = 0; index < lifted.length; index++) {
			const child: any = lifted[index]
			const state: any = child.__vxPcIsolationState
			if (state == null || state.count <= 0) continue
			child.setAttribute('inert', '')
			child.setAttribute('aria-hidden', 'true')
		}
	}
	// #endif
	return undo
}

/**
 * 让 Web 自绘控件在 PC 交互下可聚焦、可键盘触发。
 *
 * 只在桌面模式挂 role / tabindex / aria-disabled 和 keydown，关掉模式或卸载时收回，
 * 所以移动端和小程序留下的 DOM 语义、Tab 顺序与原来完全一致。组件根节点有 id 才接入。
 * 文本输入仍使用原生 input / textarea，不把输入法、剪贴板和选区交给自绘控件。
 */
export type VxPcActivatableOptions = {
	elementId: string
	/** 是否处于当前可触发的业务状态；false 时挂 aria-disabled 并移出 Tab 顺序。 */
	disabled: () => boolean
	/** 没有可执行动作的纯展示节点（例如没有 href 的 vx-link）不挂 role。 */
	available?: () => boolean
	role?: string
	/** 'both' 默认；checkbox / radio 用 'space'，避免把 Enter 当选择键。 */
	activation?: 'both' | 'space' | 'enter'
	/** 提供时写 aria-checked；checkbox 的混合态传 'mixed'。 */
	checked?: () => string
	/** 展开 / 折叠类控件写 aria-expanded；不传不碰 aria-expanded。 */
	expanded?: () => boolean
	/** 有明确关联内容区时写 aria-controls（元素的 id）。 */
	controls?: () => string
	/** 只有图标没有可见文案时写 aria-label；不传不碰 aria-label。 */
	ariaLabel?: () => string
	/**
	 * helper 自己写 aria-label 时，调用方仍可能在桌面期间动态改根上的 aria-label。
	 * 传 true 时每轮比较当前 DOM 值，确认不是 helper 上一轮写的就更新恢复快照，
	 * 600 / 退出按钮态时回到最新的调用方值，而不是第一次的快照（vx-text）。
	 */
	trackAriaLabel?: boolean
	/** 可触发节点不是组件根时（例如折叠面板的标题行）由调用方提供查找函数。 */
	target?: () => any
	/** 分组自己管 roving tabindex 时关闭，避免两边在重渲染后互相覆盖。 */
	manageTabIndex?: boolean
	onActivate: () => void
}

export function vxUsePcActivatable(options: VxPcActivatableOptions): void {
	// #ifdef WEB
	const owner = getCurrentInstance()
	let element: any = null
	let listening = false
	// 只在第一次写属性前记住调用方原值；关掉模式或变得不可用时恢复。
	// 根节点被重建时旧节点已离开文档，丢弃旧快照，等新节点挂上再记它的原值。
	let saved: any = null
	// helper 上一轮写下的 aria-label，用来分辨「DOM 被调用方改了」和「还是自己写的值」。
	let lastAriaLabel: any = null
	let wroteAriaLabel = false

	const rememberOwned = () => {
		if (saved != null || element == null) return
		saved = {
			role: element.getAttribute('role'),
			tabindex: options.manageTabIndex !== false ? element.getAttribute('tabindex') : null,
			ariaDisabled: element.getAttribute('aria-disabled'),
			ariaChecked: options.checked != null ? element.getAttribute('aria-checked') : null,
			ariaExpanded: options.expanded != null ? element.getAttribute('aria-expanded') : null,
			ariaControls: options.controls != null ? element.getAttribute('aria-controls') : null,
			ariaLabel: options.ariaLabel != null ? element.getAttribute('aria-label') : null
		}
	}

	const restoreOwned = () => {
		if (saved == null || element == null) return
		if (saved.role == null) element.removeAttribute('role')
		else element.setAttribute('role', saved.role)
		if (options.manageTabIndex !== false) {
			if (saved.tabindex == null) element.removeAttribute('tabindex')
			else element.setAttribute('tabindex', saved.tabindex)
		}
		if (saved.ariaDisabled == null) element.removeAttribute('aria-disabled')
		else element.setAttribute('aria-disabled', saved.ariaDisabled)
		if (options.checked != null) {
			if (saved.ariaChecked == null) element.removeAttribute('aria-checked')
			else element.setAttribute('aria-checked', saved.ariaChecked)
		}
		if (options.expanded != null) {
			if (saved.ariaExpanded == null) element.removeAttribute('aria-expanded')
			else element.setAttribute('aria-expanded', saved.ariaExpanded)
		}
		if (options.controls != null) {
			if (saved.ariaControls == null) element.removeAttribute('aria-controls')
			else element.setAttribute('aria-controls', saved.ariaControls)
		}
		if (options.ariaLabel != null) {
			if (saved.ariaLabel == null) element.removeAttribute('aria-label')
			else element.setAttribute('aria-label', saved.ariaLabel)
		}
		saved = null
		lastAriaLabel = null
		wroteAriaLabel = false
	}

	const onKeyDown = (event: any) => {
		if (!vxDesktopInteraction.value) return
		const space = event.key === ' ' || event.key === 'Spacebar'
		const enter = event.key === 'Enter'
		if (!space && !enter) return
		if (event.target !== element) return
		if (event.defaultPrevented) return
		if (event.repeat) return
		if (event.isComposing) return
		const activation = options.activation != null ? options.activation : 'both'
		if (space && activation === 'enter') return
		if (enter && activation === 'space') return
		event.preventDefault()
		if (options.available != null && !options.available()) return
		if (options.disabled()) return

		// 键盘激活可能马上把焦点送进输入框；这次按键的 keyup 会落到新焦点上。
		// uni-h5 的 input 在 Enter keyup 时会 blur（原生行为），这里只吞掉与本次激活
		// 同一个键的 keyup，避免刚打开弹层输入框就失焦。鼠标点击和无焦点转移不触发。
		// #ifdef WEB
		if (typeof window !== 'undefined') {
			let timer = 0
			const onKeyUp = (upEvent: any) => {
				if (upEvent.key !== event.key) return
				const target: any = upEvent.target
				const tag = target != null && target.tagName != null ? `${target.tagName}` : ''
				// 只有 keyup 落到文本输入时才需要拦 uni-h5 的 Enter 失焦；
				// 普通按钮不能吃掉业务自己的 window keyup 快捷键。
				if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
					window.removeEventListener('keyup', onKeyUp, true)
					if (timer !== 0) {
						clearTimeout(timer)
						timer = 0
					}
					return
				}
				upEvent.preventDefault()
				upEvent.stopImmediatePropagation()
				window.removeEventListener('keyup', onKeyUp, true)
				if (timer !== 0) {
					clearTimeout(timer)
					timer = 0
				}
			}
			window.addEventListener('keyup', onKeyUp, true)
			timer = setTimeout(() => {
				window.removeEventListener('keyup', onKeyUp, true)
				timer = 0
			}, 1000)
		}
		// #endif
		options.onActivate()
	}

	const detach = () => {
		if (element != null && listening) {
			element.removeEventListener('keydown', onKeyDown)
		}
		listening = false
	}

	const sync = () => {
		// 必须先读模式：按钮在 setup 后、挂载前还没有 DOM，早退时若不读，
		// watchEffect 就不会订阅模式，之后切换 desktop 它也收不到。
		const desktop = vxDesktopInteraction.value
		const disabled = options.disabled()
		const available = options.available == null || options.available()
		const checked = options.checked != null ? options.checked() : ''
		const expanded = options.expanded != null ? (options.expanded() ? 'true' : 'false') : ''
		const ariaLabel = options.ariaLabel != null ? options.ariaLabel() : ''
		const manageTabIndex = options.manageTabIndex !== false
		if (typeof document === 'undefined') return
		const next: any = options.target != null
			? options.target()
			: (vxPcRootOf(owner) != null ? vxPcRootOf(owner) : document.getElementById(options.elementId))
		if (next !== element) {
			detach()
			element = next
			saved = null
			lastAriaLabel = null
			wroteAriaLabel = false
		}
		if (element == null) return

		// 调用方在桌面期间动态改 / 清掉根 aria-label：确认当前值不是 helper 上一轮写的，
		// 先把它记进恢复快照，再覆盖成组件自己的名称。这样 600 / 退出按钮态恢复的是最新值。
		if (options.trackAriaLabel === true && wroteAriaLabel && saved != null) {
			const currentLabel = element.getAttribute('aria-label')
			if (currentLabel !== lastAriaLabel) saved.ariaLabel = currentLabel
		}

		if (!desktop) {
			restoreOwned()
			detach()
			return
		}

		if (!listening) {
			element.addEventListener('keydown', onKeyDown)
			listening = true
		}

		if (!available) {
			restoreOwned()
			return
		}

		rememberOwned()
		element.setAttribute('role', options.role != null ? options.role : 'button')
		if (options.checked != null) element.setAttribute('aria-checked', checked)
		if (options.expanded != null) element.setAttribute('aria-expanded', expanded)
		if (options.ariaLabel != null) {
			if (ariaLabel.length > 0) element.setAttribute('aria-label', ariaLabel)
			else element.removeAttribute('aria-label')
			lastAriaLabel = ariaLabel.length > 0 ? ariaLabel : null
			wroteAriaLabel = true
		}
		if (options.controls != null) {
			const controls = options.controls()
			if (controls.length > 0) element.setAttribute('aria-controls', controls)
			else element.removeAttribute('aria-controls')
		}
		if (disabled) {
			if (manageTabIndex) element.setAttribute('tabindex', '-1')
			element.setAttribute('aria-disabled', 'true')
		} else {
			if (manageTabIndex) element.setAttribute('tabindex', '0')
			element.removeAttribute('aria-disabled')
		}
	}

	onMounted(sync)
	onUpdated(sync)
	watchEffect(sync)
	onUnmounted(() => {
		detach()
		element = null
	})
	// #endif
}

/**
 * Modal / Drawer 在 PC 下的焦点管理。
 *
 * 打开时记住触发元素、登记层栈、把焦点送进面板；Tab 在面板内循环；
 * 只有栈顶响应 Esc；关闭后焦点回到触发元素。App、小程序和 legacy 模式不执行。
 */
export type VxPcDialogFocusOptions = {
	active: () => boolean
	panelId: () => string
	onEscape: () => void
	/** 给 dialog 一个可读名称；标题为空时返回空串，不凭空造名字。 */
	label?: () => string
	/** 打开时把面板以外的页面背景挂 `inert` + `aria-hidden`，关闭后归还；Modal / Drawer 用。 */
	isolateBackground?: boolean
	/** 背景隔离时要保留可点的节点（如仍然响应 maskClosable 的遮罩）。 */
	backgroundKeep?: (panel: any) => Array<any>
}

export function vxUsePcDialogFocus(options: VxPcDialogFocusOptions): void {
	// #ifdef WEB
	let token = 0
	let opener: any = null
	let activeNow = false
	let restoreSeq = 0
	let isolationUndo: (() => void) | null = null
	let ownedPanel: any = null

	const panelOf = (): any => {
		if (typeof document === 'undefined') return null
		return document.getElementById(options.panelId())
	}

	const focusFirst = () => {
		if (!activeNow) return
		const id = options.panelId()
		const items = vxPcFocusables(id)
		if (items.length > 0) {
			items[0].focus()
			return
		}
		const panel = panelOf()
		if (panel != null) {
			if (!panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1')
			panel.focus()
		}
	}

	const applyDialogLabel = (panel: any, rawLabel: string) => {
		const label = rawLabel.trim()
		if (label.length > 0) {
			vxPcClaimAttribute(panel, 'aria-label')
			panel.setAttribute('aria-label', label)
		} else {
			// 名称空时恢复调用方原值（没有原值就不挂空名），不把上一轮标题留在面板上。
			vxPcRestoreAttribute(panel, 'aria-label')
		}
	}

	const onKeyDown = (event: KeyboardEvent) => {
		if (!activeNow || token === 0) return
		if (!vxIsTopOverlayLayer(token)) return
		// 中文输入法用 Esc 取消当前候选词，不应该把整个弹层一起关掉。
		if (event.isComposing) return

		if (event.key === 'Escape' || event.key === 'Esc') {
			if (event.defaultPrevented) return
			event.preventDefault()
			event.stopPropagation()
			options.onEscape()
			return
		}

		if (event.key !== 'Tab') return
		const panel = panelOf()
		if (panel == null) return
		const items = vxPcFocusables(options.panelId())
		if (items.length === 0) {
			event.preventDefault()
			if (!panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1')
			panel.focus()
			return
		}
		const first = items[0]
		const last = items[items.length - 1]
		const active: any = document.activeElement
		const inside = active != null && typeof panel.contains === 'function' && panel.contains(active)
		if (event.shiftKey) {
			if (!inside || active === first || active === panel) {
				event.preventDefault()
				last.focus()
			}
		} else if (!inside || active === last) {
			event.preventDefault()
			first.focus()
		}
	}

	const activate = () => {
		if (activeNow || typeof document === 'undefined') return
		activeNow = true
		restoreSeq += 1
		opener = document.activeElement
		token = vxRegisterOverlayLayer()
		document.addEventListener('keydown', onKeyDown, true)

		nextTick(() => {
			if (!activeNow) return
			const panel = panelOf()
			if (panel == null) return
			ownedPanel = panel
			vxPcClaimAttribute(panel, 'role')
			vxPcClaimAttribute(panel, 'aria-modal')
			vxPcClaimAttribute(panel, 'tabindex')
			panel.setAttribute('role', 'dialog')
			panel.setAttribute('aria-modal', 'true')
			const label = options.label != null ? options.label().trim() : ''
			applyDialogLabel(panel, label)
			if (options.isolateBackground === true && isolationUndo == null) {
				const kept = options.backgroundKeep != null ? options.backgroundKeep(panel) : []
				isolationUndo = vxPcIsolateBackground(panel, kept)
			}
			focusFirst()
		})
	}

	const deactivate = (restore: boolean) => {
		if (!activeNow) return
		activeNow = false
		if (typeof document !== 'undefined') {
			document.removeEventListener('keydown', onKeyDown, true)
		}
		if (token !== 0) {
			vxUnregisterOverlayLayer(token)
			token = 0
		}
		if (isolationUndo != null) {
			isolationUndo()
			isolationUndo = null
		}
		if (ownedPanel != null) {
			vxPcRestoreAttribute(ownedPanel, 'role')
			vxPcRestoreAttribute(ownedPanel, 'aria-modal')
			vxPcRestoreAttribute(ownedPanel, 'aria-label')
			vxPcRestoreAttribute(ownedPanel, 'tabindex')
			ownedPanel = null
		}
		const target = opener
		opener = null
		if (!restore || target == null || typeof document === 'undefined') return
		restoreSeq += 1
		const seq = restoreSeq
		nextTick(() => {
			if (seq !== restoreSeq || activeNow) return
			if (typeof target.focus === 'function' && typeof document.contains === 'function' && document.contains(target)) {
				target.focus()
			}
		})
	}

	watch((): boolean => options.active(), (active: boolean) => {
		if (active) activate()
		else deactivate(true)
	})

	watch((): string => options.active() && options.label != null ? options.label() : '', (label: string) => {
		if (!activeNow) return
		const panel = panelOf()
		if (panel != null) applyDialogLabel(panel, label)
	})

	onMounted(() => {
		if (options.active()) activate()
	})

	onUnmounted(() => {
		deactivate(false)
	})
	// #endif
}

/**
 * 给自绘标题的输入控件补上原生字段的可读名称和状态。
 *
 * 不在模板上叠 aria-*，免得 App 编译产生未知属性；能找到的原生 input / textarea
 * 由它直接写 aria-label / aria-required / aria-invalid。标题为空时不覆盖原有语义。
 */
export type VxPcFieldAriaOptions = {
	elementId: string
	label: () => string
	required: () => boolean
	invalid: () => boolean
}

export function vxUsePcFieldAria(options: VxPcFieldAriaOptions): void {
	// #ifdef WEB
	const owner = getCurrentInstance()
	const sync = () => {
		const desktop = vxDesktopInteraction.value
		const label = options.label()
		const required = options.required()
		const invalid = options.invalid()
		if (typeof document === 'undefined') return
		const root: any = vxPcRootOf(owner) != null ? vxPcRootOf(owner) : document.getElementById(options.elementId)
		if (root == null || typeof root.querySelector !== 'function') return
		const field: any = root.querySelector('input,textarea')
		if (field == null) return

		if (!desktop) {
			field.removeAttribute('aria-label')
			field.removeAttribute('aria-required')
			field.removeAttribute('aria-invalid')
			return
		}

		if (label.trim().length > 0) field.setAttribute('aria-label', label.trim())
		else field.removeAttribute('aria-label')
		if (required) field.setAttribute('aria-required', 'true')
		else field.removeAttribute('aria-required')
		if (invalid) field.setAttribute('aria-invalid', 'true')
		else field.removeAttribute('aria-invalid')
	}

	onMounted(sync)
	onUpdated(sync)
	watchEffect(sync)
	// #endif
}

/**
 * 宽屏 → legacy / 600 时，组件收回 tabindex 常会把焦点丢到 body。
 * 在模式切换的同步 watch 里调用：切换前焦点还在根内才记账；DOM 更新后确认焦点真的丢了，
 * 再按文档顺序交给根外的下一个可聚焦元素（没有就上一个）。业务已移走焦点时不抢。
 * 仅 Web；调用前要保证是 setup 期间。
 */
export function vxUsePcLegacyFocusHandOff(owner: any): void {
	// #ifdef WEB
	watch(vxDesktopInteraction, (desktop: boolean, wasDesktop: boolean) => {
		if (desktop || !wasDesktop || typeof document === 'undefined') return
		const root: any = vxPcRootOf(owner)
		if (root == null) return
		const active: any = document.activeElement
		if (active == null || active === document.body || active === document.documentElement) return
		if (typeof root.contains !== 'function' || !root.contains(active)) return
		const attempt = () => {
			if (vxDesktopInteraction.value) return
			const now: any = document.activeElement
			if (now != null && now !== document.body && now !== document.documentElement) return
			const nodes = vxPcFocusableNodes(document.body)
			let previous: any = null
			for (let index = 0; index < nodes.length; index++) {
				const node: any = nodes[index]
				if (node == null) continue
				if (typeof root.contains === 'function' && root.contains(node)) continue
				const relation = root.compareDocumentPosition(node)
				if ((relation & 4) !== 0) {
					node.focus()
					return
				}
				previous = node
			}
			if (previous != null && typeof previous.focus === 'function') previous.focus()
		}
		nextTick(() => {
			attempt()
			// 不同组件的 v-if / 属性收回可能在这拍之后才落地；再等一个 0ms，
			// 仍只在焦点确实丢到 body 时接，用户已经移走就不抢。
			setTimeout(attempt, 0)
		})
	}, { flush: 'sync' })
	// #endif
}
