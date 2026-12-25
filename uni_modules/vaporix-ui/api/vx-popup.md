# vx-popup

弹出层。遮罩铺满页面，面板按 `placement` 从一条边滑出或悬在中间；只圆朝向页面的那一侧，进出场只改位移和透明度。内容由业务给，组件不带标题栏、动作列表和滚动容器。

它首先是**通用浮层容器**，不是天然 dialog：默认不加 `role` / `aria-modal`，不自动搬焦点，也不圈定 Tab。需要对话框语义时显式传 `dialog` 与 `ariaLabel`。普通浮层与 dialog 共用同一份浮层层栈 token。

## 示例

```vue
<vx-popup v-model:show="bottomVisible" closable>
	<view class="popup-panel">筛选</view>
</vx-popup>

<vx-popup v-model:show="settingsVisible" dialog aria-label="成员设置" placement="center" width="460px"
	closable>
	<view class="popup-panel">
		<text>成员设置</text>
		<vx-button text="保存" @click="save" />
	</view>
</vx-popup>

<vx-popup v-model:show="menuVisible" placement="left" width="86%" closable>
	<vx-list-view title="全部菜单">...</vx-list-view>
</vx-popup>

<vx-popup v-model:show="confirmVisible" placement="center" :mask-closable="false">
	<vx-button block type="danger" text="删除" @click="onDelete" />
</vx-popup>
```

`ref` 上暴露 `open()` / `close()` / `cancel()` / `toggle()`；返回键用 `cancel()` 收起并抛 `close`，再返回 `true` 拦住页面返回。

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| show | boolean | `false` | 显示弹出层，支持 `v-model:show`；点可关闭的遮罩或关闭叉回写 `false` |
| placement | `top` \| `bottom` \| `left` \| `right` \| `center` | `bottom` | 弹出方向 |
| width | string | `''` | 左右贴边和居中的宽度，需带单位，如 `320px`、`86%`；不传时左右用 `--vx-popup-width`，居中按内容并收在 `--vx-popup-max-width` 内 |
| height | string | `''` | 上下贴边的高度，需带单位，如 `320px`、`60%`；不传时按内容高度排 |
| maxWidth | string | `''` | 上下贴边时面板最大宽，需带单位，如 `480px`；不传时仍是 100% 宽。左右和居中不读 |
| round | `none` \| `sm` \| `md` \| `lg` | `lg` | 圆角档位；只圆朝向页面的那一侧，贴边那条边保持直角，居中四角全圆 |
| closable | boolean | `false` | 内容上方显示一行关闭叉，点击收起并抛 `close` |
| maskClosable | boolean | `true` | 点击遮罩收起并抛 `close`；关掉后点遮罩只抛 `click-mask`，PC 下栈顶 Esc 仍是出口 |
| maskColor | string | `''` | 自定义遮罩色，字面值 |
| liquidGlass | boolean | — | 液态玻璃 sheet 面：传 `true` 强制玻璃，不传或 `false` 跟随全局控件风格；磨砂分平台（iOS 用系统材质，Android / 鸿蒙 / Web 用 backdrop-filter，小程序半透明实底） |
| safeArea | boolean | `true` | 上下贴边时由面板内边距让开顶部或底部安全区；左右和居中的侧边安全区始终让开 |
| zIndex | number | `1000` | 浮层层级 |
| duration | number | `220` | 进出场时长，单位毫秒；`0` 直接切换，Web 上跟随系统的减少动效 |
| lockScroll | boolean | `true` | 打开时锁住页面滚动；只在 Web 生效，见「平台支持」 |
| dialog | boolean | `false` | 按对话框使用（只影响 PC 桌面交互）：面板补 `role="dialog"` / `aria-modal="true"`，打开时焦点进入、Tab 圈定、背景兄弟节点 `inert` + `aria-hidden`，关闭后焦点归还。不传时仍是普通浮层，不加角色、不抢焦点、不强制 trap |
| ariaLabel | string | `''` | dialog 的可读名称（PC dialog 模式写到面板 `aria-label`）。不传不造默认名；清空会移除名称，不拿脚本写过的 DOM 值兜底。legacy / 移动端仍按原 attrs 透传写到根节点 |

## 事件

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| open | 面板开始入场时触发，`v-model:show` 改 `true` 和调 `open()` 都算；首次渲染就显示时不触发 | 无 |
| close | 用户点可关闭的遮罩、关闭叉，PC 下在浮层为栈顶时按 Esc，或页面调 `cancel()` 时触发；默认先收起 | 无 |
| click-mask | 点遮罩总是触发；`maskClosable=false` 时只触发它，不关闭 | 无 |
| closed | 退场动画走完、整层真的 `display: none` 之后触发一次；要在收起后释放原生子树（例如日期时间卸滚轮）时等它，别等 `close` | 无 |
| update:show | `v-model:show` 同步，收起时回传 `false` | boolean |

## 插槽

| 插槽 | 说明 |
| --- | --- |
| default | 面板内容；组件不内置内边距、标题栏、动作区和滚动容器 |

## 方法

| 方法 | 说明 |
| --- | --- |
| open() | 打开弹出层 |
| close() | 立刻收起，不抛 `close` |
| cancel() | 收起并抛 `close`，给页面 `onBackPress` 用 |
| toggle() | 打开或收起 |

## 说明

- 上下贴边默认占满宽度，高度由内容或 `height` 决定；左右贴边占满高度、宽 280，`width` 必须带单位；居中按内容宽度排、最宽 480。
- 贴屏的一侧不圆角，朝向页面的角取 `round`；面板用 `surface` 底、不加阴影，居中面板另加 1px 描边。
- `liquidGlass` 接全局控件风格（`libs/global-style`，应用调 `vxSetStyle('liquid-glass')` 后默认玻璃化）：传 `true` 强制玻璃（全局关闭时也生效），不传或 `false` 跟随全局风格。玻璃面铺满整张面板（含底部安全区），带发丝描边和分层浮起阴影；遮罩保持实色不玻璃化，`maskColor` 照常生效。磨砂分平台：iOS 用 `glass-effect-view` 出系统液态玻璃（iOS 26+；15~25 降级为系统毛玻璃），材质跟随系统外观；Android / 鸿蒙蒸汽与 Web 用 `backdrop-filter: blur`；小程序没有模糊，玻璃底不透明度给足。
- 面板不预留内容内边距，内容自己留 16；安全区由面板内边距让开。
- 关闭叉单占一行，高沿用列表行、图标 18；`maskClosable=false` 时点遮罩只抛 `click-mask`。
- `close()` 只收起；`cancel()` 收起并抛 `close`，给 `onBackPress` 用。
- 只过渡 `transform` 和 `opacity`，`duration` 默认 220，`0` 直接切换。
- 第一次打开后根节点常驻，关闭只切 `display: none`：真机上反复用 `v-if` 创建 `scroll-view` 会连遮罩和面板一起不画。要完全释放时用 `v-if` 包住整个弹出层。
- 内容超过一屏先给 `height`，再在内容里放 `scroll-view`；组件不内置滚动容器。
- 挂在页面根节点，不要放进 `scroll-view`、卡片或 `fixed` 容器；同一屏只开一个，嵌套时自己传 `zIndex`。
- 层级默认 1000，和抽屉、操作菜单同档；不做动作列表、标题栏和跟手拖动。

## PC 交互（第十八批）

只在 `vxInteractionMode` 为 `desktop`（或 `auto` 命中宽屏精细指针）的 Web 生效；legacy 和移动端 DOM 保持原样。

- **普通浮层（默认 `dialog=false`）**：不写 `role` / `aria-modal` / `aria-label`，不自动聚焦、不拦 Tab；内容里已有的 `vx-button` / 输入框保持自己的键盘语义。`closable` 的关闭叉在 PC 下是 `role="button"`、`tabindex=0`、`vx-pc-focusable`，Enter / Space 走原 `close` 出口（名称仍取本地化「关闭」）。若原本焦点在浮层内（例如关闭叉）或已经丢了，关闭后会把焦点还给打开时的触发元素；焦点在实例外时不会硬抢。
- **Esc / 层栈**：浮层显示时在公共浮层层栈领一个 token，只有最上层响应 Esc；Esc 走 `cancel()`（`show=false` + `close`），忽略 `isComposing` 与 `repeat`。`vx-select` / `vx-modal` / `vx-drawer` / 其他 `vx-popup` 打开时先由栈顶处理。`maskClosable=false` 不会拦住 Esc。
- **`dialog=true`**：面板 `.vx-popup__sheet` 补 `role="dialog"`、`aria-modal="true"`，名称只取 `ariaLabel`（trim 后为空就不写，不造默认名）；背景中与面板同级的祖先兄弟节点挂 `inert` + `aria-hidden`，关闭或模式回退时按引用计数还原。遮罩不参与背景隔离，仍能响应 `maskClosable` 的点击。
- **dialog 焦点**：打开时记录触发元素，焦点送进面板内第一个可聚焦元素（优先正文，其次关闭叉）；没有可聚焦内容时焦点落到面板本身，临时补 `tabindex=-1` 并在关闭后收回。Tab / Shift+Tab 在面板首尾循环；关闭（Esc、关闭叉、可关闭遮罩、外部 `v-model:show`）后，焦点原本在实例内或已丢失时归还打开者。
- **外部写入与动态内容**：`v-model:show` 外部改 `true` / `false` 同样触发进入 / 收起与焦点归还；`ariaLabel` 变化即时对账，清空不引用上一轮 DOM 值；对话框里的可聚焦内容后来加入 / 删除时，Tab 圈定按当前 DOM 重算，获焦节点被删后下一次 Tab 仍被圈回面板。多实例 / 嵌套 popup 共用 token 与背景隔离引用计数，Esc 只关栈顶，Tab 圈定只属于栈顶 dialog。
- **与既有层的关系**：dialog 只用 Tab 圈定负责隔离，不改变 `zIndex`、进出场、`lockScroll` 和遮罩点击时序。要在一个 dialog 上再开 `vx-modal` / `vx-drawer`，把它放进 dialog 的默认插槽（子树不会被背景隔离），或先关掉 dialog；开在页面根节点的兄弟层会被 dialog 的背景隔离一起隐藏。`vx-select` 写在 dialog 内容里时，列表打开后成为新栈顶，Esc 只关列表。
- **legacy 恢复**：切回 600 / touch / legacy 时收回面板的 `role` / `aria-modal` / `aria-label` / `tabindex`、关闭叉的 `tabindex` 与 `vx-pc-focusable`，背景隔离解除；`ariaLabel` 按新增 prop 之前的 attrs 透传行为回到根节点。宽屏恢复时重新挂回并重新圈定。

## 平台支持

| 平台 | 滚动锁 | 进出场 | 说明 |
| --- | --- | --- | --- |
| Web | 打开时给页面根节点加 `.vx-scroll-lock`（`overflow: hidden`），收起后移除 | `transform` 和 `opacity` 过渡 | 系统打开「减少动效」时按 `duration=0` 处理 |
| App | 不锁页面滚动 | 同一段过渡；不支持过渡时直接落位 | 需要整页固定时，页面用 `scroll-view` 包内容，再用 `v-if` 控制页面结构 |
| 微信小程序 | 只拦遮罩上的手势 | 同一段过渡 | 页面根节点拿不到；整页锁定要页面自己用 `page-meta` 或滚动容器处理 |
