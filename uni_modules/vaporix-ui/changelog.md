## 未发布 · PC 适配第三十四批 · Firefox 全量收尾（2026-12-25）
- `vx-bubble-popup`（PC Firefox 行为修复）：content 气泡开着时 Tab 离开，Firefox 会同步滚动页面内层 `uni-scroll-view`，window 捕获的 scroll 收起会抢在 focusout 静默收起之前 `dismiss()` 并多抛一次 `close`。document keydown 捕获只对 Tab 那一拍忽略焦点导航造成的 scroll，focusout 的 Tab 离开仍静默收起，真实滚动仍走原出口；Chrome / WebKit / Firefox 三引擎语义一致。
- 第三十四批 Firefox 全量 79/79、1222 组断言（3 并发）；Chrome / WebKit 随后也各 79/79、1222 组断言。`vx-app-shell` 公开 API 未改；日志在 `vaporix-ui-pro/.qa/pc-full-34/`。

## 未发布 · PC 适配第三十二批 · 跨浏览器 harness 收尾（2026-12-24）
- 21 个 CDP-only smoke 全部移植：`scripts/smoke-ax.mjs` 将 `ariaSnapshotJSON` 展平为旧 AX 节点形状（role alias img→image / text→StaticText、childIds、state flags）；`scripts/smoke-touch.mjs` 在 Chromium 仍用 CDP `Input.dispatchTouchEvent`，WebKit 用 `TouchEvent` + touches 数组；smoke-pc-* 里不再直接 `newCDPSession`（只有 touch helper 的 Chromium 分支）。
- CDP 专有的 `description` / `live` / `atomic` / `modal` / `valuemin..valuenow` 改由同语义 DOM aria-* 或 aria-describedby 断言；white-space 改 28 个空 ariaSnapshotJSON + addInitScript 监听计数（取代 backendNodeId / DOMDebugger）；virtual-list 用整页 snapshot 找 list/listitem；swiper 小拖动 WebKit 用 1px、Chrome 6px（原生 swiper 阈值不同）。
- WebKit 实测修复 4 个异步失焦：`vx-scroll-list` / `vx-virtual-list` 的获焦节点移除 / 去 tabindex 交接加 0/50ms 重试和 MutationObserver（WebKit 移除节点不发 focusout）；`vx-avatar` / `vx-image` 的焦点交下一站加 50ms。均只在 active 为 body 时接。
- 全量：Chrome 78/78、WebKit 78/78，各 1208 组断言；iOS 182 页全量编译成功并进入收尾页。真实 Safari App / Firefox / NVDA / iOS VoiceOver 未做。

## 未发布 · PC 适配第三十一批补充 · WebKit 跨浏览器验收（2026-12-24）
- 全量 smoke 可通过 `VX_BROWSER=webkit` 选择 WebKit（默认 Chrome 不变）；共享 `scripts/smoke-browser.mjs`，WebKit 需 playwright-core 1.67.0-alpha + WebKit 2416，用 `webkitSettings: { TabsToLinks: true }` 避免 macOS WebKit 默认 Tab 只走表单控件（不改系统设置）。
- Chrome 全量 78/78、1208 断言通过；WebKit 57/78 通过，其余 21 个脚本首步使用 Chrome-only `newCDPSession`（Accessibility / DOM / touch）而停止，仍只在 Chrome 通过，不能算 WebKit 通过。
- WebKit 实测修复：`vx-cascader` 失焦同步判断错过异步 blur → 50ms 兜底 + window 全局票号 `__vxPcCascaderRecoverySeq` 防旧实例抢焦；`vx-text` 失焦接续加 50ms 兜底；`vx-input` onConfirm 后 0/50ms 仅在焦点仍为 body 时接回原 input（用 Web 专属 pcOwner + vxPcRootOf；rootId 可能被调用方 id 覆盖）。
- smoke 跨浏览器小修：rich-text / text 的 WebKit clipboard 只申请 clipboard-read；number-box / color-picker 允许 WebKit disabled input 呈现为 readonly + tabindex=-1；pagination 断言 Tab 离开刚禁用 button（不强行 BODY）；text 接受 WebKit 的 line-clamp computed 序列化。
- 真实 VoiceOver 10 定点验收已完成（2026-12-24，用户授权后）：实际 `last phrase` 录得 checkbox / radio / tab 的组名、dialog 名与 Esc 回 opener、NumberBox 的「无效的数据」随 aria-invalid 消失；详见 PC-VOICEOVER-AUDIT.md。VoiceOver Commander perform command 在该系统报 type 4，未做光标遍历；NVDA / iOS VoiceOver 未做。

## 未发布 · PC 适配第三十一批 · 跨组件无障碍收尾（2026-12-24）
- 复核补缺（dialog 叠层）：`vxPcIsolateBackground` 在新的 Modal / Drawer 激活时，会先临时摘下自身祖先链上由上一层隔离施加的 `inert` / `aria-hidden`（不动调用方原生约束），关闭时若旧隔离仍计数则恢复。修复「已渲染 B 再开 A，从 A 内开 B 时 B 仍被 A 隔离挡住」；新增两层 Modal 与 Modal→Drawer 的 15 组 smoke 回归。
- 第三十一批全量回归（本会话，2026-12-24）：78 个 `scripts/smoke-pc-*.mjs` 全部 exit 0、合计 1208 组断言（新 `smoke-pc-a11y-closeout.mjs` 15 组 + 既有 1193）；4 并发无失败；两库 `git diff --check` 通过。Chrome 15/15、WebKit 15/15；Firefox 被 macOS 27 TCC 的 Firefox app-data 目录问题阻塞（Could not find profile folder），未算通过。iOS 全量编译 182 页、进入新页面；不含真机交互回归。
- Modal / Drawer：`vxUsePcDialogFocus` 打开时把面板外的祖先兄弟节点挂 `inert` + `aria-hidden`（遮罩用 backgroundKeep 保留，`maskClosable` 仍可点），关闭 / 卸载按引用计数恢复；`role` / `aria-modal` / `aria-label` / 临时 `tabindex` 改用原值快照，关闭时收回，重开重建；打开期间标题变化时 `aria-label` 同步，空名恢复调用方原值。补充 `isolateBackground` 与 `backgroundKeep` 选项。
- NumberBox：PC 下 `invalid` 给原生 input 写 `aria-invalid="true"`，false 收回，600 / legacy 按快照恢复；不改描边、原生输入和范围 / 步长语义。
- CheckboxGroup、RadioGroup：根 `role=group` / `radiogroup`，新增可选 `ariaLabel`，空 / 清空回退根节点原 aria-label / 调用方 aria-labelledby / 当前 locale「复选框组 / 单选框组」；600 / legacy 收回 role、显式名按旧 attrs 写回。各选项的 Tab / 键盘逻辑不变。
- Tabs：新增可选 `ariaLabel`（回退「选项卡组」）和 `panelId`；非空时每个 tab 的 `aria-controls` 都指向业务面板 id，清空收回；组件仍不内置 panel。新增三个三语 locale 文案（`vx.checkboxGroup.label` / `vx.radioGroup.label` / `vx.tabs.label`）。
- CollapseItem：桌面下展开的正文补 `role=region` 与 `aria-labelledby` 指向同实例 heading；收起仍 inert + aria-hidden，600 / legacy 收回。
- 第 31 批 Pro 验收页 `pages/demo/pc-a11y-closeout/pc-a11y-closeout` 与 `scripts/smoke-pc-a11y-closeout.mjs`（15 组）。Chrome、WebKit 通过；Firefox 因 macOS 27 TCC 的 Firefox app-data 目录问题无法启动（未算通过），VoiceOver / NVDA / iOS 真机交互未验证。

## 未发布 · PC 适配第三十批 · vx-row（2026-12-24）
- 配套免费库 `vx-row` 的 PC 布局复核：纯布局容器，本批无新增 ARIA / props / 事件 / 插槽 / locale。行与 `vx-col` 都不写 role / tabindex / aria-* / 焦点环，不进 Tab、不冒充 list / listitem / group / grid；子内容的 vx-button / vx-link / vx-input / heading 保留自己的语义与 Tab。justify 六值、align 四值、wrap、gutter / lineGutter 动态与 600↔1440 只改视觉，DOM / Tab 顺序不变；span=0 / 断点隐藏走 display:none，不写 aria-hidden、不禁用 tabindex，恢复同一节点。wrap=false 的 12×span8 一行时列宽约 1/12，按钮与输入仍可聚焦 / 输入 / Enter 触发，文本不裁切（既有 flex 压缩不改）。空行修复：v-for 0 项 / 全列 span=0 的空行仍留负 lineGutter 把后文上拽 24px → vx-col 向行报可见性、vx-row 只在可见列数 > 0 时铺负外边距（有可见列时不变）。新增 `pages/demo/pc-row/pc-row.uvue`、pages.json 路由、probe 第 79 节与 `scripts/smoke-pc-row.mjs`（15 组）。
- 第三十批 vx-row 截图：`.qa/pc-flow/86-pc-row-{top,focus,state,dynamic,hidden,empty,nested,nowrap,many,locale-en,600}.png`（1440×1000 与 600×900 回退）。
- 第三十批 vx-row iOS：以 `pages/demo/pc-row/pc-row` 为入口，蒸汽模式纯 CLI 全量编译 181 个页面成功（`当前工程181个页面`，14:29:04.440 / 14:29:28.436 两次「项目 vaporix-ui-pro 编译成功」；pages.json 182 条 path 中 pc-interaction 是 #ifdef WEB，iOS 实际 181 页；上轮 175 → 181，本批 6 个页面并行）。启动段返回「已停止运行...」，只确认全量编译与页数；日志只余既有 video-component-probe 的 display:block 两条 ERROR，无 vx-row / pc-row 新错误。
- 第三十批复核补缺（vx-card）：初始 600 legacy 首次同步时没有桌面快照 → 动态写在根上的调用方 aria-label 在显式 ariaLabel 的 legacy 写回 / 清空时丢失。补 pcLegacySeen / pcWasDesktop / carry（首次 legacy 取当前根值，从桌面进 legacy 用 savedAttrs 快照）；清空显式名时把原值写回；`smoke-pc-card.mjs` 13 → 14 组。

## 未发布 · PC 适配第三十批 · vx-divider（2026-12-24）
- 配套 `vx-divider` 的 PC 分隔语义：桌面下无文字的分割线根节点 `role="separator"` + `aria-orientation="horizontal"` / `"vertical"`，不写 `tabindex`、不进 Tab、无焦点环 / aria-live，不挂 `aria-label`（不空名，也不给所有线同一句默认名）。带文字仍是同一个 separator，名称只取一份：`ariaLabel`（新增可选，trim）→ 根节点原 aria-label → 调用方 aria-labelledby → 可见 `text`；文字节点与两侧线段 `aria-hidden`，读屏只读一次「separator：名称」，不把正文念第二遍。`align` 只决定画几段线，`dashed` / `spacing` / `color` / `height` / `text` / `direction` 动态只改外观与 orientation；竖线 / 空 text / null 即时收回旧名称，`ariaLabel` 清空 / null 逐级回落、不粘旧 locale。显式名称生效时先摘会压过它的 labelledby，清空写回当前引用；调用方自己的 aria-labelledby / 根 aria-label 仍可命名。
- 新增可选 `decorative`（默认 false）：纯视觉装饰，桌面整条 aria-hidden、不挂 separator / 名称，关掉后恢复。600 / legacy 收回 `role` / `aria-orientation` / `aria-label` / `aria-labelledby` / `aria-hidden` 与子节点 aria-hidden，恢复调用方 root 原属性；显式 `ariaLabel` 仍按旧 attrs 约定写回根节点 aria-label。`text` / `color` / `height` / `spacing` / `ariaLabel` 的 null / 非字符串不再 `.trim()` 抛错；不改 1px 线高、横线上下 12 / 竖线左右 16 外边距、13 / 20 文字、颜色与间距令牌。没有新增事件 / 插槽 / locale 文案。
- 新增 `pages/demo/pc-divider/pc-divider.uvue`、pages.json 路由、probe 第 78 节与 `scripts/smoke-pc-divider.mjs`（12 组）；API 增加 `ariaLabel` / `decorative` 与「PC 交互与读屏」一节；PC-ADAPTATION / 能力矩阵（从待办池移入已接入）/ README 同步。
- 第三十批 vx-divider 截图：`.qa/pc-flow/85-pc-divider-{top,main,states,decorative,vertical,dynamic,labelledby,locale-en,600}.png`（1440×1000 与 600×900 回退）。
- 第三十批 vx-divider iOS：以 `pages/demo/pc-divider/pc-divider` 为入口全量编译 181 个页面成功（14:22:04 / 14:22:37 两次「项目 vaporix-ui-pro 编译成功」，`当前工程181个页面`；pages.json 182 条 path 中 pc-interaction 是 #ifdef WEB，iOS 实际 181 页），两次启动段都返回「已停止运行...」，只确认全量编译；77 个 smoke 全部 exit 0、共 1193 组断言；两库 git diff --check 通过。

## 未发布 · PC 适配第三十批 · vx-sticky（2026-12-24）
- 复核结论：`vx-sticky` 是布局容器，**本批验证为主**，没有新增 ARIA / props / 事件 / 插槽 / locale 文案。根、ruler、吸顶条、body、占位、分割线都不写 role / tabindex / aria-label / aria-labelledby / aria-live / aria-hidden；不把吸顶 / 回弹包装成 status / alert，也不播报。条内 vx-button / vx-link 保留自己的名称、角色、Tab 与 2px / -3px / currentColor 焦点环。`scrollTop` 驱动的未吸顶 → 吸顶 → 回退只在状态变化时 change（同状态内继续滚动不重发）；fixed 的 top = 安全区 + offsetTop、left / width 沿用 root、占位 = 实测条高；切换前后焦点仍是同一节点，aria 快照不变。默认 z-index 10 低于导航 20 与 1000 档弹层；吸顶时 header 可点，vx-modal（1020）打开时盖住它，Esc 焦点回到条内 opener 且状态不变。动态 offsetTop / zIndex / shadow / bgColor / liquidGlass、window 与内嵌 scroll-view、多条同页独立计数不重叠、长内容、空 default 插槽（条高 0 不吸顶、不抛 change）、600 legacy 均验证；玻璃态 bgColor 让位、shadow / divider 不画、backdrop blur 生效、pointer-events 仍 auto、无 ARIA 改变。不改吸顶计算 / 布局 / 阴影 / 玻璃 / 动画。null / 非法值保护：offsetTop / zIndex 非有限数字回 0 / 10，scrollTop 非有限数字按 0，bgColor 非字符串按空串（不再 .length 抛错），合法值行为不变。
- 新增 `pages/demo/pc-sticky/pc-sticky.uvue`（Pro）、pages.json 路由、probe 第 82 节与 `scripts/smoke-pc-sticky.mjs`（19 组）；API 补「PC 交互与读屏（第三十批：验证为主）」，PC-ADAPTATION / 能力矩阵（从待办池移入已接入）/ README 同步。
- 第三十批 vx-sticky iOS：以 `pages/demo/pc-sticky/pc-sticky` 为入口纯 CLI 蒸汽模式全量编译 181 个页面成功（`当前工程181个页面`；14:16:04 / 14:16:33、修 CSS 后 14:17:32 / 14:18:03 两次「项目 vaporix-ui-pro 编译成功」；pages.json 182 条 path 中 pc-interaction 是 `#ifdef WEB`，iOS 实际 181 页；上轮 180 → 181）。启动段均「已停止运行...」，未确认 app launched / 进入页面，只确认全量编译与页数。首轮发现页面 `min-height:100%` 与子选择器两处 App CSS 不支持，改掉后复编只余既有 video-component-probe 的 display:block 两条 ERROR。
- 第三十批 vx-sticky 截图：`.qa/pc-flow/84-pc-sticky-{top,stuck,focus,modal,glass,dynamic,long,locale-en,600}.png`（1440×1000 与 600×900 回退）。
- 第三十批复核补缺（vx-footer）：links 与 copyright 都清空、footer 根 `v-if` 卸载时，获焦链接不再因 `vxPcRootOf` 为 null 掉 focus 到 body；更新前记文档 Tab 序下标，root 不存在时按当前 DOM 同位置（末位夹取）接下一站。`smoke-pc-footer.mjs` 11 → 12 组。
- 第三十批复核补缺（vx-text）：调用方在按钮态动态改 / 清根 `aria-label` 后退出按钮态或 600 时，不再回首次快照；`vxUsePcActivatable` 新增 `trackAriaLabel`（仅 vx-text 开），每轮比对 helper 上一轮所写值与当前 DOM，被调用方改过就更新恢复快照。`smoke-pc-text.mjs` 13 → 15 组。
- 第三十批 vx-sticky 全量回归（本会话，2026-12-24）：77 个 `scripts/smoke-pc-*.mjs` 全部 exit 0，合计 1193 组断言（vx-sticky 19；vx-text 15 / vx-card 14 / vx-footer 12 / vx-section 20；并行新增 col 13 / divider 12 / row 15 / white-space 12 / wing-blank 15）。首轮四个脚本受并行编辑的 vite-error-overlay 影响超时，稳定后单跑全过；两库 `git diff --check` 通过。


## 未发布 · PC 适配第三十批 · vx-wing-blank（2026-12-24）
- 复核结论：`vx-wing-blank` 是纯布局容器，**布局组件，无需 semantic**。桌面 / legacy 都不给根节点加 `role` / `aria-label` / `aria-labelledby` / `aria-describedby` / `aria-live` / `tabindex` / `aria-hidden`，不把整只容器 aria-hidden，也不补 `role=list` / `group` / `region`；默认插槽里的 `vx-button` / `vx-input` / `vx-link` 保留各自语义、Tab 顺序与 2px / -3px / currentColor 焦点环，padding / 平台 overflow 盒不裁焦点。
- 不改样式 / 间距 / 外层宽高 / slot 内容：`size` sm / md / lg = 8 / 12 / 16；`gap` 自定义左右内边距（带单位）盖过 `size`，`gap="0"` 合法零内边距，`rpx` 由框架换算，`%` 按包含块宽度算；负数 / 缺单位 / 非法 `gap` 与 `null` 按未传处理、回落当前 `size` 档位，不残留上一轮行内 padding（Web 样式绑定在合法 → 非法时会保留旧行内值，新增 CSS.supports 校验，rpx 单独按非负）。无 slot 不渲染、多子节点不叠 padding、嵌套相加；父级 flex / grid 的 min-width:0 与长文本换行；600 / legacy ↔ 1440 的 DOM / 属性 / padding / 顺序一致；locale 切换不生成任何名称。
- 修复：`gap=null` / 非字符串时 `props.gap.length` 抛 TypeError → 按未传处理。
- 新增 `pages/demo/pc-wing-blank/pc-wing-blank.uvue`、pages.json 路由、probe 第 77 节与 `scripts/smoke-pc-wing-blank.mjs`（15 组）；API 增加「PC 交互与读屏」一节；PC-ADAPTATION / 能力矩阵把 vx-wing-blank 从待办池移入已接入。第三十批复核补缺 vx-section：legacy 里调用方动态改写根 aria-label 会同步为新的 baseline（`smoke-pc-section.mjs` 19 → 20 组）。
- 第三十批 vx-wing-blank 截图：`.qa/pc-flow/83-pc-wing-blank-{top,size-gap,dynamic,focus,flex,narrow,locale-en,600}.png`（1440×1000 与 600×900 回退）。
- 第三十批 vx-wing-blank iOS：以 `pages/demo/pc-wing-blank/pc-wing-blank` 为入口，蒸汽模式纯 CLI `launch app-ios --iosTarget simulator --deviceId 39A48076-E06A-42DF-AE22-801298D74DBF --compile true` 两次全量编译 180 个页面成功（`当前工程180个页面`，14:02:38 与 2 秒后重试的 14:04:04「项目 vaporix-ui-pro 编译成功」；pages.json 181 条 path 中 pc-interaction 是 `#ifdef WEB`，iOS 实际 180 页；上轮 175 → 180，同批 wing-blank / divider / row / col / white-space 共 +5，本会话 wing-blank +1）。两次启动段都返回「已停止运行...」，未确认 app launched / 进入页面；只确认全量编译与页数，不代表 iOS 交互 / 触摸回归。首轮复编发现本页新增的 3 条 CSS ERROR（display:grid / word-break:break-word / align-items:start）与 2 条 App 不支持的复合选择器 → Web-only 规则移入 `/* #ifdef WEB */`、grid 侧列换独立 class；复编只余既有的 pages/probe/video-component-probe.uvue 两条 display:block ERROR 与既有警告，无 vx-wing-blank / pc-wing-blank 新错误。
- 第三十批 vx-wing-blank iOS 最终复编：vx-sticky 加入后全量编译 181 个页面成功（`当前工程181个页面`，14:34:45 与 2 秒后重试的 14:35:09「项目 vaporix-ui-pro 编译成功」；pages.json 182 条 path 中 pc-interaction 是 `#ifdef WEB`，iOS 实际 181 页）；只余既有的 video-component-probe display:block 两条 ERROR。
- 第三十批 vx-wing-blank 全量回归（本会话，2026-12-24）：77 个 `scripts/smoke-pc-*.mjs` 全部通过，合计 1193 组断言；首轮 72 个通过，barcode / bubble-popup / rate / row / scroll-list 因并行编辑期 vite-error-overlay 逐个重跑全过；两库 `git diff --check` 通过。

## 未发布 · PC 适配第三十批 · vx-white-space（2026-12-24）
- 复核结论：`vx-white-space` 是纯布局空占位，**无需 ARIA**。它没有文本、插槽、事件和按下态；根节点不加 `role` / `aria-label` / `aria-labelledby` / `aria-describedby` / `aria-live` / `aria-hidden` / `tabindex`，也不加 `role=separator` / `group` / `listitem`、`presentation` 或焦点环类。Chrome `ariaSnapshot()` 为空，AX 里只有无名称 generic 容器且没有 focusable 属性；Tab 从前一个业务控件直接到后一个，`focus()` 也不落进去；没有点击 / 键盘监听。不要为了“有语义”把这层空占位读成内容。
- `size` 三档仍是 8 / 12 / 16，未知值 / null 回落 md；`height` 带单位（px、rpx、%、`var()`、vh）时盖过 `size`，`height="0px"` 是合法零高度，负数 / 缺单位 / 数字 / 非法字符串回落当前 `size` 档位；超大 9999px 只改高度；`bgColor` 只是字面装饰底色。`height` / `bgColor` 传 null 或非字符串时按未传处理，不再让 `.length` 抛错。Web 端新增 `CSS.supports` 校验（rpx 按框架换算后放行），修掉 uni-h5 行内样式增量更新在“合法 → 非法”（如 24px → -8px、#ede7ff → not-a-color）时残留上一轮行内值的缺口；不改高度映射 / CSS 变量 / 原有布局。
- 动态插入 / 移除 / 高度 / 底色只重算样式，前后节点的阅读顺序、无障碍树与焦点不变；多实例、嵌套纵向 flex、父级 `flex-shrink:0` 不压扁的原行为保持；600 宽 / legacy 与 1440 的 DOM / 属性 / 高度一致（本来没有 PC 语义可收回），locale 变化不生成任何默认名。新增 `pages/demo/pc-white-space/pc-white-space.uvue`、pages.json 路由、probe 第 80 节与 `scripts/smoke-pc-white-space.mjs`（12 组）；API 增加「PC 复核与无障碍」一节；没有新增 props / 事件 / 插槽 / locale 文案。
- 第三十批 vx-white-space 截图：`.qa/pc-flow/80-pc-white-space-{top,focus,heights,dynamic,nested,locale-en,600}.png`（1440×1000 与 600×900 回退）。
- 第三十批 vx-white-space iOS：以 `pages/demo/pc-white-space/pc-white-space` 为入口，蒸汽模式纯 CLI 全量编译成功；sticky 并入前初次 180 页（13:58:56），最终含同批 vx-sticky 后复编 181 个页面成功（`当前工程181个页面`，14:27:25；pages.json 182 条 path 中 pc-interaction 是 `#ifdef WEB`，iOS 实际 181 页）。启动段返回「已停止运行...」，未确认 app launched / 进入页面；最终日志仅既有 `pages/probe/video-component-probe.uvue` 的 display:block 两处 ERROR，无 vx-white-space / pc-white-space 新错误。

## 未发布 · PC 适配第三十批 · vx-col（2026-12-24）
- `vx-col` 的 PC 布局边界复核：纯布局列，本批无新增 ARIA / props / 事件 / locale，只做验证与文档。根节点不写 `role` / `tabindex` / `aria-label` / `aria-labelledby` / `aria-describedby` / `aria-hidden`，不冒充 `list` / `group` / `grid`，不进 Tab、无焦点环、无键盘监听；插槽里的 `vx-button` / `vx-link` / `vx-input` 与调用方自写的 `role` / `aria-*` 保留自己的语义和 Tab 顺序。
- 隐藏由 `vx-col--hidden` 的 `display:none` 负责（`span=0`、负 span、当前档断点为 0）：内容同时离开 Tab 顺序与 Chrome 可访问树，列根不补 `aria-hidden`，内联 width 撤掉；DOM 保留，切回宽屏同一节点恢复。断点 576 / 768 / 992 / 1200 只按窗口宽度、不按父容器；600↔1440 只改 width / class，仍可见列内的焦点与 `role` / `aria` 保留，被隐藏列由浏览器移走焦点、回宽屏不自动抢回。offset / span 收口到 24-span，push / pull 取净值、只写 `left` 视觉位置（不改占位 / DOM / Tab / 读屏顺序，不使用 CSS order）；span=24、空 slot、嵌套 row/col、多实例、容器宽度变化都有覆盖；列与行 `overflow:visible`，子控件 2px / -3px / currentColor 焦点环不被裁。
- 同批复核补缺（vx-text）：获焦文本按钮因 `clickable=false` 或文本变空失去按钮资格时，按文档 Tab 序接下一站（无则上一站）而不是掉到 body；用户已移走焦点不抢回，disabled 保留焦点；并覆盖调用方在按钮态动态改 / 清 `aria-label` 后退出按钮态恢复最新快照。`smoke-pc-text.mjs` 13 → 15 组。
- 新增 `pages/demo/pc-col/pc-col.uvue`、pages.json 路由、probe 第 81 节与 `scripts/smoke-pc-col.mjs`（13 组）；API 增加「PC 布局边界（第三十批复核）」一节；没有新增 props / 事件 / 插槽 / locale 文案。截图：`.qa/pc-flow/79-pc-col-{top,main,focus,limits,order,nested,container,600,hidden-600}.png`（1440×1000 与 600×900 回退）。
- 第三十批 vx-col iOS：以 `pages/demo/pc-col/pc-col` 为入口，蒸汽模式纯 CLI `launch app-ios --iosTarget simulator --deviceId 39A48076-E06A-42DF-AE22-801298D74DBF --compile true` 全量编译 181 个页面成功（`当前工程181个页面`；14:53:44.793 与 2 秒后 14:54:07.961 两次「项目 vaporix-ui-pro 编译成功」；pages.json 182 条 path 中 pc-interaction 是 `#ifdef WEB`，iOS 实际 181 页）。两次启动段均返回「已停止运行...」，未确认 app launched / 进入页面；只确认全量编译与页数。初次编译发现 demo 在 view 上直接写 role / tabindex / aria-label 的 3 条 App 警告 → 改为 onMounted 的 WEB 分支 DOM 补属性，重编后 pc-col 警告 0。
- 第三十批全量回归（本会话，2026-12-24）：77 个 `scripts/smoke-pc-*.mjs` 全部 exit 0，合计 1193 组断言（新增 vx-col 13 / divider 12 / row 15 / sticky 19 / white-space 12 / wing-blank 15；复核后 vx-text 15 / vx-card 14 / vx-section 20 / vx-footer 12；其余同前）；0 pageerror；两库 `git diff --check` 通过。改完 pc-col demo 的 iOS 警告后单独重跑 `smoke-pc-col.mjs` 13 组再通过。

## 未发布 · PC 适配第二十九批 · vx-card（2026-12-24）
- 配套 `vx-card` 的 PC 入口语义：桌面下只有 `clickable=true` 才多一个覆盖整卡的透明 `role="button"` 代理（和 head / body / foot 同级、`pointer-events:none`、不包任何插槽，所以不造 button 套 button；default / prefix / extra / suffix 里的 vx-button / vx-link / vx-input 保留自己的语义、Tab 与 click）。代理是单一 Tab 停靠点（`tabindex=0` + `vx-pc-focusable`，全局 2px / -3px / currentColor 焦点环）；Enter / Space 走原无参数 `click` 出口一次并忽略 `repeat` / `isComposing`，鼠标仍走 root 的 `@click.stop`。
- 名称只取一段：`ariaLabel`（新增可选，trim）→ 根节点原 `aria-label` → 调用方 `aria-labelledby` → `title` → `content`（无默认插槽）→ `footer`（无 `suffix` 插槽）→ 当前 locale「卡片 / 卡片 / Card」；被选中的自有原文节点用代理的 `aria-labelledby` 承载一次（同时 `aria-hidden`，仍参与名称计算），`meta` 与其余文案保持可读，不把四段全部拼进名称。显式名称 / 根原 aria-label 生效时先摘下 `aria-labelledby`，清空 / null 按当前引用写回；调用方动态改绑即时跟随；根 aria-label 快照跨 600 往返保留。
- 内置头像只是装饰：桌面整只头像（含失败回落的首字 / 默认 user 图标与内部 img）`aria-hidden`，内部 img 的 alt 写空；坏图回落 title 首字（按 code point），title 也空时默认 user 图标，`avatar` 变化再给图片一次机会；prefix 插槽不隐藏。动态 clickable / title / meta / content / footer / ariaLabel / avatar / avatarShape / size / locale、keyed 重建 / 多实例 / v-for 倒序与改名后 aria 与名称对账；clickable 关掉、整卡卸载或 keyed 重建时获焦代理按文档顺序接下一站（没有则上一站），插槽控件自己的焦点不抢。没有 disabled / loading。600 / legacy 收回 role / tabindex / aria-* / aria-hidden / 焦点环类，显式 ariaLabel 按旧 attrs 写回根节点；不改 padding / 背景 / 圆角 / 阴影 / header 行布局 / 插槽行为与 click 参数。
- 新增可选 `ariaLabel` 与三语 `vx.card.label`；新增 `pages/demo/pc-card/pc-card.uvue`、pages.json 路由、probe 第 73 节与 `scripts/smoke-pc-card.mjs`（13 组）；API 增加 ariaLabel 与「PC 交互与读屏」一节。
- 第二十九批 vx-card 截图：`.qa/pc-flow/78-pc-card-{top,focus,nested,names,dynamic,locale-en,600}.png`（1440×1000 与 600×900 回退）。
- 第二十九批 vx-card iOS：以 `pages/demo/pc-card/pc-card` 为入口，蒸汽模式纯 CLI 全量编译 175 个页面成功（`当前工程175个页面`，09:25:05 与 2 秒后重试的 09:25:35 两次「项目 vaporix-ui-pro 编译成功」）；两次启动段均「已停止运行...」，未确认 app launched / 进入页面，只确认全量编译与页数。
- 第二十九批全量回归（本会话，2026-12-24）：71 个 `scripts/smoke-pc-*.mjs` 全部 exit 0，合计 1102 组断言（vx-card 13；复核后 watermark 15 / skeleton 16 / loadmore 15 / nomore 9 / barcode 17 / qrcode 14，同批 vx-text 13 / vx-footer 11 / vx-section 19 / vx-landscape 14）；首轮 badge 被 vite-error-overlay 挡住，重跑 14 组全过；两库 `git diff --check` 通过。

## 未发布 · PC 适配第二十九批 · vx-section（2026-12-24）
- 标题 / 说明默认是普通内容，不自动生成 heading；新增可选 `headingLevel` 1–6，只给 `title` prop 的 `.vx-section__title` 写 `role="heading"` + `aria-level`，0 / 越界 / 小数 / 字符串 / null 都收回且不留旧值；默认插槽替换标题时由调用方控制标题语义。description 不进入 heading。
- `clickable=true` 时新增覆盖整条标题栏（含 extra 几何范围与上下留白 / divider）的透明 `role="button"` 代理：与 heading / extra 同级、不包任何插槽、`pointer-events:none`，Enter / Space 走原无参数 `click` 出口并忽略 repeat / isComposing；`clickable=false` 不渲染代理、不进 Tab。原 root `@click` 的 `stopPropagation` 与 `$event` 入口、extra 的 `@click.stop` 和 extra 内按钮 / 链接 / 输入语义保持。
- 新增可选 `ariaLabel`：可点整条的名称按 `ariaLabel` → title + description（默认 / suffix 插槽取可见文案）→ 当前 locale「区块 / 區塊 / Section」；`prefix` / `extra` 不并入名称。无显式名称且无合法 heading 时，自有 title / description 由按钮名承载一次（`aria-hidden`）；合法 `headingLevel` 时 title 保留 heading；显式名称时原文保持可读。marker / divider 是装饰，桌面下 `aria-hidden`；不改布局 / 边距 / 竖线 / 分割线 / 字体。
- 动态 clickable / title / description / ariaLabel / headingLevel / locale、空内容卸载根节点、keyed 重建都重新对账；clickable 撤销 / 根卸载 / keyed 重建时焦点按文档顺序接下一站，恢复不抢；600 / legacy 收回全部新增 role / tabindex / aria-* / 焦点环类，显式 `ariaLabel` 仍按旧 attrs 写回根节点，调用方 root 的 role / aria-* 原样保留。新增 `vx.section.label` 三语文案；没有新增事件 / 插槽 / `disabled`。
- 新增 `pages/demo/pc-section/pc-section.uvue`、pages.json 路由、probe 第 75 节与 `scripts/smoke-pc-section.mjs`（19 组）；API 增加 headingLevel / ariaLabel 与「PC 交互与读屏」一节。同批复核补缺：`vx-loadmore` 在显式 ariaLabel 生效时每轮强制回写名称，DOM 直接改写根 aria-label 不再压过显式名（smoke 15 组）；`vx-skeleton` 对 tabindex=-1 的程序化焦点按文档位置找下一站（smoke 16 组）。
- 第二十九批 vx-section iOS：以 `pages/demo/pc-section/pc-section` 为入口，蒸汽模式纯 CLI `launch app-ios --iosTarget simulator --compile true` 连续两次全量编译 175 个页面成功（`当前工程175个页面`，09:08:17.439 与 09:08:38.676「项目 vaporix-ui-pro 编译成功」；pages.json 176 条 path 中 pc-interaction 是 `#ifdef WEB`，iOS 实际 175 页；基线 170，同批并行 vx-text / vx-card / vx-footer / vx-landscape 与本会话 vx-section 共 +5，本会话 section +1）。启动段两次返回「已停止运行...」，未确认 app launched；日志无 vx-section / pc-section 新错误或此前 position:static 警告。
- 第二十九批 vx-section 全量回归（本会话，2026-12-24）：66 个预有 `scripts/smoke-pc-*.mjs` 全部 exit 0（1032 组断言），新增 `smoke-pc-section.mjs` 19 组通过，共 67 个 / 1051 组；两库 `git diff --check` 通过。

## 未发布 · PC 适配第二十九批 · vx-footer（2026-12-24）
- 配套 `vx-footer` 的 PC 链接语义：桌面下只有有可读 `text` 的 links 项各自是独立 `role="button"` + `tabindex="0"` + `vx-pc-focusable` 的 Tab 停靠点（名称就是该链接自己的 text；没有 href 不冒充 link，不加逐链接 aria-label）；空串 / 纯空白 / null 的项不挂 role / tabindex、不产生空按钮，重复文案各自独立。Enter / Space 走同一个 `click` 出口（仍只抛原 link 对象）一次并忽略 repeat / isComposing，不合成第二次 click。分隔线 aria-hidden，copyright 仍是普通文本。
- 不做 `contentinfo` landmark，也不新增 `ariaLabel` / 默认页脚名：一页可以有多只 / 嵌套 vx-footer，自动 landmark 会造出误导性的页面级导航区；调用方写在 root 的 `role` / `aria-*` 原值保留。链接数量 / text / value / color / fixed / locale 动态对账；获焦链接被删或 text 变空时按同槽位 → 前一个有效入口 → footer 后下一站 → 前一站接续，用户已移走不抢。`fixed=true` 的定位 / 安全区 / 底栏可达性 / 焦点环不变；600 / legacy 收回全部新增语义与焦点环类。不改布局 / 颜色 / click 参数，没有新增 props / 事件 / 插槽 / locale 文案。
- 新增 `pages/demo/pc-footer/pc-footer.uvue`、pages.json 路由、probe 第 74 节与 `scripts/smoke-pc-footer.mjs`（11 组）；API 增加「PC 交互与读屏」一节。
- 第二十九批 vx-footer iOS：以 `pages/demo/pc-footer/pc-footer` 为入口，蒸汽模式纯 CLI `launch app-ios --iosTarget simulator --compile true` 全量编译 175 个页面成功（`当前工程175个页面`，08:41:24.841 与 08:49:33.766 两次「项目 vaporix-ui-pro 编译成功」；pages.json 176 条 path 中 pc-interaction 是 `#ifdef WEB`，iOS 实际 175 页；本轮基线 170 → 175，本会话 vx-footer +1，同批并行 vx-text / vx-card / vx-section / vx-landscape 也计入）。两次启动段都返回「已停止运行...」，未确认 app launched / 进入页面，只确认全量编译与页数，不代表 iOS 交互 / 触摸回归。日志仅既有 `pages/probe/video-component-probe.uvue` display:block 等错误与警告，无 vx-footer / pc-footer 新错误。
- 第二十九批 vx-footer 截图：`.qa/pc-flow/75-pc-footer-{top,main,focus,states,dynamic,slot,fixed,locale-en,600}.png`（1440×1000 与 600×900 回退）。
- 第二十九批 vx-footer 全量回归（2026-12-24）：71 个 `scripts/smoke-pc-*.mjs` 全部 exit 0，合计 1102 组断言（vx-footer 11；并行新增 vx-text 13 / vx-card 13 / vx-section 19 / vx-landscape 14；复核后 vx-watermark 15 / vx-qrcode 14 / vx-barcode 17 / vx-skeleton 16 / vx-nomore 9 / vx-loadmore 15）。首轮 `smoke-pc-card.mjs` 超时、`smoke-pc-signature.mjs` / `smoke-pc-virtual-list.mjs` 受并发 overlay / 滚轮时机影响，稳定后单独重跑 13 / 13 / 24 组全过；两库 `git diff --check` 通过。

## 未发布 · PC 适配第二十九批 · vx-text（2026-12-24）
- 配套 `vx-text` 的 PC 按钮语义：只有 `clickable=true` 且 `displayText.trim()` 非空时，桌面根节点才是 `role="button"` + `tabindex="0"` + `vx-pc-focusable` 的单一 Tab 停靠点；`aria-label` 与可读名称取**显示后文本**（format 之后），Enter / Space 走同一个 `emit('click', 显示文本)` 出口并忽略 repeat / isComposing。`clickable=false` 保持静态，`selectable` / `copyable` 不因这些 prop 自动获得 tabindex；空串 / 纯空白 / null 不生成可聚焦无名节点，数字 0 正常显示并命名「0」。`disabled` 保留 role + `vx-pc-focusable`，但 `aria-disabled=true` + `tabindex=-1`，鼠标 / 键盘不触发 click、长按不复制。
- 格式化后的值才是 aria / click / copy 文本：phone 掩码、amount 千分位 + 小数位 + 前缀、bank-card 四位分组、id-card 掩码；`currency` / `decimals` / `format` 的 null 分别回默认 `¥` / 2 / none（不拼出 null）；`maxLines` 只截断视觉，可访问名称仍是完整显示文本，不把装饰 / 字重 / 颜色 / 对齐读入名称。clickable 时先摘下会压过 aria-label 的调用方 `aria-labelledby`，退出按钮 / 600 / legacy 按当前 attrs 写回并还原调用方 `aria-label`；动态 text / format / clickable / disabled / maxLines / locale 与 keyed 重排对账。`copyable` 仍只有原长按（指针 / 触屏），PC 不新增 Tab 停靠点、不伪造 Ctrl/Cmd+C；需要键盘复制请由业务提供自己的命名 vx-button；selectable / copyable 同开仍复制优先。
- 新增 `pages/demo/pc-text/pc-text.uvue`、pages.json 路由、probe 第 72 节与 `scripts/smoke-pc-text.mjs`（13 组）；API 增加「PC 交互与读屏」一节；没有新增 props / 事件 / locale 文案。
- 第二十八批复核补缺（本会话）：`vx-watermark` / `vx-skeleton` / `vx-loadmore` / `vx-nomore` / `vx-barcode` / `vx-qrcode` 的根 `aria-label` 快照跨 600 / legacy 往返曾被显式 ariaLabel 写回擦掉 → 补 carry 缓存并在回宽屏 / 清空显式名时还原；skeleton / loadmore / barcode / qrcode 兼容桌面期间调用方动态改根 aria-label 的新快照；loadmore 在显式名称生效时动态改绑 aria-labelledby 会压过名称 → 每轮重新摘掉；skeleton 的 color / bgColor / shineColor 等字符串 null 保护。相应 smoke 补回归后全过（watermark 15 / skeleton 16 / loadmore 15 / nomore 9 / barcode 17 / qrcode 14）。
- 第二十九批 vx-text iOS：以 `pages/demo/pc-text/pc-text` 为入口，蒸汽模式纯 CLI `--compile true` 全量编译 175 个页面成功（`当前工程175个页面`，08:43:01 与 2 秒后重试的 08:43:31 两次「项目 vaporix-ui-pro 编译成功」；pages.json 176 条 path 中 pc-interaction 是 `#ifdef WEB`，iOS 实际 175 页）。两次启动段均返回「已停止运行...」，未确认 app launched / 进入页面；只确认全量编译与页数，不代表 iOS 交互 / 触摸回归。
- 第二十九批 vx-text 截图：`.qa/pc-flow/74-pc-text-{top,main,formats,dynamic,disabled,maxlines,copy,caller,locale-en,600}.png`（1440×1000 与 600×900 回退）。
- 第二十九批全量回归（本会话，2026-12-24）：本轮 vx-text 口径 67 个 `scripts/smoke-pc-*.mjs`（原 66 + 新增 `smoke-pc-text.mjs`）全部 exit 0，合计 1045 组断言（复核后 watermark 15 / skeleton 16 / loadmore 15 / nomore 9 / barcode 17 / qrcode 14，新增 vx-text 13；首轮受并行 vite-error-overlay 影响的 guide / picker / rate / virtual-list 重跑全过）；两库 `git diff --check` 通过。

## 未发布 · PC 适配第二十八批 · vx-barcode（2026-12-23）
- 配套 `vx-barcode` 的图形读屏语义：桌面根 `role="img"` + 可读名称。默认按当前 locale 读「条码：<实际编码内容> / 條碼：… / Barcode: …」，EAN-13 读补齐校验位后的 13 位；可选 `ariaLabel`（新增，默认空、trim、null 保护）→ 根节点原 `aria-label` → 调用方 `aria-labelledby` → 默认名；显式名称生效时先摘下优先级更高的 labelledby、清空 / null 写回；清空 / 空白 / null 回当前 locale 默认名，不粘旧值。底板、循环的条 / 模块、空态占位与可见 showText 在桌面下整层 `aria-hidden`，读屏只读根名称一次；`showText=false` 时名称仍含值，可见 showText 不因 aria 而删除显示。空 text / null 读「条码：暂无条码内容」；不合制式 / EAN-13 校验位不对 / 非数字读「条码无效：…」；宽度不够整数模块读「条码无效：宽度不够，条码放不下」；emptyText / errorText 传空串仍回 locale 原因。无 tabindex / 焦点环 / 键盘 / 点击 / aria-live；不改编码 / 静区 / 尺寸 / 颜色 / 文本位置。动态 text / format / showText / width / height / size / margin / color / bgColor / emptyText / errorText / ariaLabel / locale 对账；600 / legacy 收回 role / aria-* 与子节点 aria-hidden、恢复 root 原 aria 快照，显式 ariaLabel 按旧 attrs 写回。
- 新增三语 `vx.barcode.label` / `vx.barcode.invalidName`；新增 `pages/demo/pc-barcode/pc-barcode.uvue`、pages.json 路由、probe 第 67 节与 `scripts/smoke-pc-barcode.mjs`（15 组）；API 增加 ariaLabel 与 PC 交互与读屏一节。
- 第二十八批 vx-barcode iOS / 全量回归：纯 CLI 蒸汽模式全量编译 170 个页面成功（`当前工程170个页面`，21:29:38 编译成功，21:29:43 app launched 并进入 pages/demo/pc-barcode/pc-barcode）；截图 `.qa/pc-flow/73-pc-barcode-{top,valid,boundary,invalid,locale-en,600}.png`。66 个 `smoke-pc-*.mjs` 共 1018 组通过（loadmore 首次因并行 vite-error-overlay 失败，单独重跑 12 组全过）；两库 `git diff --check` 通过。
- 第二十八批复核补缺（第二十七批，本会话）：`vx-grid` 修 labelledby 在「显式 ariaLabel + 调用方 v-if 收走标题」后的悬空旧引用与根 aria-label 跨 legacy 丢失（smoke 13 → 15）；`vx-grid-item` 修同批删除获焦格 + 下一格时焦点错落首格（卸载前候选快照）与默认插槽隐藏文案（display:none / visibility:hidden）进名称（12 → 15）；`vx-no-data` 修默认插槽仅 aria-hidden vx-icon 时 group 无名且不回退 locale（可读文字 walker，20 → 22）并改对 docs 回退顺序；`vx-badge` 修桌面动态根 aria-label 快照与 legacy 显式写回擦掉根原值（13 → 14）；`vx-icon` 修动态 caller role / aria-hidden 在 legacy 快照被抹掉、aria-hidden 布尔大小写、并新增公共 `vxPcReadableText` 修 msg / divide-list / waterfall 默认插槽按 textContent 把字形 / 隐藏文字当文案（msg 18 / divide-list 17 / waterfall 20）。

## 未发布 · PC 适配第二十八批 · vx-loadmore（2026-12-23）
- 配套 `vx-loadmore` 的只读 PC 状态语义：桌面下根节点是整块唯一 `role="status"` + `aria-live="polite"` + `aria-atomic="true"`，名称按新增可选 `ariaLabel`（trim 后非空）→ 根节点原 `aria-label` → 调用方 `aria-labelledby`（动态改绑跟随）→ `text` → 当前 locale「加载中 / 載入中 / Loading」；`text=""` / 纯空白只画转圈时也回退「加载中」，不传 text 用 locale「正在加载...」，不空名。内层 `vx-loading` 只做视觉展示（根节点 `aria-hidden`），保留原布局 / 上下 16 边距 / 13·15 文案 / 14·18·22 转圈与过渡，不再叠第二套 status / live / 名称。无 tabindex / 焦点环 / click / 焦点陷阱；不写 `aria-busy`（由 `vx-virtual-list` 根等内容容器承担）。`type` / `size` / `variant` 只改外观，只有 `text` / `ariaLabel` / locale 真正改变名称时才对账 `aria-label`（不会每次外观变化重播）；多个 loadmore 各是独立 status，与静态 `vx-nomore` 相邻不混；600 / legacy 收回 role / aria-live / aria-atomic / aria-label / aria-labelledby 与内层 aria-hidden，显式 ariaLabel 仍写回根。
- 新增可选 `ariaLabel`；新增 `pages/demo/pc-loadmore/pc-loadmore.uvue`、pages.json 路由、probe 第 70 节与 `scripts/smoke-pc-loadmore.mjs`（12 组）；API 增加 ariaLabel 与 PC 交互与读屏一节；没有新增事件 / 插槽 / locale 文案。第二十八批复核补缺（第二十七批 `vx-no-data` / `vx-grid-item`）：默认 / icon 插槽嵌套另一只 vx-no-data 时 `root.querySelector` 命中内层、把外层生成的 text / description id 写到内层（外层名称变内层文案、内层引用悬空）→ 改只认本实例直接子节点（`pcOwnChild`）；`pcSlotReadableText` / `pcNodeText` 的 display:none / visibility:hidden 过滤之后，父级只改 style / class / hidden 不重算名称 → 两处 MutationObserver 增 `attributes: true` + `attributeFilter: ['style','class','hidden']`；demo / smoke 各补嵌套与可见性回归（`smoke-pc-no-data.mjs` 23 组、`smoke-pc-grid-item.mjs` 16 组）。`smoke-pc-loading.mjs` 第 13 / 14 / 15 组按第二十八批 loadmore 根唯一 status（内层 aria-hidden）更新断言，仍 21 组；`smoke-pc-virtual-list.mjs` 唯一 status 计数按 aria-hidden 过滤，仍 24 组。

## 未发布 · PC 适配第二十八批 · vx-nomore（2026-12-23）
- 静态收尾的 PC 读屏语义：不加 `role` / `role=button` / `role=status` / `aria-live`，不 `tabindex`、没有焦点环与键盘监听、不抢焦点；`line` 两条细线与 `dot` 圆点只是装饰，桌面下 `aria-hidden`。有可见文案（未传或 null 时是本地化「没有更多了」）时保持普通文本、直接读原文，不叠默认名；`text=""` / 纯空白且 `dot=false` 时只剩装饰线，不凭空多出默认名，`line=false` 仍是高度 0。
- 只有 `dot=true` 且没有可见文字时由唯一的视觉隐藏 `.vx-nomore__sr` 补本地化默认名「没有更多了 / 沒有更多了 / No more data」；`text` 非空（纯空白除外）读这段 text，空 / 纯空白才回退本地化名。可选 `ariaLabel`（trim）→ 根节点原 aria-label 快照 → 可见原文 / dot 默认名；显式名称生效时可见原文 `aria-hidden` 避免读两遍，清空 / 空白 / null 回当前原文或当前 locale 的 dot 默认名，不粘旧值；文案自己含「没有更多」不叠默认名。
- 动态 text / dot / line、locale、size / color / lineColor、多条收尾与 `vx-loadmore` 并排重新对账：不重复同一句、不加第二层 status / live（loadmore 的状态归属见它自己的条目）；不改分隔线 / 圆点 / 间距 / 上下留白 / color 规则，`text` / `color` / `lineColor` 的 null 与非字符串按空串保护（`text=null` 回本地化默认）。600 / legacy 收回 sr 节点与新增 aria-hidden，显式 ariaLabel 按旧 attrs 写回根节点 aria-label；根节点原 aria-label 快照跨 600 往返保留，清空 ariaLabel 后仍能恢复。
- 新增可选 `ariaLabel`（不新增 locale 文案）；新增 `pages/demo/pc-nomore/pc-nomore.uvue`、pages.json 路由、probe 第 69 节与 `scripts/smoke-pc-nomore.mjs`（7 组）；API 增加 ariaLabel 与 PC 交互与读屏一节。

## 未发布 · PC 适配第二十八批 · vx-qrcode（2026-12-23）
- 图形信息：桌面下根节点 `role="img"`，无 tabindex / 焦点环 / 键盘 / 点击 / aria-live。可读名称 `ariaLabel`（新增可选，trim 后非空）→ 根节点原 aria-label → 调用方 aria-labelledby → 成功时当前 locale `vx.qrcode.label`「二维码：内容 / 二維碼：內容 / QR code: content」；`text` 为空读 `emptyText`（null 回本地化「暂无二维码内容」），超容量读 `errorText`（null 回本地化「内容超出容量」），两者显式传空串仍回本地化空态，不挂空名。
- 可见方阵（含 logo）与空 / 错误态整层 `aria-hidden`，名称只由根节点读一次；不把模块网格 / 字形 / 空 alt 当名称。显式名称生效时先摘下优先级更高的调用方 labelledby（ARIA 算名里 labelledby 压过 aria-label），清空 / 空白 / null 写回当前引用，不粘旧 locale；调用方动态改绑 aria-labelledby 即时跟随，删掉引用后回落默认名。
- 动态 `text` / `level` 重新编码并同步名称与错误态；`emptyText` / `errorText` / locale 即时对账；`color` / `bgColor` / `margin` / `logo` / `logoSize` / `size` / `width` 只改外观，不改名称；logo 加载失败只收起图标层，不破坏方阵与名称。不改纠错 / 模块矩阵 / 生成算法 / 尺寸 / 边距 / 颜色。600 / legacy 收回 role / aria-* 并把显式 ariaLabel 写回根节点，保留调用方 root 原 aria-label。
- 新增可选 `ariaLabel` 与三语 `vx.qrcode.label`；新增 `pages/demo/pc-qrcode/pc-qrcode.uvue`、pages.json 路由、probe 第 68 节与 `scripts/smoke-pc-qrcode.mjs`（12 组）；API 增加 ariaLabel 与 PC 交互与读屏一节。
- 第二十八批 vx-qrcode iOS：以 `pages/demo/pc-qrcode/pc-qrcode` 为入口，蒸汽模式纯 CLI `--compile true` 全量编译 170 个页面成功（`当前工程170个页面`，21:43:51.943「项目 vaporix-ui-pro 编译成功」；pages.json 171 条 path 中 pc-interaction 是 `#ifdef WEB`，iOS 实际 170 页；本轮 qrcode +1）。启动段返回「已停止运行...」，未确认 app launched / 进入页面；只确认全量编译与页数，不代表 iOS 交互 / 触摸回归。日志只有既有 pages/probe/video-component-probe.uvue 的 display:block 两处 ERROR 与既有警告，无 vx-qrcode / pc-qrcode 新错误。
- 第二十八批 vx-qrcode 截图：`.qa/pc-flow/67-pc-qrcode-{top,main,dynamic,empty,error,labelledby,locale-en,600}.png`（1440×1000 与 600×900 回退）。
- 第二十八批复核补缺（第二十七批 `vx-grid-item`）：默认插槽可见文案由父级更新（没有 props 变化）时 `vxUsePcActivatable` 不会重新取名称，`aria-label` 停在旧文案、清空后仍留旧值 → 新增 MutationObserver（childList / characterData）驱动 `pcSlotRevision` 重算入口名称；demo 增加插槽文案切换 / 清空 / 恢复按钮，`smoke-pc-grid-item.mjs` 补 1 组（同批复核后共 16 组）。
- 第二十八批复核补缺（第二十七批 `vx-no-data`）：调用方 `aria-labelledby` 原读首次 `__vxPcSavedAttrs` 快照，桌面期间动态改绑后仍指向旧标题 → PC / legacy 改读当前 `useAttrs()`，显式 ariaLabel 仍先摘下、清空写回最新引用；demo 增加外部标题切换按钮，`smoke-pc-no-data.mjs` 第 14 组内补 Chrome 名称断言（该脚本现 23 组）。

## 未发布 · PC 适配第二十八批 · vx-watermark（2026-12-23）
- 水印是覆盖在业务内容上的重复装饰：Web 上平铺层（`.vx-watermark__layer`）连同 tile / 文字 / 图片保留既有的整层 `aria-hidden`（legacy 也保留，600 宽 / 切换模式不会偶然收回）；根节点不 `aria-hidden`，默认插槽文字 / 链接 / vx-button 照常可读可 Tab；层与 tile / 图 / 字仍是 `pointer-events:none`，不抢业务点击。不给水印层或根加 role / button / tabindex / aria-live / 焦点环。
- 新增可选 `ariaLabel`（默认 `''`）：桌面下只在 `hasMark`（content 或 image 命中）为真时渲染唯一的视觉隐藏 `.vx-watermark__sr`，读一次、不逐 tile 重复；不传就不生成隐藏正文，也不拿 content / image 自动造正文。空 / 空白 / null 时 sr 节点整个移除，不粘旧值。`ariaLabel` 不改变视觉水印与布局。
- 动态 content / image / gap / fontSize / color / opacity / rotate / zIndex、图片加载失败与 locale 后，tiles 与 sr 状态和可见内容对账：图片失败只收起图片层（文字与 ariaLabel 保留）；content 与 image 都空时 hasMark=false，平铺层与 sr 一起不渲染；只用图片水印时没有 `.vx-watermark__text`。不改平铺定位 / 重铺 / 旋转 / 布局 / 透明度 / 图片解析。600 / legacy 收回 sr，显式 ariaLabel 按旧 attrs 约定写回根节点 aria-label。
- 第二十八批复核补缺（第二十七批 `vx-no-data`）：调用方 `aria-labelledby` 原先只读第一次写属性时的 `__vxPcSavedAttrs` 快照，桌面期间动态改绑后仍指向旧标题 → PC 与 legacy 都改为读当前 `useAttrs()` 的 `aria-labelledby`（显式 ariaLabel 生效时仍暂摘、清空后写回最新引用）；demo 增加外部标题切换按钮，`smoke-pc-no-data.mjs` 第 14 组内补 Chrome 名称随新标题变化的断言（该脚本现 23 组）。第二十七批 `vx-grid-item` 的默认插槽动态名称补缺见本文件开头的 vx-qrcode 小节。

- 第二十八批 vx-watermark iOS：以 `pages/demo/pc-watermark/pc-watermark` 为入口纯 CLI 蒸汽模式 `--compile true` 全量编译四次均成功（当前工程 167 / 168 / 169 / 170 个页面，同批并行页面持续入 pages.json；最后 21:29:10.143 编译成功），每次启动段均「已停止运行...」，等 2 秒改纯 launch 等待约 10 分钟仍只有 HBuilder Version 一行后取消；只确认全量编译与页数，不代表 iOS 交互 / 触摸回归。日志无 watermark 新错误。
- 第二十八批 vx-watermark 截图：`.qa/pc-flow/66-pc-watermark-{top,aria,dynamic,image-fail,locale-en,600}.png`。

## 未发布 · PC 适配第二十七批 · vx-icon（2026-12-23）
- 配套 `vx-icon` 的默认装饰 / 显式语义 / 独立可点语义：桌面下无显式名称时根节点和 Web 字形子节点 `.vx-icon__glyph` 都 `aria-hidden`，读屏不再念字体码点；不把 role=img / tabindex 加到全部图标。新增可选 `ariaLabel`：与调用方 `aria-labelledby` 一起让静态图标成为 role=img + 可读名称（不 tabindex）；显式 ariaLabel 在算名里压过 labelledby（生效时先摘下 caller labelledby、清空 / null 写回），调用方自带 role / aria-hidden 不覆盖。
- 只有真的绑定 `@click`（vnode.props.onClick）且有名称才是 `role=button` + `tabindex=0` + `vx-pc-focusable` 的单一 Tab 停靠点；Enter / Space 调根节点原 click（保留 @click 的参数和修饰符），忽略 repeat / isComposing；无名称的 @click 不发无名按钮（仍是装饰 aria-hidden，鼠标点击照旧）；hit 只撑 44×44 热区，不单独赋予交互。动态 name / size / type / variant / color / hit 只改外观；ariaLabel 清空 / null、同实例监听增删、动态 labelledby、keyed 重建后对账，撤掉获焦入口时焦点按文档 Tab 顺序接下一站；600 / legacy 收回 role / tabindex / aria-label / aria-hidden / 焦点环类，显式 ariaLabel 按旧 attrs 写回；字体码点 / line-height / hit 44px 布局 / 颜色主题不改。
- 新增 `pages/demo/pc-icon/pc-icon.uvue`、pages.json 路由、probe 第 63 节与 `scripts/smoke-pc-icon.mjs`（15 组）；API 增加 ariaLabel 与 PC 交互一节；没有新增 locale 文案。

## 未发布 · PC 适配第二十七批 · vx-no-data（2026-12-23）
- 静态空态的 PC 读屏语义：不加 `role="status"` / `alert` / `aria-live` / `tabindex`，不抢焦点，也不挂点击 / 键盘监听。桌面根 `role="group"`（不是 landmark），名称 `ariaLabel`（新增可选）→ 根节点原 `aria-label` → 调用方 `aria-labelledby` → 默认插槽文案 → `text` → `description` → 当前 locale「空状态 / 空狀態 / Empty state」；空 / 空白 / null 逐级回落，显式 `ariaLabel` 生效时先摘下调用方 labelledby、清空写回并跟随动态改绑。逐实例生成稳定 text / description / copy id 作 `aria-labelledby`；有主文案时 description 走 `aria-describedby`（与调用方 token 合并去重），description 成为名称时不重复；默认插槽靠 copy 容器命名，动态改字 / 清空立即对账。内建线稿（四个加号）/ glyph / `image` 整层 `aria-hidden`；坏图仍保留 128 占位且不产生可读 img，icon 插槽不隐藏。`actionText` 仍是 `vx-button`（文本名称、Enter·Space 原 `action` 出口、忽略 repeat / isComposing），不包第二层 button、不重复 aria-label；`extra` 插槽按钮保留名字与 Tab、不并入组名；存在 extra 时默认动作不渲染。`actionLoading` / `actionDisabled` 保留 `vx-pc-focusable` 但 aria-disabled + tabindex=-1；获焦动作被 loading / disabled / `actionText` 清空或 null 移除时接续同组下一可用控件或文档下一站，重出现与用户已移走不抢。`text` / `description` / `image` / `actionText` / `actionWidth` / `ariaLabel` 的 null 与非字符串保护（`text=null` 回本地化默认）；不改 fill / 布局 / 插图 96·128·160 / 占位 / 图标色。600 / legacy 收回 role / aria-* / 生成 id / media aria-hidden，只写回显式 `ariaLabel`，保留调用方 labelledby / describedby。
- 新增可选 `ariaLabel` 与三语 `vx.noData.label`；新增 `pages/demo/pc-no-data/pc-no-data.uvue`、pages.json 路由、probe 第 65 节与 `scripts/smoke-pc-no-data.mjs`（20 组）；API 增加 ariaLabel 与 PC 交互与读屏一节。
- 第二十七批复核补缺（第二十六批 `vx-time-axis` / `vx-list-view`）：调用方 `aria-labelledby` 先前读第一次写属性时保存的 `__vxPcSavedAttrs` 快照，父级动态改绑后会被旧引用覆盖 → 改读当前 `useAttrs()` 的 aria-labelledby（legacy 也回当前 attrs），demo 加动态改绑、smoke 分别 15→16 / 13→14 组。
- 第二十七批复核补缺（第二十六批 `vx-loading`）：`maskColor=null` 在 maskStyle 读 `.length` 抛错 → 非字符串按空串回默认 `--vx-color-mask`；opener 在遮罩期间被隐藏 / 删除时没有兜底 → 新增 `pcTryFocus` / `pcPickFallback` 接文档下一站；多 overlay keep / opener 继承改为同时识别 `.vx-loading--overlay, .vx-loader--overlay` 并读双方 opener，focusin 允许另一只 overlay 子树；已挂载的 v-show 第二只 overlay 被先前隔离困住 → 打开前还原自己祖先链、关闭时如隔离仍计数则补回。`smoke-pc-loading.mjs` 17→21 组。

## 未发布 · PC 适配第二十七批 · vx-grid-item（2026-12-23）
- 配套 `vx-grid-item` 的整格 PC 语义：默认 `clickable=true` 的格子是一个覆盖整格的透明 `role="button"` 代理（和内容同级、`pointer-events:none`、不包 default / icon / extra 插槽；不把 role 挂到 root），每个可点格独立 Tab 停靠点（不做 roving，按 DOM 多列行优先）；Enter / Space 走原 `click` 出口（原样不带参数）并忽略 repeat / isComposing；鼠标仍走 root 的 `@click.stop`，点击不冒泡到外层。名称 `ariaLabel`（新增可选，null / 空串按空）→ `title` + `description`（缺段不补分隔符）→ 默认插槽可见文案 → 当前 locale「宫格项 / 宮格項 / Grid item」；可点格子的 title / description / 内置 icon / image / icon 插槽 `aria-hidden`，extra 插槽保留自己的语义但不并入名称。`clickable=false` 不渲染代理、不成为 button / Tab；`disabled` 保留 role + `vx-pc-focusable`，但 `aria-disabled=true` + `tabindex=-1`，鼠标 / Enter / Space 都不抛 click。动态 clickable / disabled / title / description / ariaLabel / index / columns、keyed 倒序 / 删除、图片 load·error 重新对账（index / columns 改变会重算分隔线 class）；获焦格被禁用 / clickable 关闭 / 删除时按文档顺序交下一站。`vx-grid` 仍只做命名 group，不给父级重复加 button / tabindex，组名不混进格子名称。600 / legacy 收回全部新增语义（显式 `ariaLabel` 仍写回根节点），不改高度 / 列宽 / 外沿分隔线 / 图文布局 / 颜色。
- 新增可选 `ariaLabel` 与三语 `vx.gridItem.label`；新增 `pages/demo/pc-grid-item/pc-grid-item.uvue`、pages.json 路由、probe 第 64 节与 `scripts/smoke-pc-grid-item.mjs`（12 组）；API 增加 ariaLabel 与 PC 桌面交互一节。同批 `smoke-pc-grid.mjs` 适配 vx-grid-item 的 6 个 button 代理（Tab 经格子按钮后再离开 group，13 组不变）。

## 未发布 · PC 适配第二十七批 · vx-grid（2026-12-23）
- 配套 `vx-grid` 的可选组级名称：vx-grid 是纯布局容器，不做 list / grid 冒充。桌面根 `role="group"`（不是 landmark），名称 `ariaLabel`（新增可选）→ 根节点原 aria-label → 调用方 aria-labelledby → 当前 locale「宫格 / 宮格 / Grid」；空 / 纯空白 / null 回默认名，不挂空 aria-label。aria-label 算名里低于 aria-labelledby：显式 ariaLabel / 根原 aria-label 生效时先摘下调用方 labelledby，清空 / null 写回；调用方动态撤掉 labelledby（如外部标题被 v-if 收走）时立即清旧引用并回落默认名。根无 tabindex / 焦点环 / button / 点击 / 键盘，不改写、不 aria-hidden 默认槽里的 heading / vx-link / vx-button / 嵌套 vx-list-view / 嵌套 vx-grid，也不把槽内文字当组名；多实例独立、无生成 id。列数 / size / divider / card / plain 排版原样；可点格子的 button / 键盘语义同批另见上节。600 / legacy 收回 role / aria-*，显式 ariaLabel 仍按旧 attrs 写回。
- 第二十六批复核补缺（本会话 `vx-time-axis`）：显式 `ariaLabel` / 根节点原 `aria-label` 与调用方 `aria-labelledby` 同存时，ARIA 名称计算里 labelledby 压过 aria-label，文档写的优先顺序读屏不生效 → 显式名称生效时先 claim 并移走 labelledby，清空 / null 再写回；demo 加 labelledby 实例 ariaLabel 切换，`smoke-pc-time-axis.mjs` 14 → 15 组并断言 Chrome ariaSnapshot 名称。
- 新增可选 `ariaLabel` 与三语 `vx.grid.label`；新增 `pages/demo/pc-grid/pc-grid.uvue`、pages.json 路由、probe 第 61 节与 `scripts/smoke-pc-grid.mjs`（13 组）；API 增加 ariaLabel 与 PC 组语义一节，vx-grid-item 的完整 PC 语义同批另见上节。

## 未发布 · PC 适配第二十七批 · vx-badge（2026-12-23）
- 配套 `vx-badge` 的只读 PC 读屏语义：不加 `role` / `aria-live` / `tabindex` / 焦点环，不抢焦点，也不把 badge 当 status。桌面下可见胶囊整只 `aria-hidden`，唯一读屏文本是视觉隐藏的 `.vx-badge__sr`：`ariaLabel`（新增可选，trim 后）→ 根节点原 aria-label 快照 → `text` → `value` 的显示文本；超过 max 的视觉「99+」默认读当前 locale「超过 99 / 超過 99 / More than 99」，不是「99加号」。`text` 优先于 value、空串回 value、`text="0"` 照读；`dot` 优先于两者，没有 ariaLabel 时是纯装饰（mark aria-hidden、无 sr 文本），有 ariaLabel 时只读它；value 0 / 负数 / NaN 不渲染，4.9 取整到 4，超大数按 max 封顶；ariaLabel 空 / 空白 / null 回默认读法、不粘旧 locale。`absolute` 的坐标 / offset / 插槽排版不改，默认插槽保留自己的语义，读屏顺序为插槽 → 徽章；放进 vx-button / vx-link 后读数成为控件可访问名称的一部分（控件自己的 aria-label 会覆盖内容名称，需并入未读数）。动态 value / text / max / dot / ariaLabel / locale 与显示→隐藏→再显示对账；600 / legacy 收回 sr 节点与 mark 的 aria-hidden，显式 ariaLabel 按旧 attrs 写回根节点。不改尺寸 / 颜色 / ring / variant / 默认插槽。
- 新增三语 `vx.badge.overflow` 与可选 `ariaLabel`；新增 `pages/demo/pc-badge/pc-badge.uvue`、pages.json 路由、probe 第 62 节与 `scripts/smoke-pc-badge.mjs`（13 组）；API 增加 ariaLabel 与 PC 交互与读屏一节。
- 第二十七批复核补缺（第二十六批 `vx-loading`）：两个 overlay 同屏时后开者会把先开的 loading 根 inert 掉；祖先 `tabindex=-1` 只按实例记原值，关闭顺序不同会把 -1 留到关闭之后。改为保留其它 overlay 根与祖先分支、祖先挂起改节点级引用计数、共享 opener；`smoke-pc-loading.mjs` 加 1 组覆盖两种关闭顺序（这一步 17 → 18；同批后续复核补到 21 组）。
- 第二十七批 vx-badge iOS：以 `pages/demo/pc-badge/pc-badge` 为入口，蒸汽模式纯 CLI `--compile true` 全量编译 164 个页面成功（`当前工程164个页面`，19:58:06.825「项目 vaporix-ui-pro 编译成功」；pages.json 165 条 path 中 pc-interaction 是 `#ifdef WEB`，iOS 实际 164 页；上轮 159 → 164，同批 +5，本会话 vx-badge +1）。启动段返回「已停止运行...」，等 2 秒的纯 CLI launch 等待 5 分钟仍只有 HBuilder Version 一行后取消；只确认全量编译与页数，不代表 iOS 交互 / 触摸回归。日志仅既有的 pages/probe/video-component-probe.uvue display:block 两处 ERROR，无 vx-badge / pc-badge 新错误。
- 第二十七批 vx-badge 截图：`.qa/pc-flow/64-pc-badge-{top,aria,boundary,contexts,locale-en,600}.png`（1440×1000 与 600×900 回退）。

## 未发布 · PC 适配第二十六批 · vx-list-view（2026-12-23）
- 配套 `vx-list-view` 的分组可读结构：不改 card / plain 样式、标题内边距、插槽布局和文字换行。桌面根 `role="group"`（不冒充 list / listitem，不加 tabindex / button / 点击 / 焦点环）；名称 `ariaLabel`（新增可选）→ 根节点原 aria-label → 调用方原 aria-labelledby → title → description → 当前 locale「列表分组 / 列表分組 / List group」，清空 / null 不粘旧值。title 是 `role="heading"` + `aria-level=2`，每实例生成稳定唯一 title / description id；有 title 时 aria-labelledby 指向自己的标题、说明走 aria-describedby（按 DOM token 合并调用方原值）；无 title 用 description 作名称时撤掉 describedby，不重复读两句；两者都空回退 locale 默认名，不挂空名（全空实例仍不渲染）。内部 vx-list-cell / vx-button / vx-link / 自带 heading / 嵌套 list-view 保留自己的语义与 Tab；动态 title / description / ariaLabel / locale、有标题↔无标题、空 / 条件 slot、同名分组、keyed 重排、vx-modal 内 id 唯一性与引用、600 / legacy 全部对账。600 / legacy 收回 role / heading / aria-level / labelledby / describedby / 生成的 id，显式 ariaLabel 仍按旧 attrs 写回。
- 新增可选 `ariaLabel` 与三语 `vx.listView.label`；新增 `pages/demo/pc-list-view/pc-list-view.uvue`、pages.json 路由、probe 第 59 节与 `scripts/smoke-pc-list-view.mjs`（13 组）；API 增加 ariaLabel 与 PC 交互一节。
- 第二十六批复核补缺（第二十五批 `vx-avatar`）：同一实例动态增删 `@click` 时，`listenerClickable` 原先把非响应式 `vnode.props` 缓存进 computed，可点判定不更新；改为在 `onBeforeUpdate` / `onUpdated` 把实时结果同步到 ref（只在值变化时写），`smoke-pc-avatar.mjs` 17 → 18 组。

## 未发布 · PC 适配第二十六批 · vx-loader（Pro）（2026-12-23）
- 只读加载状态，不是 button / dialog：桌面根 `role=status` + `aria-live=polite` + `aria-atomic=true`，无 `aria-label` / `aria-busy` / tabindex / 焦点环、不抢焦点；视觉动画与文案整层 `aria-hidden`，唯一可读名称在视觉隐藏的 `.vx-loader__sr`：`text` → `description` → 当前 locale「加载中」，两段用本地化逗号 `vx.loader.separator`；`text=""` / 空白 / `null` 回退 description → 本地化加载中且不粘旧 locale。`delay` 内不渲染、取消清计时、显示后再改 delay 不藏回；`variant` / `size` / `layout` / `type` / `color` / `panelColor` 只改外观，不改名称、不重写 live 文本；字符串 null 保护、`zIndex` 非法 / null 回 1050。`overlay` 仍挡点击：PC 只给背景兄弟 `inert` + `aria-hidden`（引用计数，多个 overlay 不互相 inert），根 / 遮罩 / 点击盾都不 inert，遮罩点击仍是原空操作；不写 dialog / aria-modal、不做 Tab 圈定，没有关闭 / Esc；背景 inert 后焦点掉 body，关闭 / 卸载 / 回 legacy 时（仍在 body 才）归还 opener、多个 overlay 共用 opener。600 / legacy 收回 role / aria-live / aria-atomic / sr 文本 / body aria-hidden。
- 第二十五批复核补缺：`vx-avatar` 内部 `<img>` 在 Chrome 里仍可访问并与根同名读两遍 → PC 下也给内部 img `aria-hidden`（alt 按 load 对账，legacy / 600 还原）；smoke 18 组内补单次 AX 名称断言（含同批复核的监听增删组）。
- 新增 `pages/demo/pc-loader/pc-loader.uvue`、pages.json 路由、probe 第 60 节与 `scripts/smoke-pc-loader.mjs`（14 组）；API 补 PC 交互与读屏一节；三语文案 `vx.loader.separator`。

- 第二十六批复核补缺（本轮 `vx-loader`）：`.vx-loader__sr` 原先与根节点、文案一起插入，live region 首帧可能漏报；改为根出现时先以空内容入 DOM，下一拍再写名称（`pcAnnounceText` / `pcScheduleAnnounce`），只在 `pcName` 真正变化时重写、同一名称不重复赋值。`zIndex=null` 原先被 `Number(null)` 当成 0（文档却写回 1050），改为 null / 空串 / 非有限数字回默认 1050。demo 加 zIndex=null 遮罩入口；`smoke-pc-loader.mjs` 14 组内补 live 先空后写时序与 null 层级断言（组数仍 14）。

## 未发布 · PC 适配第二十六批 · vx-loading（2026-12-23）
- 配套 `vx-loading` 的只读 PC 状态语义：桌面行内根节点 `role=status` + `aria-live=polite` + `aria-atomic=true`，可读名称取可见 `text`；`text=""` / 纯空白 / `null` 才把当前 locale「加载中 / 載入中 / Loading」写进 `aria-label`（有 text 时不写，避免名称和正文读两遍），不 tabindex / 无焦点环 / 不抢焦点 / 不写 aria-busy。默认正文就是本地化加载中；一行多实例各一个 status；`text` / `overlay` / locale / mode 由 `watchEffect` 显式读依赖后对账，`wrap` / `type` / `size` / `variant` / `layout` 只改视觉，`zIndex` 不改。`overlay=true` 仍是通用 loading 不是 dialog：背景 sibling `inert` + `aria-hidden`、祖先滚动宿主临时 `tabindex=-1`，Tab / Shift+Tab 与程序化 focus 都回不到背景；不自动聚焦转圈，关闭（v-if 卸载 / `overlay=false` / legacy）按引用恢复并只在焦点仍丢在 body 时归还打开者；`mask=false` 仍有 shield，点击拦截与空 `onOverlayClick` 出口不变。600 / legacy 收回 role / aria-live / aria-atomic / aria-label 与背景隔离。
- 状态归属：`vx-loadmore` 的 wrapper 不叠第二套 role / aria-live / 名称，由内层 `vx-loading` 唯一承担；`vx-virtual-list` 的 loading 期间尾部 / 空态 wrapper 主动让出 status（根仍 aria-busy），noMore / emptyText 时才由 wrapper 承担。
- 新增 `pages/demo/pc-loading/pc-loading.uvue`、pages.json 路由、probe 第 57 节与 `scripts/smoke-pc-loading.mjs`（17 组）；API 补 PC 交互 / 读屏一节，loadmore API 也注明状态归属。

## 未发布 · PC 适配第二十六批 · vx-time-axis（2026-12-23）
- 配套 `vx-time-axis` 的只读 PC 读屏语义：桌面根 `role=list`，名称 `ariaLabel`（新增可选）→ 根节点原 `aria-label` → 有 `aria-labelledby` 时不用默认 → 当前 locale「时间轴 / 時間軸 / Timeline」，空 / 空白 / null 不粘旧 locale。有 `title` / `description` / `time` 任一的可读记录是 `listitem`，带 `aria-setsize` / `aria-posinset`；有 `title` 的阶段 `aria-level=1`、其后无 `title` 的事件 `aria-level=2`（用 ARIA 1.2 listitem 的 aria-level 表达真实层级，不造 heading / grid / 嵌套 list）。空白 / 纯空白记录不占 listitem 与位置；只有 time 或只有 description 仍是可读 listitem。竖线 / 节点图标 / 圆点 `aria-hidden`，title → description → time 按 DOM 原文顺序读，长说明全文、重复 title / time 各自一条；`time` 不解析不排序。只读不加 tabindex / 焦点环 / 键盘监听 / aria-live；没有 click / active / direction / 插槽 / 事件。`items` 动态增删 / 重排 / 空（根 `v-if` 卸载）/ null / null 项、`ariaLabel` 覆盖 / 清空 / null / locale、`aria-labelledby`、多实例与 600 / legacy 收回全部对账；`items` / 项传 null 不再崩。新增三语 `vx.timeAxis.label`；legacy 显式 `ariaLabel` 仍写回根节点。
- 新增 `pages/demo/pc-time-axis/pc-time-axis.uvue`、pages.json 路由、probe 第 58 节与 `scripts/smoke-pc-time-axis.mjs`（14 组）；API 增加 `ariaLabel` 与 PC 交互 / 读屏一节。

## 未发布 · PC 适配第二十五批 · vx-avatar（2026-12-23）
- 配套 `vx-avatar` 的 PC 语义：只有真的可点（`clickable`，或业务只写 `@click` 且没有显式 `clickable=false`，沿用 `vnode.props` 的 listenerClickable 判定）才是 `role=button` + `tabindex=0` + `vx-pc-focusable`，Enter / Space 走原 `click` 出口并忽略 repeat / isComposing；可点时鼠标点击仍 stopPropagation。静态头像保持 `role=img` 展示语义 + `aria-label`，没有 tabindex / 焦点环类。名称 `alt` → `ariaLabel` → `text` → 图标名（`vx.avatar.iconName`）→ 当前 locale「用户头像」（`vx.avatar.user`），空 / 空白 / null 逐级回落不粘旧 locale，不用 URL；内部 img 的 alt 只放显式 alt / ariaLabel 并在 @load 后对账，首字 / 图标字形 aria-hidden；图片失败、空 src、text / icon 变化后名称仍正确。新增可选 alt / ariaLabel（legacy 仍写回根节点）；clickable 动态关掉 / 卸载时焦点按文档 Tab 顺序接下一站，600 / legacy 收回 role / tabindex / aria-label / alt / aria-hidden / 焦点环类；不改尺寸 / 圆角 / 对齐 / 颜色 / image 裁剪；没有 disabled / 插槽。
- 新增 `pages/demo/pc-avatar/pc-avatar.uvue`、pages.json 路由、probe 第 56 节与 `scripts/smoke-pc-avatar.mjs`（17 组）；API 增加 alt / ariaLabel 与 PC 交互 / 读屏一节；三语文案 `vx.avatar.iconName` / `vx.avatar.user`。
- 第二十五批复核补缺（第二十四批）：`vx-virtual-list` focusout 兜底 + onBeforeUpdate + 指针 focusin 接回根 + describedby 实时 token 合并 + 尾部真实首项（smoke 20 → 24）；`vx-image-cropper` describedby 实时合并 + 导出画布 aria-hidden（19 → 20）；`vx-waterfall` 禁用获焦入口交接 / 卡内序号 / 条件默认插槽（19 → 20）；`vx-divide-list` 条件默认插槽（16 → 17）；`vx-signature` 修触摸被拒后 `fromTouch` 永久锁死鼠标 / 触控笔（beginAt 成功才锁，600ms 后释放）。详见 `PC-ADAPTATION.md`。

## 未发布 · PC 适配第二十四批 · vx-signature（Pro）（2026-12-23）
- 配套 Pro `vx-signature` 的 canvas 读屏语义：桌面根 `role="group"` 名称 `ariaLabel`（新增可选）→ 有根 `aria-labelledby` 时用调用方名称 → 当前 locale「手写签名 / 手寫簽名 / Signature」，清空 / null 不粘旧 locale；`aria-describedby` 指隐藏说明与空 / 已签笔数·采样点数 / 已禁用 / placeholder / 初始化失败状态，不写 aria-live；disabled 时根 aria-disabled。canvas 始终是 aria-hidden 的视觉 / 指针手写面，不挂 tabindex / role=textbox / slider / button，绘制仍需指针 / 触屏，不造键盘手写 / OCR / 提交。键盘清空 / 撤销 / 导出 / 确认由外层 vx-button 调 expose 方法；原触摸 / 鼠标笔迹、笔宽笔色底色重放、CSS×dpr 导出、error 回调与 600 / legacy 收回都不改。新增三语 `vx.signature.*`、`pages/demo/pc-signature/pc-signature`、probe 第 54 节与 smoke（13 组）。
- 第二十四批复核补缺（本会话，第二十三批）：vx-chart 的截断摘要与 locale 占位符单次替换；vx-msg 的插槽文案变更与 focusout；vx-drag-list 的焦点后备 / 手柄 aria-hidden / 键盘守卫；vx-scroll-list 的指针聚焦、splice 接力、嵌套滚动器与动态 describedby token；vx-slide-verify 的 disabled retry、错误 locale / 逗号、legacy 键盘。详见 Pro changelog 与 `PC-ADAPTATION.md`。
- 第二十四批复核补缺（vx-chart AX 子树）：Chrome 的 role=img 不会隐藏内部可见标签（修复前 image 子树 83 个节点，ariaSnapshot 会把 name 与可见标签拼在一起）。PC 下四种 vx-charts 渲染器把图例 / 刻度 / 空态 / 提示层等视觉内容整层 aria-hidden（legacy / 600 不挂，role=img / aria-label / aria-description 原样）；Chrome AX 的 image 子树降到 2 个节点。smoke-pc-chart 加 1 组到 18。

## 未发布 · PC 适配第二十四批 · vx-waterfall（Pro）（2026-12-23）
- 配套 Pro `vx-waterfall` 的 PC 卡片入口：桌面下根 `role="group"`（`ariaLabel` → 根节点原 aria-label → 有 aria-labelledby 时不用默认 → 本地化「瀑布流」；清空 / null 不粘旧 locale）。`clickable` 时每张卡有一个覆盖整卡、`pointer-events:none` 的透明 `role="button"` 代理（与内容同级、不包默认 / extra 插槽，所以没有 button 套 button）；鼠标点击走卡片 root 的 `@click.stop`，Enter / Space / 读屏 click 走同一个 `click(item, index)`，忽略 repeat / isComposing / 组合键。名称 `item.ariaLabel` →（默认插槽时）可见插槽文案 → 标题 / 说明 /「价格」/「原价」/ meta / tag / 图片说明（新增 `item.alt` → 本地化「商品图片」）；重复文案只念一次、长标题保留全文、全空回退「第 N 张卡片，共 M 张」。可点默认卡片的正文 / tag / 内置图片 `aria-hidden`；extra 与默认插槽保留自己的语义与 Tab；内部 img alt 在 load 后补。disabled 保留 role + vx-pc-focusable 但 aria-disabled + tabindex=-1；clickable=false 不渲染代理。动态 items / 列数 / 宽度 / balance 重排 / refresh() 后焦点按 item 身份接回新入口（extra / 插槽内控制按卡内序）；删除 / 禁用 / clickable 关闭按旧平铺位置之后 → 之前接续，再退文档下一站。不改 balance / flow、列宽、ratio 预留、卡片样式与 aspectFill 裁剪，不冒充 list / listitem。600 / legacy 收回全部 PC 属性与 alt。新增可选组件 `ariaLabel`、`item.alt`、`item.ariaLabel` 与三语 `vx.waterfall.{label,separator,price,originalPrice,image,item}`；新增演示页 / probe 第 55 节 / `smoke-pc-waterfall.mjs`（19 组）。详见 Pro changelog。
- 第二十四批复核补缺（第二十三批 `vx-msg`）：`pcOnFocusOut` 同步清 `pcFocusMemory` 会打断「获焦动作被 v-if 清空后焦点接续到剩余动作」；改为延后判断节点是否仍连接，再决定清记忆还是让 pcRescueFocus 接续；空默认插槽也在 PC 下回退 title / description（插槽节点保持挂载以便文案恢复后可观察）。`smoke-pc-msg.mjs` 复核通过（18 组）。

## 未发布 · PC 适配第二十四批 · vx-image-cropper（Pro）（2026-12-23）
- 配套 Pro `vx-image-cropper` 的 PC 键盘 / 状态语义：桌面裁剪区 root `role="group"` + 唯一 Tab 停靠点（`tabindex=0` + `vx-pc-focusable`，canvas `aria-hidden`），名称 `ariaLabel` → 根节点原 aria-label → 本地化「图片裁剪」，`aria-describedby` 指向方向键说明 + 隐藏当前值（缩放 / 范围 / 旋转 / 偏移）。方向键平移 10px / Shift 40px，`+` / `-` 1.1 倍、PageUp / PageDown 1.25 倍，Home / End 到 minScale / maxScale；键盘走原 engine.pan / zoomBy / zoomTo → paint → commitChange，不伪造鼠标事件，拖拽松手才发 change，边界不发 change 并由 polite status 播报。disabled / 空 src / 加载中 / 坏地址保留名称说明但 tabindex=-1 + aria-disabled，恢复后回 tabindex=0；无内建确认 / 取消 / 导出按钮，不伪造 Enter / Esc；600 / legacy 收回属性并交焦点下一站。新增可选 `ariaLabel` 与三语 `vx.imageCropper.{label,hint,value,disabled,boundary}`。新增演示页、probe 第 53 节与 `scripts/smoke-pc-image-cropper.mjs`（19 组）；详见 Pro changelog。

## 未发布 · PC 适配第二十四批 · vx-divide-list（Pro）（2026-12-23）
- 配套 Pro `vx-divide-list` 的 PC 语义：每个可点格子是覆盖整格的透明 `role=button` 代理（和内容同级、pointer-events:none、不包插槽）；名称按 value → label → 显示中的角标拼（0 / 长数字照读、有 image 时 value 被替换就不读、空段不补分隔符、全空回退本地化项名、`item.ariaLabel` 可覆盖）；dot → badgeText → 计数封顶按显示文本并入；内置 value / label / 图片 / 角标 / 分隔线在可点格 aria-hidden，默认插槽用 aria-labelledby 引可见内容。根 role=group 命名 `ariaLabel` → 根节点原 aria-label → aria-labelledby 优先 → 本地化「分隔列表」；clickable=false 不成为控件，disabled 保留 role + vx-pc-focusable 但 aria-disabled + tabindex=-1；Enter / Space 走原 click 并忽略 repeat / isComposing；动态禁用 / clickable 关闭 / 删空获焦格接续焦点，items 增删 / 重排 / relabel / 多实例 / locale / 600 往返对账。三语 `vx.divideList.{label,item,badge,dot}`，新增可选 `ariaLabel` / `item.ariaLabel`。
- 新增 `pages/demo/pc-divide-list/pc-divide-list.uvue`、pages.json 路由、probe 第 51 节与 `scripts/smoke-pc-divide-list.mjs`（16 组）。

## 未发布 · PC 适配第二十三批 · vx-chart（Pro）（2026-12-23）
- 配套 Pro `vx-chart` 的 PC 可访问摘要：根仍 `role="img"`，`aria-label` 取 `ariaLabel` → 旧 `label` → 本地化分支名；PC 下补 `aria-description` 自动摘要（系列、分类 / 扇区 / 指标、极值 / 范围、缺失与上限），`summary` 可覆盖；空 / null 回「无有效数据。」，动态 type / 数据 / locale 对账。没有新增 tabindex / 键盘选择 / 假数据点 DOM；指针 select / clear 与渲染不变；legacy / 600 只收回新增摘要。新增三语文案与 `scripts/smoke-pc-chart.mjs`（16 组）。详见 Pro changelog。
- 第二十三批复核补缺（第二十二批）：`vx-image` 同实例 @click 切换改用 `onClick` prop 并支持 600 / legacy 焦点交接；`vx-rich-text` 补 Shift 修饰键、跨 `<br>` 链接合并与 legacy 交接；`vx-tips` 接入 legacy 焦点交接；`vx-guide` / `vx-video` 的栈顶隔离、动态移除焦点、空 steps 保护窗、cover aria-hidden、根外全屏焦点等修复详见 `PC-ADAPTATION.md`。

## 未发布 · PC 适配第二十三批 · vx-scroll-list（Pro）（2026-12-23）
- 配套 Pro `vx-scroll-list` 的横向滚动 PC 语义：可翻页时根 `role="region"`（ariaLabel → 根原 aria-label → 有 aria-labelledby 时不用默认 → 本地化「横向滚动列表」）、`aria-orientation="horizontal"`、`aria-describedby` 指向视觉隐藏的「第 N 页，共 M 页」；指示器纯视觉 `aria-hidden`。只有 pageCount>1 时单一 Tab 停靠点（tabindex=0 + vx-pc-focusable；Chrome 自动可聚焦的 uni-h5 内部滚动 div 写 tabindex=-1），←→ 一张卡 / PageUp·PageDown 一页 / Home·End 首尾，忽略 repeat / isComposing / 修饰键，不挂滚轮监听不锁页；动态 items 夹 scrollLeft 并重算页 / 圆点 / 隐藏读数（含末页变非末页）、viewport 重测、initialIndex 首帧、scrollToIndex 夹取；空数组 / 单页 / 获焦根收回接下一站；ariaLabel 清空 / null / locale 不粘旧值；600 / legacy 收回。详细指标与演示、smoke 见 Pro changelog。
- 第二十三批复核补缺（第二十二批 `vx-tips`）：opener 变 disabled / display:none / inert 时 `focus()` 静默失败且不再试 fallback → 新增 `pcTryFocus` 验证可聚焦性和 activeElement，失败改试文档顺序 fallback；`closable` 动态 true→false 删除获焦关闭叉时也接回 opener / 下一站。`smoke-pc-tips.mjs` 现在 21 组。
- 第二十三批复核补缺（第二十二批 `vx-guide` / `vx-video`）：guide 栈顶切换与归还 opener 同拍时把焦点送进下层气泡会抢走归还 → `pcFocusBubbleSoon` 延后一拍确认仍丢失才接收；video 错误态外部改 src 为有效地址 / 空串时焦点从重试 button 接回新 center 或文档顺序下一站，空白 title 的名称回退当前 locale。详见 Pro changelog 与其 smoke。

## 未发布 · PC 适配第二十三批 · vx-slide-verify（Pro）（2026-12-23）
- 配套 Pro `vx-slide-verify` 的滑块语义：桌面下整区命名 `role="group"`（`ariaLabel` → 本地化「滑块拼图验证」；清空 / null 不粘旧 locale），`aria-describedby` 指 hint + 方向键说明与隐藏的 `role="status"` / `aria-live="polite"` / `aria-atomic` 状态；手柄是真 `role="slider"`，aria-valuemin / max / now / text 用实测可移动像素（与 `tolerance` 同 CSS px 口径，不泄露随机缺口坐标）。方向键 4px / Shift 16px / Home / End 只移动，Enter / Space 才沿原 `release()` / `settle()` 校验，Esc 复位；忽略 repeat / isComposing / 组合修饰键。loading / verifying / 成功锁定 / 失败等待时 aria-disabled + tabindex=-1 但焦点保留，复位或加载成功恢复；成功只抛一次 success。icon-only 刷新与错误层重试是本地化命名的 button（Enter / Space 走原 refresh 出口），刷新 / 重试后按边界接回滑块或重试按钮；disabled 保留 vx-pc-focusable；canvas / 图标 PC 下 aria-hidden，不编造 alt；修掉失败后 `loadedSrc` 不清导致改回旧 src 停在错误层。legacy / 600 保留原 Web slider 语义并收回新增 ARIA。新增三语文案 `vx.slideVerify.{label,instructions,value,ready,verifying,disabled,refreshLabel,retryLabel}`。
- 新增 `pages/demo/pc-slide-verify/pc-slide-verify.uvue`、pages.json 路由、probe 第 49 节与 `scripts/smoke-pc-slide-verify.mjs`（17 组）；API 增加 `ariaLabel` 与 PC 键盘 / 读屏一节。
- 第二十三批复核补缺（第二十二批 `vx-rich-text` / `vx-image`）：`copyable` 切 false 删掉获焦复制按钮、`@click` 监听增删 / `v-if` / keyed 重建移除获焦图片时，焦点不再掉 body。更新前记文档 Tab 下标，丢失后接同下标下一站（新节点可聚焦就回新节点）；smoke 各补断言，现 `smoke-pc-rich-text.mjs` 15 组、`smoke-pc-image.mjs` 21 组，`vx-video` 动态 overlay 也补了同类接续。
- 第二十三批 vx-slide-verify iOS：以 `pages/demo/pc-slide-verify/pc-slide-verify` 为入口纯 CLI 蒸汽模式全量编译 149 个页面成功并启动到该页（10:30:23.294 编译成功、10:30:26.802 app launched；当前工程 149 页，pages.json 150 条 path 中 pc-interaction 是 #ifdef WEB，iOS 实际 149 页）。先前两次 `--compile true` 后启动段「已停止运行...」，等 2 秒改用纯 CLI launch 成功。日志仅既有 display:block ERROR；只确认编译启动，不代表 iOS 交互回归。

## 未发布 · PC 适配第二十三批 · vx-drag-list（Pro）（2026-12-23）
- 配套 Pro `vx-drag-list` 的键盘 / 读屏重排：桌面下是可排序的 `role="list"`（不是 listbox，没有 aria-selected / aria-activedescendant），每行 `role="listitem"` + `aria-posinset` / `aria-setsize`，名称在可见插槽文案后拼隐藏的「第 N 项，共 M 项」；根名 `ariaLabel` → 根节点原 aria-label → 本地化「可排序列表」（不可拖时「列表」），清空 / null 不粘旧 locale。可拖行是独立 Tab 停靠点 + `vx-pc-focusable` + `aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown"` + 共用 describedby 提示；`disabledIndexes` 行 `aria-disabled=true` + `tabindex=-1` 且保留焦点环类、不挂快捷键 / 提示。Alt+↑ / ↓ 一步重排，只认行本身目标，忽略 repeat / isComposing / 组合修饰键；普通方向键 / 文本选择 / 插槽输入不劫持。crossGroup 边界与指针 targetAt 一致；成功一步各抛一次 drag-end / change（无 drag-start），边界 no-op。唯一隐藏 status + polite + atomic live 播报新位置；焦点按 item 身份跟原行，删 / 禁用接原槽位后→前的可移动行，插槽控件 / 列表外焦点不抢。`draggable=false` / `disabled` 无 tabindex / 快捷键 / 提示 / 假操作（disabled 根 aria-disabled=true）；600 / legacy 收回，显式 ariaLabel 仍写回。指针长按 / 自动滚 / placeholder / 手柄 / change 参数不变；另补 Web mouseup 同步 click 绕过透明守卫的 capture 拦截。新增三语文案 `vx.dragList.label` / `plainLabel` / `item` / `hint` / `moved` / `boundary`，并补 API 的 PC 交互一节。
- 新增 `pages/demo/pc-drag-list/pc-drag-list.uvue`、pages.json 路由、probe 第 47 节与 `scripts/smoke-pc-drag-list.mjs`（14 组）。
- 第二十三批复核补缺：`smoke-pc-tips.mjs` 自动关闭 900ms 下界从显示点击那一刻计时（之前从断言块开始，慢机/并行会被前面的 ariaSnapshot 消耗掉而误报），断言（当前脚本 21 组）不变。
- 全量回归：45 个 PC smoke 脚本 / 673 组断言全部通过（含本轮 vx-drag-list 14 组与并行复核的新批）；两库 `git diff --check` 干净。
- 第二十三批 vx-drag-list iOS：以 `pages/demo/pc-drag-list/pc-drag-list` 为入口用蒸汽模式纯 CLI `--compile true` 全量编译，`当前工程149个页面`（pages.json 150 条 path 中 pc-interaction 是 #ifdef WEB，iOS 实际 149 页；本会话 +1，同批并行 vx-chart / vx-msg / vx-scroll-list / vx-slide-verify +4），10:16:23 开始、10:16:40「项目 vaporix-ui-pro 编译成功」。日志里只有既有 pages/probe/video-component-probe.uvue 的 display:block 两处 ERROR，无 vx-drag-list / pc-drag-list 新错误。UI 模式 `cli launch app-ios --ui` 本轮多次返回「未能在 HBuilderX 界面中启动运行」，故只确认全量编译与页数，没有确认启动到该页，不代表 iOS 交互 / 触摸回归。

## 未发布 · PC 适配第二十三批 · vx-msg（Pro）（2026-12-23）
- 配套 Pro `vx-msg` 的 PC 语义：静态结果 / 空状态展示，不是 live region 也不是 dialog——不加 status / alert / aria-live / aria-modal / tabindex，也不把整块做成 button。只有可读文案时才挂 `role="group"`（不是 landmark）：`aria-labelledby` 取 title，否则 description → 默认插槽文案 → extra 文案；title 存在时 description 走 `aria-describedby`；全空不挂 role。内建图标圆字形 `aria-hidden`，icon / 默认 / extra 插槽不隐藏。primaryText / secondaryText 沿用 `vx-button` 的文本名称、Enter / Space、loading / disabled → aria-disabled + tabindex=-1 + 保留 `vx-pc-focusable`，不重复 aria-label、不包第二层 button；获焦动作被禁用 / loading / 清空后焦点按下标接续同组可用动作，没有就交文档下一站。title / description / type / icon / iconVariant / showIcon / size / 外部 loading·disabled 动态对账，null 按空串；600 / legacy 收回 role / aria-* / glyph `aria-hidden`，1440 恢复；fill / 版式 / 动画不变，无新 prop / locale。
- 新增 `pages/demo/pc-msg/pc-msg.uvue`、pages.json 路由、probe 第 50 节与 `scripts/smoke-pc-msg.mjs`（16 组）。
- 复核补缺（第二十二批 `vx-video`）：宽屏 ↔ legacy 切换时中心 button 与 v1 播放图标互替，收回 tabindex 会把焦点掉到 body。补同步 watch 记下根内焦点、下一拍确认真的丢失后先接同一只视频的对应入口，再退文档顺序根外下一站；`smoke-pc-video.mjs` 现 21 组。同步改正 Pro / 免费 README 里 vx-image-group 空 src / 坏图占位的旧口径。
- 第二十三批 vx-msg iOS：以 `pages/demo/pc-msg/pc-msg` 为入口用蒸汽模式全量编译 149 个页面成功并启动到该页（10:12:41 开始、`当前工程149个页面`、10:13:00.238 编译成功、10:13:04.408 进入页面；pages.json 150 条 path、iOS 149 页；同批并行 pc-chart / pc-drag-list / pc-scroll-list / pc-slide-verify 与本会话 pc-msg 共 +5）。不是 iOS 交互 / 触摸回归。

## 未发布 · PC 适配第二十二批 · vx-guide（Pro）（2026-12-23）
- 配套 Pro `vx-guide` 的 PC 语义：遮罩上的非模态 dialog（`role="dialog"` / `tabindex="-1"`，不写 `aria-modal`、不做 JS Tab 圈定）。`title` 用 `aria-labelledby`，`aria-describedby` 关联正文 + 隐藏的三语 `vx.guide.stepIndex` 读数；无标题回退正文、全空回退 `vx.guide.label`。背景 `inert` + `aria-hidden` 仅隔离遮罩覆盖区，高亮目标与气泡路径保留；遮罩 / 描边只 `aria-hidden`，保持可点。打开 / 切步焦点进气泡；上一页 / 下一页 / 完成沿用 `vx-button`，仅仍是 view 的跳过补按钮语义；Esc 在共享层栈栈顶等同 skip；关闭按边界归还焦点。动态 steps / current / 标题 / locale、空数组、重复或缺失 target、多实例层栈、600 / legacy 均对账；几何 / z-index / 动画 / 滚动锁 / 事件不变。
- 新增 `pages/demo/pc-guide/pc-guide`、pages.json 路由、probe 第 44 节与 `scripts/smoke-pc-guide.mjs`（20 组）。
- 第二十二批复核补缺（第二十一批 `vx-swiper`）：焦点位于默认插槽控件时，换屏把旧屏设 `inert` 会让焦点落到 `body`；同步 watch 记录屏内焦点，post 对账接回根停靠点。`smoke-pc-swiper.mjs` 现 21 组。

## 未发布 · PC 适配第二十二批 · 公共焦点回收（vx-video 复核）
- 新增 `vxUsePcLegacyFocusHandOff(owner)`（`libs/focus.ts`）：宽屏 → legacy / 600 收回 tabindex 时，若切换前焦点还在 root 内，下一拍确认焦点真的落到 body，再按文档顺序交给根外的下一个可聚焦元素（没有就上一个）；用户已移走焦点时不抢。已接入 `vx-list-cell` / `vx-image-group` / `vx-swiper`，`smoke-pc-list-cell.mjs` 600 组内补断言。
- 同批复核：`vx-swiper` 空 items 的桌面分支不再把显式 ariaLabel 写回无角色 root；`smoke-pc-circular-progress.mjs` 的等待从 networkidle 改为 domcontentloaded + 11 个 progressbar；`vx-circular-progress` 默认插槽列视觉内容边界（桌面 aria-hidden，不放可聚焦控件）。

## 未发布 · PC 适配第二十二批 · vx-tips（2026-12-23）
- `vx-tips`：第二十二批把消息提示定为非模态短暂浮层：不补 `role="dialog"` / `aria-modal` / 焦点陷阱 / 自动聚焦，根节点无 tabindex / 焦点环。text 模式把视觉 `.vx-tips__text` 与图标 `aria-hidden`，唯一视觉隐藏 `.vx-tips__live`（先插空节点，下一拍写文案）承担播报：default / primary / success / info → `role="status"` + `aria-live="polite"`，warning / danger → `role="alert"` + `aria-live="assertive"`，`aria-atomic="true"`；不设 aria-label（空 text 留空）。重复 show / `open()` / 改 text·type 走「清空 → 下一拍写回」可重播；position / duration 不重播；自动关闭 / `close()` / 点整条盒 / 外部 show=false / 卸载只清理 live，不多抛 close。
- 默认插槽不能 aria-hidden（链接 / 按钮要保留语义）：不渲染隐藏 live，改为在 `.vx-tips__content` 上挂同套 live 语义。`closable` 时关闭叉是独立 `role="button"` + `tabindex="0"` + `vx-pc-focusable`，名称「关闭提示 / 關閉提示 / Close tip」+ 当前 text（locale 即时更新）；Enter / Space 走同一个 `close()` 出口并忽略 repeat / isComposing；整条 box 不挂 button，原盒点击关闭保留；Tab 能进能出、不设循环。桌面显示且 closable 时在共享浮层层栈领 token，Esc 只在栈顶响应并与 vx-popup / vx-modal / vx-select 共用；非 closable 不占栈、不拦 Esc。关闭（含自动 / 卸载）时若焦点在提示内或丢失，下一拍归还打开者，否则按文档顺序下一个 / 上一个可聚焦元素；用户移走不抢；关闭后可重开。
- `duration=0` 常驻、自动关闭、外部 show 写入、动态 text / type / position / duration、再 show、重复 `open()`、多实例（各自 live / 计时 / token）、空 text、null / 非字符串 prop（text / color / bgColor / maxWidth / icon）与 600 / legacy 全收回（role / aria / aria-hidden / live / tabindex / 焦点环类）。z-index / 动画 / 贴边 / safe area / offset / maxWidth / pointer-events 原样，无遮罩、不锁滚动。与 toast 的隐藏 live、countdown 的 `aria-live="off"` 不共用节点也不互相改写。新增三语 `vx.tips.close` 与 API 的 PC 交互一节。
- 新增 `pages/demo/pc-tips/pc-tips`、pages.json 路由、probe 第 42 节与 `scripts/smoke-pc-tips.mjs`（19 组）。
- 第二十一批复核补缺（本会话）：`vx-list-cell` 条件 slot 消失 / 出现时 ARIA 不重算（slot presence 改实时读，action aria-labelledby 与 extra 替换 value 正确）；动态禁用 / 批量删除后预选焦点目标失效会落到 aria-disabled / body（下一拍复验可聚焦性并按当前 DOM 重扫）；`vx-image-group` 同批 `items=[]` + `clickable=false` 时 root==null 分支到不了、焦点丢失（先处理卸载再接 clickable 分支），并改正文档里「空 src / 坏图占位不成为 button」与实现 / smoke 相反的口径；`vx-count-to` 非字符串 `color` 的 `.trim()` 抛错与 `|value| ≥ 1e21` 千分位插成 `1e,+21` 已修，smoke 加 1e21 回归（15 组不变）。

## 未发布 · PC 适配第二十二批 · vx-image（2026-12-23）
- `vx-image`：图片底座没有 clickable / disabled（click 一直可抛），PC 下只有调用方实际绑定 `@click` 的实例才成为入口：根 `role="button"` + `tabindex="0"` + `vx-pc-focusable`（单一 Tab 停靠点），名称 `alt` → `ariaLabel` → 本地化「图片」（新增 `vx.image.label`），Enter / Space 走原 `emit('click')` 并忽略 repeat / isComposing；未绑定 `@click` 的静态图保持展示态，不生成 button / Tab。新增可选 `alt` / `ariaLabel`：内部 img alt 只放显式说明（都没有时写空串当装饰，不用 URL / 文件名），uni-h5 的 img 在 load 后才插入、`@load` 后再对账；占位图标 aria-hidden，交互态 loading / error 用 aria-description 说明（`errorText` → 本地化「图片加载失败」），失败态可见文字仅交互时 aria-hidden。动态 src / alt / ariaLabel / locale、空 src（不抛 error）/ 坏地址（只抛一次 error）、多实例、keyed 重建、`@click` 监听切换、600 / legacy 收回后再恢复都对账；不改 load / error / click 出口与参数、原生长按 / 缩放、mode / object-fit、width / height / ratio / radius / lazyLoad / placeholder / fade；无插槽 / preview / clickable / disabled。满幅图片盖住 outline 时由 `.vx-image__focus`（3px 内收 / 2px / currentColor）补焦点环。
- 新增可选 `alt` / `ariaLabel` prop 与三语 `vx.image.label` 文案；新增 `pages/demo/pc-image/pc-image`、pages.json 路由、probe 第 43 节与 `scripts/smoke-pc-image.mjs`（19 组）。
- 复核补：`smoke-pc-calendar.mjs` 的日期断言把「今天」写死为运行日 2026-12-22，跨日会失败；在页面脚本前只替换 `Date` 固定到该日（不用 page.clock，避免 performance 资源条目被隐去导致 locale.ts 动态导入找不到 URL）。`vx-swiper` 通过新的 `alt` prop 把滑块的 alt 回退顺序传进 vx-image，避免 vx-image 给静态图写空 alt 时覆盖滑块的 img alt（smoke-pc-swiper 的 alt 断言保持通过）。

## 未发布 · PC 适配第二十一批 · vx-circular-progress（Pro）（2026-12-22）
- 配套 Pro `vx-circular-progress` 的只读 progressbar 语义：桌面下根节点 `role="progressbar"`，aria-valuemin=0 / max=100 / 收敛后的 aria-valuenow / aria-valuetext；名称 `ariaLabel` → 根节点原 aria-label → `text` → 本地化「进度」，清空 / null 不粘旧值。不进 Tab、无焦点环、不做假 slider；中心数值与默认插槽桌面下 aria-hidden，不与 valuetext 读两遍。text 非空覆盖 aria-valuetext（与 vx-progress 对齐），showText=false 仍保留 ARIA 数值 / 文本；半圆、自定义 width / direction、动态 size / color 不动语义；600 / legacy 只收回语义，legacy 显式 ariaLabel 仍写回。
- 新增可选 `ariaLabel` prop 与 `vx.circularProgress.label` 三语文案；新增 `pages/demo/pc-circular-progress/pc-circular-progress`、pages.json 路由、probe 第 36 节与 `scripts/smoke-pc-circular-progress.mjs`（17 组）。
- 第二十一批复核补缺：`vx-color-picker` 的 `pcRemoveDescribedBy` 同值写入会自激 MutationObserver 无限微任务，值未变直接 return（smoke 20 → 21）；`vx-bubble-popup` 600 / legacy 打开后加宽到桌面补记 opener 并送焦点进菜单（smoke 25 → 26）；`vx-gallery` 非字符串 description 的 `.trim()` 抛错改用 pcTextOf。
- 加入 pc-circular-progress 后以该页为入口全量编译 139 个页面成功并启动到 `pages/demo/pc-circular-progress/pc-circular-progress`（21:49:35 编译成功、21:49:38 进入页面；上轮 134 → 139，同批并行 +4、本会话 +1）。截图在 `.qa/pc-flow/39-pc-circular-progress-{top,values,slot,locale-en,600}.png`。

## 未发布 · PC 适配第二十一批 · vx-image-group（2026-12-22）
- `vx-image-group`：桌面下整组 `role="group"`（名称 `ariaLabel` → 根节点原 `aria-label` → 本地化「图片组」），`clickable` 的每张缩略图是独立 Tab 停靠点的 `role="button"`，名称 `item.alt` → `item.ariaLabel` → 本地化「第 N 张图片，共 M 张」，Enter / Space 走原 `click(index, item)` 并忽略 `repeat` / `isComposing`；`img` alt 只放显式说明（uni-h5 图片 load 后才插入内部 img，`@load` 再对账，没有说明时留空不把 URL 当名称）。静态组 / 空 src / 坏图占位不成为 button，占位图标 `aria-hidden`；重复 src、空 id 各占独立停靠点；坏地址只抛一次 error。动态删获焦图接同下标下一张、清空 items 卸根并把焦点交下一站；clickable / size / shape / direction / offset / wrap / ring 动态与 keyed 重建、locale / null 对账；满幅图片会盖住内收 outline，可点 tile 内补 `:focus-visible` 才显示的 `.vx-image-group__focus` 同值覆盖环（3px / 2px / currentColor）。legacy / 600 收回 role / tabindex / alt / focus class。新增可选 `item.alt` / `item.ariaLabel` 与 `ariaLabel` prop、`vx.imageGroup.label` / `item` 三语文案。无 disabled / loading / 最大数量，不改 click / error 参数。
- 新增 `pages/demo/pc-image-group/pc-image-group`、pages.json 路由、probe 第 40 节与 `scripts/smoke-pc-image-group.mjs`（17 组）；`items` / 单项 / ringColor 的 null 保护也在组件里收口。

## 未发布 · PC 适配第二十一批 · vx-list-cell（2026-12-22）
- `vx-list-cell`：桌面下可点击行由覆盖整行的透明 `role="button"` 代理进入单一 Tab 停靠点（与内容同级、不包插槽、`pointer-events:none`；鼠标仍走 root `@click.stop`），Enter / Space 与点击同出口并忽略 `repeat` / `isComposing`；名称由 title / description / value 组成，`ariaLabel` 覆盖 / 清空 / null 回退不粘旧 locale，默认插槽用 `aria-labelledby` 引用可见内容，空内容回退本地化「列表项 / 列表項 / List item」；可点行的 title / description / value 与内置箭头 `aria-hidden`；`clickable=false` 不渲染代理；`disabled` 保留 role + `vx-pc-focusable` 但 `aria-disabled` + `tabindex=-1`、不抛 click；动态 disabled / clickable=false / 删除获焦行按 DOM 顺序接续焦点；动态 title / locale / 多实例 / keyed 重排 / 600 回退对账。不做列表级 roving，`v-for` 重排不承诺保留被移动节点的 DOM 焦点；`title` / `description` / `value` / `ariaLabel` 传 null 不再 `.length` 抛错。
- 新增可选 `ariaLabel` prop 与 `vx.listCell.label` 三语文案；新增 `pages/demo/pc-list-cell/pc-list-cell`、pages.json 路由、probe 第 37 节与 `scripts/smoke-pc-list-cell.mjs`（17 组）。
- 第二十批复核：重跑 vx-data-checkbox / vx-toast / vx-gallery / vx-bubble-popup / vx-datetime 五套 smoke（当前 20 + 13 + 20 + 26 + 15 = 94 组）全部通过。`vx-gallery` 发现 `items` 传 null / 非数组时模板 / watch / PC 状态直接读 `.length` 打崩、`show=true` 且无图时选择器测量也会打崩：统一收成 `itemList`（null → []），`measure` 加空列表守卫；demo 加 `items → null` 按钮，smoke 当前 20 组（含并行复核加的一组）。

## 未发布 · PC 适配第二十批 · vx-datetime（2026-12-22）
- `vx-datetime`：继续用 vx-popup 底座（遮罩 / 进出场 / 层栈 token / 栈顶 Esc 不另领 token，也不切 vx-popup 的 dialog 模式），面板自己补 `role="dialog"` / `aria-modal="true"` / 名称 `ariaLabel` → `title` → 本地化「日期时间选择」、`aria-describedby` 指向隐藏的 `.vx-datetime__status`（`role="status"` / `aria-live="polite"` / `aria-atomic`，文本是 `vx.datetime.value` + 当前草稿按 `format` 拼出的可读值）。每列是本地化命名的 `listbox`（年 / 月 / 日 / 时 / 分 / 秒），当前行 `option` + `aria-selected`，列上 `aria-activedescendant`；↑↓ 步进、Home / End、←→ 换列不循环、Enter 确认、Esc 取消；Tab 取消 → 各列 → 确定循环，打开进第一列、关闭归还入口，mode 切换等动态列重建后按列下标接回（越界夹最后一列，无列退取消）；背景祖先兄弟 `inert` + `aria-hidden`，遮罩保留可点。候选由 startYear / endYear、minuteStep / secondStep、当月天数与闰年直接生成（越界年份 / 步长外刻度 / 当月没有的天不生成，没有 disabled option）；动态 startYear / endYear / 步长 / mode、空值 / 未知值 / 外部 v-model、locale / 600 回退都对账。滚轮 / 惯性 / 遮罩 / confirm / cancel / v-model 不改。
- 新增可选 `ariaLabel` prop 与 `vx.datetime.label` / `value` / `column.*` 三语文案；新增 `pages/demo/pc-datetime/pc-datetime`（Pro 工程）、pages.json 路由、probe 第 35 节与 `scripts/smoke-pc-datetime.mjs`（15 组）。
- 第二十批复核补缺：`vx-rolling-news` 的 `ariaLabel` 新 prop 在 legacy 仍按旧 attrs 写回根节点并宽屏收回；`vx-countdown` 英文 showMilliseconds 的 1.0 秒改 other（只整数 1 用单数），四个颜色 prop 传 null 不再 `.length` 抛错，watchEffect 在读 root 前读 `pcTimerText` 以订阅逐帧；`vx-code-input` 的 length / keyboard / uppercase watcher 改从权威 rawValue 重算；`vx-form-item` 的 aria-labelledby / describedby 按 token 合并；`vx-color-picker` 的 HEX 错误描述按 token 增删、重复方向键先 preventDefault 再忽略移动；`vx-calendar` 补月份标题 aria-live、修饰键保护、边界 preventDefault + stopPropagation、整月全禁用弹层焦点退关闭叉、动态换月 / 确定禁用掉焦接回、watchEffect 依赖前置。
- 加入 pc-datetime 后以该页为入口全量编译 135 个页面成功并启动到 `pages/demo/pc-datetime/pc-datetime`（同批并行的 bubble-popup / data-checkbox / toast / gallery 与 pc-datetime 共 +5，本会话 +1）。

## 未发布 · PC 适配第二十批 · vx-bubble-popup（2026-12-22）
- `vx-bubble-popup`：桌面下 `items` 作为动作菜单：菜单容器 `role="menu"` + `aria-label`（新增可选 `ariaLabel` → 本地化「操作菜单」）+ `aria-orientation="vertical"`，每项 `role="menuitem"`；有 `selected` 时整列 `menuitemcheckbox` + `aria-checked`（不写 `aria-pressed`，不做单选互斥）；`disabled` 项 `aria-disabled=true` + `tabindex=-1`，上下键环绕跳过禁用、Home / End，单一 roving Tab 停靠点，Enter / Space 走原 `select`，Esc 走共享层栈（只关栈顶，忽略 repeat / isComposing）并抛 `close`。打开时等测量可见后焦点进第一个可用项（外部 `v-model:show` 且焦点在外不抢）；关闭后只有焦点还在本实例或丢失时归锚点，Tab 离开 / catcher 收起不抢。`content` / `extra` 不是 dialog 也不是菜单：PC 只给 panel 命名 `role="group"`（`ariaLabel` → 本地化「气泡内容」），无 tabindex / trap，插槽里的 vx-button / vx-input 保留自己的语义。动态 selected / disabled / items 增删 / 清空 / 恢复后角色、roving 与焦点接续；多气泡层栈、placement / align 动态与溢出、zIndex / 遮罩 / 原定位与 600 回退对账；`ariaLabel` 清空 / null 回退不粘旧 locale，legacy / inline 仍写回根节点 `aria-label`。未改宽度 / 高度 / padding / 定位。
- 新增三语文案 `vx.bubblePopup.menu` / `vx.bubblePopup.content` 与可选 `ariaLabel` prop；新增 `pages/demo/pc-bubble-popup/pc-bubble-popup`、pages.json 路由、probe 第 31 节与 `scripts/smoke-pc-bubble-popup.mjs`（25 组）。
- 复核补：`vx-rolling-news` 在 clickable=true→false 只卸掉代理时，原焦点接续会跳过仍在 root 内的 prefix / suffix 可聚焦控件，落到 root 之后的元素；改为按原 DOM 位置接续（items 清空时 root 整体卸载仍跳过），并加 `pc-roll-nested-clickable` 演示开关；`smoke-pc-rolling-news.mjs` 11 → 12 组。

## 未发布 · PC 适配第二十批 · vx-toast（2026-12-22）
- `vx-toast`：非模态短暂提示的 PC 语义——不补 dialog / aria-modal / 焦点陷阱，无 tabindex / 焦点环、不抢焦点；桌面下 `.vx-toast` 整层 pointer-events:none、只有提示盒接指针（点击盒走原 onTap→close，页面其它交互不被阻塞）。可见盒子与图标 / 图片 aria-hidden，唯一隐藏 live region：default / primary / success / info → role=status + aria-live=polite，warning / danger → role=alert + aria-live=assertive，aria-atomic=true；不设 aria-label（名称来自 text，无旧 locale）。空 live region 先插入、下一拍写文案；重复 show / open() / 动态 text / type 清空后再写回（同一句重播一次）；duration 自动关 / 0 常驻 / 点击盒 / close() / 外部 show=false / v-if 卸载均清 live；多实例各自 live 互不覆盖；长文本在 maxWidth 内换行；legacy / 600 收回 vx-toast--pc 类、aria-hidden、role / aria-live 与 live region。
- 新增 `pages/demo/pc-toast/pc-toast`、pages.json 路由、probe 第 32 节与 `scripts/smoke-pc-toast.mjs`（13 组）：status / alert 映射与 Chrome AX live / atomic、自动关闭计时、常驻 + 点击盒 + close()、动态 text / type / show 与重复 open() 播报日志、多实例、真实指针点击 / 键入 / 焦点 / Tab 不被阻塞、长文本换行、图片·图标 aria-hidden、600 回退与 1440 恢复、v-if 卸载停表、repeat / IME 不误关，0 pageerror。
- 复核补：`vx-form-item` 的字段说明关联改为按 token 合并（以前整串覆盖会吞掉 vx-code-input 的位数 / 已填说明，也会在关闭时误删别的 id）；`vx-code-input` 演示页加入 vx-form-item 用例，smoke 15 → 16 组（错误 message 与 hint 同时保留，清错只撤自己的 token）。
- `vx-toast` 的 text / image / maxWidth / color / bgColor / icon 传 null 或非字符串按空串处理，不再读 .length 抛错。

## 未发布 · PC 适配第十九批 · vx-color-picker（Pro）（2026-12-22）
- 配套 Pro `vx-color-picker`：只按「预设色板 + HEX 输入」的真实能力做 `role="group"`（名称 `ariaLabel` → `label` → 本地化「颜色」）；每个色块是名称含 `#RRGGBB` 的命名 button + `aria-pressed`，桌面组内单一 roving 停靠点（方向键 / Home / End 移焦不选色，Enter / Space 才选）；HEX 输入补本地化 `aria-label`、`aria-invalid`、指向 `invalidText` 的 `aria-describedby`；3 位展开 / 大写归一、空值回车或失焦清空、Enter 忽略 `isComposing` / `repeat`；空 / null / 非数组 `presets` 回内置，非法值过滤、归一化去重；动态 presets / showPresets / showInput / disabled / ariaLabel / locale 后语义与焦点对账；`disabled` 全部移出 Tab 且保留 `vx-pc-focusable`；600 / legacy 回退；不做 SV 色域或 alpha。
- 新增可选 `ariaLabel` prop 与 `vx.colorPicker.input` / `preset` 三语文案；新增 `pages/demo/pc-color-picker/pc-color-picker`、pages.json 路由、probe 第 30 节与 `scripts/smoke-pc-color-picker.mjs`（20 组）。
- 复核发现：uni-h5 在 Enter keyup 抛 confirm 后紧接着 blur，`defineModel` 的 prop 回写晚一拍，同一值会重复抛 `change`；改用本地 committedValue 影子比较消除重复。`vx-input` 的字段 helper 会重写 aria-label / aria-invalid，本组件延后一拍 + MutationObserver 补回输入名称与 aria-describedby；HEX 输入的 Enter 在捕获阶段拦掉 `isComposing` / `repeat`。
- 复核 vx-popup：宽屏 ↔ legacy 往返时焦点若丢到 body，不再用 null 覆盖已记的打开者；重新加宽接管后 Esc 仍归还最初触发项。`smoke-pc-popup.mjs` 24 → 25 组。

## 未发布 · PC 适配第十九批 · vx-code-input（2026-12-22）
- `vx-code-input`（Pro）：仍是盖在视觉格子上的**一个透明原生 input**，键入 / 输入法 / 粘贴 / Backspace / 选区 / Tab 都走它，没有独立格子 input、自绘按键或新增 keydown 拦截（原实现也不设 maxlength，继续由 normalizeValue 截位）。PC 下根节点 `role="group"`，名称 `ariaLabel` → 根节点原 `aria-label` → 本地化「验证码」；原生 input 同名，带 `aria-describedby` 隐藏说明与 `aria-description`（「共 N 位，已填 M 位 · 未填完 / 已填完」，再附密码模式 / 只读 / 已停用 / 输入有误）与 `aria-invalid`；视觉格子和分隔符 `aria-hidden`。只读 / 禁用按原逻辑不渲染 input（不占 Tab），状态写在 group 的 `aria-readonly` / `aria-disabled` 与说明里。动态 length / 外部 model / uppercase / invalid / password / locale / clear / focus 重新对账；legacy / 600 收回 role / aria 与隐藏说明节点，显式 ariaLabel 仍按旧 attrs 透传写回根节点。未改原输入 / 事件 / 清洗 / 焦点逻辑。
- 新增 `vx.codeInput.label` / `hint` / `complete` / `incomplete` / `password` / `readonly` / `disabled` / `invalid` 三语文案；`vx-code-input` 新增可选 `ariaLabel` prop。
- 新增 `pages/demo/pc-code-input/pc-code-input`、pages.json 路由、probe 第 29 节与 `scripts/smoke-pc-code-input.mjs`（15 组）：命名 group + 单原生 input 名称 / 位数 / 已填说明、Chrome AX、单一 Tab 停靠点与焦点格、键入 / complete / change / blur、Backspace 重新完成、clear / focus / blur、密码 / invalid、readonly / disabled、ariaLabel / locale、length / 外部超长 model / uppercase、分组 aria-hidden、原生粘贴、600 回退与 0 pageerror。
- 复核 vx-popup：动态 dialog / closable 由父级改写的往返、首次 show=true 的 dialog、v-if 卸载打开中的 dialog 的隔离清理与重新挂载；补 IME 组合态 / repeat Esc 回归，smoke 17 → 25 组（含并行复核的 inert 后代与延迟焦点归属）。`vxPcFocusableNodes` 跳过 `[inert]` 后代，延迟归还前先复查当前焦点。

## 未发布 · PC 适配第十九批 · vx-rolling-news（2026-12-22）
- `vx-rolling-news`：PC 下当前可见条有一个覆盖整条的透明 `role="button"` 代理（和内容同级、`pointer-events:none`、不包住 prefix / suffix 插槽）；鼠标仍走原来的 hit 层，Enter / Space 走同一个 `click(index, item)`。名称按 `ariaLabel` → 当前条 `text` → `id` → 本地化「第 N 条消息，共 M 条」，locale 切换不粘旧值；可点时视口文字与内置图标 / 箭头 `aria-hidden`，静态展示不隐藏。新增 `disabled`（保留 role / `vx-pc-focusable`，`aria-disabled=true` / `tabindex=-1`，鼠标键盘都不抛 click）与 `ariaLabel`。不加 `aria-live` / `role=status`；动态 items / 重排 / 空列表卸载并接续焦点 / 600 回退恢复都覆盖；`items` 传 null 按空数组处理。
- 新增 `vx.rollingNews.item` 三语文案；新增 `pages/demo/pc-rolling-news/pc-rolling-news`、pages.json 路由、probe 第 27 节与 `scripts/smoke-pc-rolling-news.mjs`（11 组）。
- 复核 vx-popup：外层 dialog 不传 closable、插槽里嵌套带关闭叉的 dialog 时，外层关闭叉 helper 的 target 查找只认自己面板的直接子节点；此前 `querySelector` 会在外层 ariaLabel 变化后的 onUpdated 里拿到内层关闭叉并把它写成 `aria-disabled=true` / `tabindex=-1`。`smoke-pc-popup.mjs` 加嵌套作用域回归（该文件现 25 组）。

## 未发布 · PC 适配第十九批 · vx-countdown（2026-12-22）
- `vx-countdown`：PC 下根节点是只读 `role="timer"` + `aria-live="off"`（不做每秒播报，不进 Tab / 无焦点环，数字盒不单独挂 aria）；`aria-label` 每帧按可见值重算为完整读数，含单位与当前界面语言（简中「剩余时间 16 分钟 7 秒」、繁中、英文单复数），`showMilliseconds` 带十分位；`separator` / `unit` 只改可见缩写。`time` / `show*` 动态变化、start / pause / reset、time 改写按 autoStart 决定停 / 跑、自然 end 归零、卸载清表、legacy / 600 回退收回属性全部对账；未改原计时 / tick / end 逻辑。
- 新增 `vx.countdown.label` 与 `vx.countdown.full.*`（day / hour / minute / second 的 One / Other）三语文案。
- 新增 `pages/demo/pc-countdown/pc-countdown`（Pro 工程）、pages.json 路由、probe 第 26 节与 `scripts/smoke-pc-countdown.mjs`（16 组）：timer 语义 / 完整读数、不进 Tab、逐帧 aria-label、手动 start / pause / reset·reset(5)、autoStart 与 time 改写、结束归零 / end / 结束后重开、showDays 累计与 show* 动态、showMilliseconds、separator / unit、0 / 负数 / 0.05 秒边界、locale、v-if 卸载、600 回退和 0 pageerror。
- 复核 vx-popup（与并行复核同批）：`vxPcFocusableNodes` 排除 `[inert]` 后代，dialog 里已挂载但收起的折叠正文不再把 Tab 圈定的首尾撑错（Tab 会逃到 body）；关闭时延迟归还打开者前先复查此刻焦点，业务已在关闭同拍把焦点移走时不再抢；`smoke-pc-popup.mjs` 追加 inert / 焦点归属两条回归。

## 未发布 · PC 适配第十九批（vx-calendar，2026-12-22）
- `vx-calendar`：桌面下日历根是 `role="group"`（`ariaLabel` → `title` → 本地化「日期选择」），网格 `role="grid"` 以月份标题 `aria-labelledby` 命名，星期行 `row` + `columnheader` 完整星期名，日期格 `gridcell` 带「日期 + 星期 + 今天 / 开始 / 结束 / 标记 / 已完成」名称与 `aria-selected` / `aria-disabled` / `aria-current="date"`。整月单一 roving Tab 停靠点；← → 按天、↑ ↓ 按周、Home / End 一周首尾、PageUp / PageDown 跨月（Shift 跨年，跨月发 monthChange）、Enter / Space 走原 onCellTap；忽略 repeat / isComposing。四个翻页按钮本地化命名 + Enter / Space，不可达 aria-disabled 且移出 Tab 并保留 `vx-pc-focusable`；关闭叉、确定按钮也补命名 button。动态 min / max（获焦日期被禁用后焦点迁移）、marks、ariaLabel、showYearArrow、mode 切换、locale、多实例与外部 v-model 清空 / 回写均重新对账。popup 复用原遮罩 / 底部面板，不补 role=dialog / aria-modal、不做 Tab 圈定；打开焦点进网格，层栈栈顶 Esc 走 cancel，关闭归还触发项。
- 新增可选 `vx-calendar` `ariaLabel` 属性与 `vx.calendar.prevMonth` / `nextMonth` / `prevYear` / `nextYear` / `today` / `done` / `marked` 三语文案；`libs/calendar.ts` 新增 `vxCalendarWeekNames()`。修正中文 `vx.calendar.monthText` 重复「月」的旧文案。
- 新增 `pages/demo/pc-calendar/pc-calendar`（Pro 工程）、pages.json 路由、probe 第 28 节与 `scripts/smoke-pc-calendar.mjs`（15 组）。
## 未发布 · PC 适配第十八批（2026-12-22）
- `vx-popup`：默认仍是通用浮层容器（不补 dialog 角色 / aria-modal / 名称，不自动聚焦、不强制 trap）；PC 下 `closable` 关闭叉补 `role="button"` / `tabindex=0` / `vx-pc-focusable`，Enter / Space 走原 `close`；显示时在公共浮层栈领 token，Esc 只在栈顶走 `cancel()`（写回 `show=false` 并抛 `close`），忽略 `isComposing` / `repeat`，焦点原本在浮层内或已丢失时关闭后归还打开者。新增可选 `dialog`（默认 false）+ `ariaLabel`：dialog 模式给面板补 `role="dialog"` / `aria-modal="true"`，名称只取 `ariaLabel`（清空移除，不拿旧 DOM 值兜底），打开时焦点进正文第一个可聚焦元素（其次关闭叉 / 面板 `tabindex=-1`）、Tab 首尾圈定、背景祖先兄弟节点 `inert` + `aria-hidden`（引用计数、遮罩保留可点）、关闭后归还焦点。无内容 / 动态内容 / 嵌套 / 多实例 / dialog 内 `vx-select` 的栈顶 Esc / 600 回退恢复都覆盖；`zIndex` / 动画 / `lockScroll` 时序不变，legacy 与移动端 DOM 保持原样。
- 新增 `libs/focus.ts` 的 `vxPcFocusableNodes`（容器版可聚焦节点收集）与 `vxPcIsolateBackground`（背景隔离，引用计数还原原 attr）；`vxPcFocusables` 改为转调前者，Modal / Drawer 行为不变。
- 新增 `pages/demo/pc-popup/pc-popup`（Pro 工程）、pages.json 路由、probe 第 25 节与 `scripts/smoke-pc-popup.mjs`（17 组）：普通 popup 不抢焦点 / 不 trap、关闭叉键盘、栈顶 Esc、dialog 语义 / 焦点进入 / Tab 圈定 / 背景隔离、遮罩 / 外部 `v-model:show`、ariaLabel 动态清空、动态内容、vx-select 栈顶、无内容、嵌套 dialog、多实例、600 回退与 0 pageerror。
- 复核 vx-dropdown：展开期间 items 重排（删前面一项使 active 仍合法但换项）后获焦的浮层触发项停在旧 key 上、aria-expanded / 面板名与焦点不一致；补「按当前 active 下标把焦点对到同项浮层副本」的对账，并新增 `pc-dropdown-dynamic-remove-first` 演示入口，`smoke-pc-dropdown.mjs` 17→18 组；vx-popup 实现中修掉背景隔离把遮罩设 inert 导致遮罩点不动、以及宽屏 ↔ legacy 往返丢失打开者导致 Esc 后焦点掉 body 的两处问题。

## 未发布 · PC 适配第十七批（2026-12-22）
- `vx-picker`：桌面下把滚轮列暴露为命名 `listbox` / `option` + `aria-selected` / `aria-activedescendant`，面板 `dialog` / `aria-modal`，名称取 `ariaLabel` → `title` → 本地化「选择」；方向键步进、Home / End、Enter 确定、Esc 取消，单列 1 个停靠点、多列每列 1 个，Tab 取消 → 各列 → 确定 循环；焦点进第 1 列、关闭归还入口；禁用行 invalid + 确定退出 Tab 顺序、空 options 焦点退到取消、动态列接回原列、未知外部值按 `vxPickerAlign` 收口、多实例独立、locale 不粘旧名。
- 同批配套 Pro `vx-cascader`：内联 group / 每列 listbox / option、单一 roving 停靠点与面包屑回退语义；免费库组件与本地化键不新增。复核 vx-dropdown：获焦触发项动态禁用 / 删除后的焦点接续（Pro）。
- 新增可选 `ariaLabel` prop 与 `vx.picker.label` / `vx.picker.column` 三语文案；滚轮与键盘共用 `applyColumnIndices` 列变化出口，触摸滚动 / 惯性 / 遮罩 / confirm / cancel / `v-model` / 默认值不改。
- 新增 `pages/demo/pc-picker/pc-picker` 与 `scripts/smoke-pc-picker.mjs`（15 组）：dialog / listbox / option 初始语义、单列方向键 / Home / End、Enter 确认 / Esc 取消 / 焦点归还、多列 Tab 顺序与联动、禁用 invalid、空 / 全禁用、未知外部值、动态列、多实例、ariaLabel / locale、repeat / isComposing、滚轮 / 遮罩不回归、600 回退和 0 pageerror。
- `vx-notice-bar`：整条可点击入口在 PC 下是覆盖整条、`pointer-events:none` 的透明 `role="button"` 代理（不包插槽、不挂 root，所以没有 button 套 button）：`aria-labelledby` 引 `text` / 默认插槽内容，显式 `ariaLabel` 可覆盖；Enter / Space 走原 click；`clickable=false` 不渲染入口。`closable` 的关闭叉是独立 `role="button"`，名称「关闭通告 + 文案」，Enter / Space 走原 close。新增 `disabled` 与 `ariaLabel`；disabled 下两个按钮保留 role / `vx-pc-focusable`，但 `aria-disabled=true` / tabindex=-1 且鼠标键盘都不触发。show=false 卸载时焦点接文档顺序下一个可聚焦元素（无则上一个），重新 show 语义恢复；动态 clickable / closable / disabled、滚动文案、多实例、locale 都重新对账。不加 `aria-live` / `role=status`；内置图标 / 关闭图标 PC 下 `aria-hidden`。
- 新增 `vx.noticeBar.view` / `vx.noticeBar.close` 三种语言文案。
- 新增 `pages/demo/pc-notice-bar/pc-notice-bar` 与 `scripts/smoke-pc-notice-bar.mjs`（12 组）：整条入口 / 关闭叉并列 button 与 aria-labelledby 名称、Tab 顺序与 Enter / Space、默认插槽 / prefix / suffix 嵌套交互、clickable=false、关闭 / 外部 show=false 后焦点接续与重新 show、动态 clickable / closable / disabled、滚动文案与无 aria-live、ariaLabel / locale、600 回退和 0 pageerror。
- 第十七批复核 vx-dropdown：`items[].active` 的已生效筛选补 `aria-current="true"`（文档流 / 浮层副本同步），方向键只处理本实例触发项；配合 `vx-popup` 的层栈 token 把本组 token 按需重新置顶、并避免被禁用的当前项把已接续的焦点抢回去；`smoke-pc-dropdown.mjs` 由 16 组扩到 17 组。

## 未发布 · PC 适配第十六批（2026-12-22）
- 配套 Pro `vx-dropdown`：disclosure 触发项、`role="region"` 面板、浮层触发条焦点转移与 `inert`、方向键 / Home / End / Esc、disabled / 动态 items / 外部 active 适配；免费库组件与本地化键不新增。

## 未发布 · PC 适配第十五批（2026-12-22）
- 配套 Pro `vx-tree-view`：tree / treeitem、aria-level / setsize / posinset、单一 roving 停靠点与方向键 / Home / End / Enter·Space，动态更新后属性与焦点重新对账；免费库组件与本地化键不新增。

## 未发布 · PC 适配第十四批（2026-12-22）
- 配套 Pro `vx-upload`：桌面下给添加 / 预览 / 删除 / 失败重试补命名 button，上传中遮罩补只读 progressbar；免费库组件与本地化键不新增。

## 未发布 · PC 适配第十三批（2026-12-20）
- `vx-progress`：PC 下是只读 `role="progressbar"`，带 `aria-valuemin` / `max` / 收敛后的 `now` / `valuetext`；名称取 `ariaLabel` 或 `label`。不进 Tab、无焦点环。
- 新增 `ariaLabel` 可选属性；越界 percent 先按 percentValue 收敛再写 ARIA。
- 第十三批复核（2026-12-22）：名称补上根节点原 `aria-label` 与本地化「进度」回落（无名 progressbar 不符合 ARIA）；`ariaLabel` 增加 `''` 默认值；`label` / `text` / 颜色等字符串 prop 传 null 不再抛错；清空 `ariaLabel` 不引用上一轮 DOM 值；legacy 下仍把显式 `ariaLabel` 写回 `aria-label`（保留新增 prop 前的 attrs 透传），但不会把这条旧值当调用方原值粘住。

## 未发布 · PC 适配第十二批（2026-12-20）
- 配套 Pro `vx-back-top`：PC 下补 `vx-pc-focusable` 焦点环，键盘处理忽略 `isComposing`；原有 Web `role="button"` / aria-label / tabindex / Enter·Space 语义保留。免费库组件与本地化键不变。

## 未发布 · PC 适配第十一批（2026-12-19）
- `vx-tag`：`closable` 的关闭叉在 PC 下是 `role="button"`，aria-label 为「移除标签 + text」，Enter / Space 走原 `onClose`；没有 disabled 协议，纯展示标签不加语义。
- 新增 `vx.tag.remove` 三种语言文案。

## 未发布 · PC 适配第十批（2026-12-19）
- `vx-steps`：`clickable` 的步骤热区在 PC 下为 `role="button"`，名称「步骤 N + title / description」，所有可点击步骤可 Tab，Enter / Space 走原 `click(index)`；当前步骤 `aria-current="step"`。不可点击步骤仍是展示内容，不增加 button / Tab。
- 新增 `vx.steps.step` 三种语言文案；未改 0 基的 `active` 控制和点击参数。
- 第十批复核修复：Steps 的 aria-label 跟随运行时 locale 切换；键盘处理忽略 `event.repeat`。

## 未发布 · PC 适配第九批（2026-12-19）
- 配套 Pro `vx-segmented-control` 的 radiogroup / roving 适配；免费库组件与本地化键不变。

## 未发布 · PC 适配第八批（2026-12-19）
- 配套 Pro `vx-pagination`：上一页 / 下一页补 `role="button"`、aria-label、aria-disabled，Enter / Space 走原翻页；到端点或整条禁用移出 Tab。免费库组件与本地化键不变。
- 复核补缺：焦点环 width / offset 加 `2px` / `-3px` CSS 变量 fallback，主题根外动态挂载时也保持内收环。

## 未发布 · PC 适配第七批（2026-12-19）
- `vx-rate`：PC 下整只评分器为 `role="slider"`，带 `ariaLabel`（默认本地化「评分」）、`aria-valuemin` / `max` / `now` / `text` / `aria-disabled`；方向键按 1 或 0.5 步进，Home 归 0、End 到 `count`；只读不加 slider 语义，禁用移出 Tab。
- 新增 `vx.rate.label` 三种语言文案；`change` / `v-model` 仍走原评分模型。
- 第七批复核修复：默认 aria-label 跟随 locale 与 `ariaLabel` 清空，调用方原 aria-label 快照可保留；`ariaLabel=null` 不再抛错；enabled 时也 claim `aria-disabled` 供 legacy 还原；动态禁用保留焦点类。

## 未发布 · PC 适配第六批（2026-12-19）
- 新增 `vx.slider.value` / `start` / `end` 三种本地化名称（zh-Hans / zh-Hant / en），供 Pro `vx-slider` 的 PC 读屏名称使用；区间名称自动带「起始值 / 结束值」。

## 未发布 · PC 适配第五批（2026-12-19）
- `vx-number-box`：两侧图标按钮补 `role="button"` 和本地化 `aria-label`（减少 / 增加，zh-Hans / zh-Hant / en），Enter / Space 走同一个 `onStep`；边界或整框禁用时按钮 `aria-disabled` 并移出 Tab，原生输入与 `v-model` 流程不变。
- `vxUsePcActivatable` 增加 `ariaLabel` 选项；只在图标按钮等需要 aria 名称的场景使用，legacy 时恢复调用方原值。
- 第五批复核补缺：NumberBox 增加 `decreaseLabel` / `increaseLabel` 可传字段级按钮名；PC 下把 `min` / `max` / `step` 同步给 H5 原生 number input，修正隐式 spinbutton 的范围并支持 ArrowUp / ArrowDown 步进（负下限的 text input 除外）。
- 第四批复核补充：外部收起时若焦点在正文内，先把焦点还回标题行再设 `inert` / `aria-hidden`；修正 `vx-collapse-item` 文档中关于收起后插槽是否仍挂载的错误描述。
- 第五批复核修复：uni-view 默认 `overflow:hidden` 会裁掉外侧焦点环。公共 `.vx-pc-focusable` 改为内收 3px 并用 currentColor，`vx-collapse-item` 标题行补上焦点类；主按钮、单选、复选、Tabs、NumberBox 的键盘焦点环恢复完整可见。

## 未发布 · PC 适配第四批（2026-12-19）
- `vx-collapse-item`：标题行在 PC 下补 `role="button"`、`tabindex`、`aria-expanded` / `aria-controls` / `aria-disabled`，Enter / Space 与点击同出口；禁用项移出 Tab。
- 收起后的正文保留 DOM 用于高度过渡，但 PC 下用 `inert` + `aria-hidden` 移出 Tab 和读屏树；展开或关闭模式时恢复。手风琴切换、动态展开状态和内容首次展开后的挂载都重新对账。
- `vxUsePcActivatable` 增加 `expanded` / `controls` / `target` 选项，复用同一个键盘、属性回收路径给非组件根触发节点。

## 未发布 · PC 适配第三批（2026-12-18）
- `vx-tabs`：PC 下补 `tablist` / `tab`、`aria-selected` / `aria-disabled` / `aria-orientation`；单一 roving Tab 停靠点，横向左右键、竖向上下键循环并立即选中，Home / End、Enter / Space，禁用跳过、无选中回落、动态项与 items 数组重排对账。
- 第二轮复核修复：PC 根节点查找改走组件实例，调用方传 `id` 不再覆盖内部句柄而让适配静默失效；legacy 只恢复脚本自己改过的 role / tabindex / aria-* 原值；radio 组用 MutationObserver 捕捉 keyed 重排。
- 第三批复核修复：获焦的 tab / radio 被外部禁用后，焦点自动移到现在选出的停靠点，方向键不会卡在禁用节点；鼠标点到 `tabindex=-1` 的禁用项也回收到停靠点。
- 第二批控件的 `onUpdated` / 属性对账和 `vxUsePcActivatable` 的 activation / checked / manageTabIndex 选项继续保留；移动端与 legacy DOM 不新增 PC 语义。

## 未发布 · PC 适配第二批（2026-12-17）
- `vx-checkbox`、`vx-radio`：PC 下补 `role`、`aria-checked`（checkbox 部分选中为 `mixed`）、`aria-disabled`，Space 选择、Enter 不代替；焦点环、禁用移出 Tab。
- `vx-radio-group`：`role="radiogroup"`、单一 roving tab stop、四向方向键 / Home / End 移动并选中，跳过禁用和空 value 项。
- `vx-switch`：`role="switch"`、`aria-checked`、Enter / Space 与点击同出口；禁用 / loading 期间不可改值并移出 Tab。
- 公共激活器增加 `activation` / `checked` / `manageTabIndex` 和 DOM 更新后的 `onUpdated` 对账；动态 `v-if` 重建的 Link、readonly 切换后重建的 input 不再丢 PC 语义。keyup 保护只在目标落到 `INPUT` / `TEXTAREA` 时拦截。
- 复核修复：App / 小程序上 `desktop` 模式恒为 false；Dialog 补 `aria-label`；多选 Select 失焦 / 滚轮 / 无遮罩关闭出口由 Pro 侧修复。

## 未发布 · PC 适配第一批（2026-12-17）
- 新增 `libs/interaction.ts`：`legacy / auto / touch / desktop` 交互模式，默认 legacy，不改变已有页面。
- 新增 `libs/focus.ts`：PC 可聚焦 / Enter / Space 激活、Dialog 焦点圈定与归还、字段 ARIA 关联；`libs/overlay.ts` 增加浮层层栈。
- `vx-button`、`vx-link`：Web PC 模式可聚焦，键盘与点击走同一出口，焦点环只在键盘聚焦时出现。
- `vx-input`、`vx-textarea`、`vx-form`、`vx-form-item`：补字段名称、必填、无效和错误消息关联；只读箭头输入可作选择器键盘入口。
- `vx-modal`、`vx-drawer`：PC 模式自动聚焦、Tab 圈定、Esc 只关栈顶、关闭后归还焦点。
- 新增 `PC-ADAPTATION.md` 和 `PC-CAPABILITY-MATRIX.md`，记录交互契约、首批范围、标签与已知边界；未新增收费组件，组件数量不变。

## 0.99.0 (2026-12-16)
- 新增图表分类色、网格和指示线令牌，亮暗各一套。
- 新增 Pro 图表：1.50.0 `vx-chart`、1.51.0 `vx-pie-chart`，Pro 依赖本版本及以上。
## 0.98.0 (2026-12-14)
- 新增 `vx-barcode`：CODE128（B/C 码组自动）与 EAN-13（12 位补校验位、13 位校验）。
  连续黑条用绝对定位的 `view` 画，不引 canvas；模块向下取整到整数像素，放不下时显示错误态。
- 宽度三档 160 / 220 / 280，条高默认 48 / 64 / 80 并可单独传；左右静区按模块数算，默认 12（GS1 要求 EAN-13 左 11、右 7）。
- 深条浅底不跟随暗色主题反色（反色条码多数扫码器认不出），`color` / `bgColor` 为字面值。
- 新增 `libs/barcode.ts` 与文档站 `test-barcode` 自检（EAN-13 95 模块、CODE128 B/C、校验位与错误态）。
- 免费层 62 → 63 件；组件一览、`DESIGN.md` 六族表与两个 README 的件数同步。

## 0.97.0 (2026-12-12)
- 新增 `vx-action-bar`：页面底部主操作条。左侧 `prefix` 摘要（价格、已选数量），右侧 1–3 个动作等宽；
  动作复用 `vx-button`，`type` / `variant` / `disabled` / `loading` 全部沿用按钮语义。
- 默认固定并补等高占位（栏高 48 / 56 / 64），手势条留白放在栏内、底色铺到屏幕底边；
  `zIndex` 默认 1，和标签栏、固定页脚同档。
- 玻璃面按新组件接入指南接入：iOS 用 `glass-effect-view` 系统材质，Android / 鸿蒙 / Web 走
  `backdrop-filter`，小程序实底近似；玻璃态不接 `bgColor` / `borderColor`。
- 免费层 61 → 62 件；组件一览、`DESIGN.md` 六族表与两个 README 的件数同步。

## 0.96.0 (2026-12-12)
- 新增 `vx-watermark`：文字或图片按固定间距平铺在内容上，每格绕自身中心旋转，整层共用一档不透明度。
  容器尺寸量一次，格数按「宽高 ÷ 间距 + 2」算，四周各多一格；平铺层 `pointer-events: none`，
  不挡插槽点击。间距、角度、颜色和层级都可配，不引 canvas。
- 免费层 60 → 61 件；组件一览、`DESIGN.md` 六族表与两个 README 的件数同步。

## 0.95.0 (2026-12-12)
- **破坏性变更**：最低 HBuilderX 从 5.26 抬到 **5.31**。5.26–5.30 不再支持，请升级后使用。
- 弹层时序统一：picker、calendar、datetime 改走 `vxOverlayTransition` 的 `transform` 过渡，
  App 端有进退场；此前 App 上直接出现。datetime 的滚轮在收起动画走完后才卸。
- 7 个浮层（tips / toast / bubble-popup / loading / gallery / loader / keyboard）的关键帧不再
  只写在 Web 里，App 端也有入场动画。`pointer-events`、`touch-action`、减少动效的 `@media`
  仍留在 Web 专属块里。
- `vx-popup` 新增 `closed` 事件：退场动画走完、整层真的 `display: none` 之后抛一次，
  需要在收起后释放原生子树时用它，不要等 `close`。
- 空态文案统一走 `vxEmptyText()`：传空串表示只要占位块、不要文案，不会再被当成「没传」。
  `vx-input` 搜索框的「取消」跟随语言开关，不再写死中文。
- `vx-button` 的 `plain` / `round` 标记 `@deprecated`，改用 `variant="plain"` / `shape="pill"`；
  `variant` 不是默认的 `solid` 时以它为准。
- 玻璃档判定统一到 `vxGlassActive()`，11 个组件不再各写一套。
- 文档：新增「组件 × 取值」对照表（79 个组件、255 个枚举属性）随 AI 包发布；`DESIGN.md` 补
  弹层、空态、命名例外三节约定；修正 12 条属性文档缺失和 2 处表格错行。

## 0.94.0 (2026-12-09)
- 新增 `libs/request.ts`：`uni.request` 的传输层封装。不是组件，不占组件清单，也不弹任何 UI，
  按需 `import` 即可。对外提供 `request` / `get` / `post` / `put` / `patch` / `del` / `upload` /
  `download` / `abort` / `create`，覆盖拼地址、query 序列化、请求头合并、超时、取消、去重
  （`tag` + `dedupe`）、解信封和错误归一。
- 信封是声明式的，**默认关闭**：内置 `VX_ENVELOPE_CODE_MSG_DATA`、`VX_ENVELOPE_CODE_MESSAGE_DATA`、
  `VX_ENVELOPE_SUCCESS_DATA` 三个预设，前两个成功码是 `0`，布尔式的是 `1`。`0` 是本项目的后端约定，
  不是通用规则；后端用 `200` 表示成功时改 `successCodes` 即可。
- 失败 reject 的是 `VxRequestError` 对象，不是 `Error` 实例。`kind` 分 `config` / `network` /
  `timeout` / `http` / `parse` / `business` / `cancel`，`code` 是稳定字符串（`HTTP_401`、`BIZ_10086`）。
  平台 API 同步抛异常也会归一成 `config`，调用方拿到的永远是这一种。
- `cancel` 不进 `onError`——否则搜索联想每敲一个字都会往埋点里记一条失败。`onError` 在整次请求结束时
  调一次，不按尝试次数重复；`onResponse` 相反，每次拿到响应都调。
- 三条边界写在实现里而不是文档里：库不落盘（token 走 `prepare` 注入）、不内置文案（只给 `kind`）、
  不做类型解包（`request()` 交回响应体本身）。跨端把 `UTSJSONObject` 转成具体 type 只有 Android 有
  官方 `parse<T>()`，库里强行解包会在 iOS 和鸿蒙上静默降级，类型收口留给业务侧。
- 新增 `upload()`（单文件）和 `download()`。`upload` 的响应体在 `uploadFile` 里永远是字符串（没有
  `dataType` 选项），库里解析后走与 `request` **完全相同**的判定：状态码 → 解析 → 信封，同一个后端
  不会在两条路径上出现两套结论。`download` 不套信封，但会校验状态码——`downloadFile` 遇到 404 也走
  success，不校验就会把一张错误页存成文件；失败时 `VxRequestError.tempFile` 带上已经落下的临时路径，
  删不删由业务决定，库不碰文件系统。
- 新增进度归一 `vxRequestProgress()`：上传和下载的进度回调字段名不同（`*ToSend` / `*ToWrite`），
  统一成 `{ percent, loaded, total }`。总量未知时 `percent` 是 -1 而不是 0，业务才能把「不知道总量」
  和「进度 0」分开。**末次不保证是 100**：小程序实测同一份代码跑出 97 和 100，进度条要收尾请自己在
  `then` 里补。
- 新增可选重试 `retry: { count, kinds, delay }`，**默认关闭**。只对 `network` / `timeout` 重试，
  指数退避、上限是基数的 8 倍。`cancel` 永远不重试；`upload` 不看这个配置（非幂等，重传会在服务端
  留下重复数据）。重试的等待期也登记进取消表：第一次失败到第二次发出之间那个空档里取消同样生效，
  不会出现「用户已经离开，请求还是发出去了」。
- 响应体由库里按文本收回来自己解析，不依赖 `dataType`。三端实测都不按文档走：Web 上 `JSON.parseObject`
  是 `undefined`（调用直接 TypeError），iOS 上 `dataType: 'json'` 遇到 HTML 错误页会直接走 fail 并把
  状态码一起丢掉——修之前 404 会被报成 `network`。Web 上的对象字面量也没有 `get` / `getString` 这些
  实例方法，读写一律走下标。
- 平台差异记一笔：下载 4xx 在 Web 和小程序走 success（库里靠状态码拒掉，能拿到 `HTTP_404` 和
  `tempFile`），在 iOS 直接走传输层 fail，报出来是 `network`，既没有状态码也没有临时文件。
- `upload` / `download` 不继承实例的 `timeout`，默认 120000（平台默认）：接口 15 秒超时不该把上传
  10MB 也掐掉。
- 取消登记的是 abort 闭包而不是任务对象：`RequestTask` / `UploadTask` / `DownloadTask` 类型各端不同，
  闭包能把「已结束不再 abort」和「abort 后不再 resolve」关在一起。
- 新增 `pages/probe/net` 探针页：7 组 66 条断言，只跑纯函数，一次请求都不发。改过拼地址、序列化、
  信封、进度或重试逻辑后跑一次。这次挂进了 `pages.json`——不挂就永远不会被编译，等于零验证。
- 三端实测：Web（Chrome）、iOS 模拟器、微信小程序各跑一遍，编译全过（59 个页面），探针均 66/66，
  真实请求与下载均 6/6。本机没有 Android 模拟器和鸿蒙 hdc，这两端未验证。
- 演示工程「接口」页新增「网络与数据」分组，`libs/request.ts` 与 `datetime` / `lunar` 同层可见。
- 文档站新增「接口」分区（中英双语）：把 `libs/` 里能单独 import 的 8 个模块各写一页——主题取色、
  图标表、语言层、日期时间、日历、农历、动效与手势、网络请求。此前只有网络请求有页面，其余 7 个
  只能在演示工程的 JS API 页里翻。
- `manifest.json` 的 `versionName` 从 0.80.0 对齐到 0.94.0、`versionCode` 8000 → 9400，此前落后于
  `package.json` 三个小版本。
- 设计取舍与平台实测记录见仓库根目录 `DESIGN-request.md`。
- 版本 `vaporix-ui` 0.94.0。

## 0.93.0 (2026-12-03)
- 新增多语言：组件自带的文案收进 `libs/locale.ts`，内置简体中文、繁體中文、English 三套，
  `vxSetLocale()` 一行切换。和全局风格同一套模块级 store，在屏组件实时跟随，不重建页面。
- 文案取值规则统一成一条：不传 prop 用当前语言，传值用传的，传空串仍然表示不显示这一行。
  中文默认值不再写死在组件里；不传 prop 时中文外观与 0.92.0 一致。
  改到的组件：actionsheet、calendar、datetime、loading、loadmore、modal、no-data、nomore、
  picker、qrcode、countdown、link、popup。
- `vx-popup` 的关闭按钮是纯图标，Web 上 `aria-label` 接语言包（中文「关闭」/ 英文 Close）；
  其余可见文案不变。
- libs 里的常量跟着语言走：日历星期行、月份标题、区间连接词、日期时间滚轮单位、表单校验文案、
  链接复制提示。`VX_CALENDAR_WEEK_LABELS` 与 `VX_DATETIME_UNITS` 保留给直接引 libs 的老代码，
  组件改用 `vxCalendarWeekLabels()` 与 `vxDatetimeUnit()`；新增 `vxCalendarRangeText()`、
  `vxCalendarResultText()`。
- `vx-countdown` 的 `unit` 默认值从 `zh` 改成跟当前语言，显式传 `zh` / `en` 行为不变。
- 新增 `libs/locales/{zh-Hans,zh-Hant,en}.ts`；英文不显示滚轮单位，需要时用 `vxSetMessages()`
  覆盖 `vx.datetime.unit.*`。
- 插件市场的「支持国际化」标记改为 √（`dcloudext.declaration.i18n`）。
- 演示工程：「我的」页新增语言分区（简中 / 繁中 / English），选择落本地缓存，`App.uvue` 的
  `onLaunch` 恢复；同屏放了两条自带文案的组件，切完当场能看到。
- 文档站新增「多语言」页（中英双语），讲接口、加语言包、和 vue-i18n 并存、平台差异和版式复查。
- 农历是中文历法，不进语言包。
- 版本 `vaporix-ui` 0.93.0。

## 0.92.0（2026-12-01）
- `vx-tabbar` 新增位置与内容两组属性。位置组只在 `fixed` 生效：`width` / `height` / `left` /
  `right` / `bottom`，数字是 px、也接受字面值（含 `var()`）。`height` 覆盖栏高令牌（普通栏、
  玻璃胶囊和灵动岛一并生效）；`width` 给了宽度没给锚点就水平居中，给了 `left` / `right` 就贴
  那一侧；玻璃档的 `left` / `right` / `bottom` 写在胶囊外边距上；灵动岛永远居中，`left` /
  `right` 不生效，`width` 百分比按窗口宽折算成 px（定位层和悬浮层是父子两段，百分比会互相
  缩放）。内容组：`gap` 调图标与文字的间距（0 走档位默认），`offsetY` 把图标加文字
  整体上下挪（热区不动），`textFirst` 把灵动岛展开列换成文字在左、图标在右（并排布局反向排，
  展开时列向右长、图标随胶囊让位）。
- 胶囊风格（玻璃 / 灵动岛）固定时的底部语义修正：不再叠加安全区留白——iPhone 形态上原本是
  手势条 34 + 悬浮间隙 12 = 46，胶囊显得离底太远。完整栏仍保留安全区留白；胶囊的离屏净距
  就是默认 12（`--vx-tabbar-glass-inset-bottom` / `--vx-tabbar-island-bottom`），要更贴近或
  更高传 `bottom`。占位同步：胶囊风格的占位补胶囊高加悬浮间隙，不再补安全区段；完整栏传了
  `bottom` 时占位补上这段离屏距离。
- 灵动岛展开列的图标文字间距可调：`gap` 给正数时替换默认的 6，列宽、文案位和胶囊总宽
  一起按传入值算。
- 灵动岛展开列收紧：文案位不再固定 60，按文案估宽（CJK 全宽 1em、其余 0.7em，上限 60
  放 4 个字带省略），文案左对齐——「消息」这类两字项的视觉间距从约 23px 收回到 gap
  本身（默认 6），文案到胶囊边的留白和图标到边一致，展开列随文案长短变化；textFirst
  反排时间距落在文案和图标之间，文案贴胶囊左缘。

## 0.91.0（2026-12-01）
- `vx-tabbar` 新增灵动岛风格 `island`：整条收成居中的悬浮胶囊，未选中项只留图标，选中项
  向右展开成图标加文案的浅色胶囊。展开列和收起列同时长（`VX_TABBAR_ISLAND_EXPAND`）、
  同缓动过渡 `width`，逐帧宽度之和不变，胶囊总宽不跟着晃；文案只在展开列渲染，展开途中
  由文案位裁切，不靠宽度 0 藏（App 上 `text` 不认宽度 0，收起列会漏字，iOS 模拟器实测）。
  单独用是 `surface` 底加整圈描边和 `--vx-shadow-md`，叠 `liquid-glass` 换成玻璃材质；
  凸起项和分割线在这个风格里不生效。
- 固定时定位层只包住胶囊本身（`left: 50%` 加自身一半的反向位移居中，宽度行内给），
  两侧不再是 view——内容从胶囊旁边露出来，那一片的点击也落回页面；`placeholder` 仍补出
  胶囊高、安全区和悬浮间隙。玻璃档的 12px 左右内收不再套在岛上。
- 胶囊高沿用 `--vx-tabbar-height-*`（48 / 56 / 64），新增三个令牌
  `--vx-tabbar-island-pad`（列左右内边距 12）、`--vx-tabbar-island-inset`（胶囊内边距 4）、
  `--vx-tabbar-island-bottom`（悬浮间隙 12）。列宽 = 图标位 + 左右内边距，展开列再加 6 的
  间距和 60 的文案位；App 5.26 不能 calc、宽度还要过渡，这组数值在脚本里算，
  和令牌手工对齐。超出窗口宽时整条收到窗口宽减 24，列按 flex 收窄、文案省略。
- 文档站和演示工程同步：示例页新增灵动岛分区，固定演示改成灵动岛（占位关掉，内容从胶囊
  两侧和底下穿过），示例工程的三条底部标签栏都换成 `island liquid-glass`。

## 0.90.2 (2026-11-30)
添加液态玻璃风格，长期支持。

## 0.90.1（2026-11-29）
- `vx-tabbar` iOS 玻璃面明暗修复：glass-effect-view 材质观感只跟系统外观走、不跟应用
  主题——暗色主题下整条玻璃仍是浅材质，未选中项的浅色文字图标没进材质里（对比度
  1.16，近隐形），选中滑块的 `primary-soft` 深底变成突兀色块（模拟器实测系统外观切换
  前后像素完全不变，材质实际上恒为浅档）。修复：iOS 玻璃面不再把底色剥成透明，改叠
  一层主题底色压明暗——新增通用令牌 `--vx-glass-material-bg`（亮 `rgba(255,255,255,.52)`
  保玻璃感，暗 `rgba(28,31,39,.88)` 压住材质自带亮度），暗色下未选中项对比度
  1.16 → 5.29，接近默认态实底（6.49）；clear 透档叠 `--vx-glass-bg-clear` 保住档位差。
  不走 `tint-color`：attr 上传 `var()` 不解析（绑定与静态写法都实测无效），字面色又
  拿不到主题。描边仍交给材质。其余玻璃组件的同一隐患（暗色主题配浅材质）待统一跟进。

## 0.90.0（2026-11-28）
- `vx-button` 支持液态玻璃面：新增 `liquidGlass`，传 `true` 强制玻璃，不传或 `false`
  跟随全局控件风格（`libs/global-style`）。玻璃化的面只有中性 `solid`、`soft` 和
  `plain`——底色描边让位给玻璃令牌，语义信号留在文字色上（对齐 iOS 26 玻璃按钮的取法：
  面玻璃化、内容着色，突出按钮保持填充实色）；语义实心底、`link` 和禁用不玻璃化。
  iOS 用 `glass-effect-view` 系统材质（iOS 26+ 真液态玻璃，15~25 降级系统毛玻璃，跟随系统
  外观），垫层圆角随 size × shape 自声明（材质自绘圆角）；Android / 鸿蒙 / Web 用
  backdrop-filter 磨砂（Web 老引擎 `@supports` 兜底落实底），小程序实底近似。
  玻璃态 `gradient` 不上（渐变盖住磨砂，同 `bgColor` 让位规则），`shadow` 换玻璃分层
  阴影。演示页新增液态玻璃分区（彩底舞台 + 语义实心对照）。

## 0.89.2（2026-11-28）
- `vx-popup` / `vx-actionsheet` / `vx-drawer` iOS 玻璃面圆角修复（同 0.89.1 的
  `vx-bubble-popup`）：玻璃垫层材质自绘圆角，不再依赖面板裁切。popup 的玻璃垫层
  与 sheet 共用同一份 `round` / 方向内联圆角；actionsheet 圆顶部两角（lg）；drawer
  按方向圆朝向页面的两角、贴屏幕边保持直角。modal / toast / tips / tabbar /
  navigation-bar / sticky 玻璃节点本来就自带圆角或无圆角，不受影响。

## 0.89.1（2026-11-28）
- `vx-bubble-popup` iOS 玻璃面圆角修复：玻璃垫层（glass-effect-view）自绘面板圆角（对齐
  vx-modal 的写法）。玻璃态面板是透明层，iOS 上面板的 overflow 裁切管不住材质节点，
  0.88.0 起靠面板圆角裁切会出直角玻璃；其余平台走样式表磨砂，不受影响。

## 0.89.0（2026-11-28）
- `vx-bubble-popup` 玻璃态恢复箭头：尾巴沿用普通态的窗口与落位，方块换成玻璃材质——
  iOS 用小号 glass-effect-view 出真材质三角（材质节点只带几何，窗口裁掉面板里的半边，
  不和面板玻璃叠出重影），Android / 鸿蒙 / Web 磨砂半透方块（backdrop-filter 与面板同源），
  小程序同面板实底。玻璃无描边与接缝，面板发丝线横穿尾巴底边的一段不再遮。

## 0.88.0（2026-11-28）
- `vx-bubble-popup` 支持液态玻璃面：新增 `liquidGlass`，传 `true` 强制玻璃，不传或 `false`
  跟随全局控件风格（libs/global-style）；仅 `variant="surface"` 生效，solid 语义实心底不玻璃化。
  iOS 用 glass-effect-view 系统材质，Android / 鸿蒙 / Web 用 backdrop-filter 磨砂，小程序实底
  近似。玻璃态隐藏箭头与接缝（材质无法出三角玻璃），气泡成圆角玻璃矩形；遮罩保持实色。

## 0.87.0（2026-11-28）
- 新增 DESIGN.md「全局风格与液态玻璃」章：风格轴与 store API（`libs/global-style`）、`--vx-glass-*` 令牌契约、各端玻璃等级表、glass-ready 组件清单（tabbar / navigation-bar / popup / actionsheet / modal / drawer / sticky / toast / tips）、新组件接入指南与设计边界。
- docs 站同步全局风格指南与 glass-ready 组件的 `liquidGlass` prop 说明。

## 0.86.0（2026-11-28）
- `vx-sticky` / `vx-toast` / `vx-tips` 支持液态玻璃面：新增 `liquidGlass`，传 `true` 强制玻璃，不传或 `false` 跟随全局控件风格（`libs/global-style`）。iOS 用 `glass-effect-view` 系统材质（iOS 26+ 真液态玻璃，15~25 降级系统毛玻璃，跟随系统外观；toast / tips 小盒形态与 sticky 吸顶条滚动穿透经探针页实测），Android / 鸿蒙 / Web 用 backdrop-filter 磨砂（fixed 吸顶条采样滚动内容经探针验证，只认 `blur()`，`saturate(1.8)` 仅 Web 块），小程序实底近似。玻璃面不接 `bgColor`；toast / tips 玻璃态文字用正文色（`vx-tips` 语义底色同样让位）；sticky 玻璃只在吸顶态出现，分割线与 `shadow` 在玻璃态不画，浮起感由玻璃分层阴影接管。

## 0.85.0（2026-11-28）
- `vx-modal` / `vx-drawer` 支持液态玻璃面：新增 `liquidGlass`，传 `true` 强制玻璃，不传或 `false` 跟随全局控件风格（`libs/global-style`）。iOS 用 `glass-effect-view` 系统材质（iOS 26+ 真液态玻璃，15~25 降级系统毛玻璃，跟随系统外观），Android / 鸿蒙 / Web 用 backdrop-filter 磨砂，小程序实底近似。遮罩保持实色不玻璃化，`maskColor` 照常生效；抽屉玻璃面不接 `bgColor`，玻璃只到面层，正文区不另垫底。弹框正文直接铺在玻璃面上，可读性由磨砂底实度兜底，组件玻璃样式可自叠半透底，不改通用令牌。

## 0.84.0（2026-11-28）
- `vx-popup` / `vx-actionsheet` 支持液态玻璃 sheet 面：新增 `liquidGlass`，传 `true` 强制玻璃，不传或 `false` 跟随全局控件风格（`libs/global-style`，0.81.0 引入）。玻璃面铺满整张面板（含底部安全区），带发丝描边和分层浮起阴影，操作菜单的取消块换半透白。iOS 用 `glass-effect-view` 系统材质（iOS 26+ 真液态玻璃，15~25 降级系统毛玻璃，跟随系统外观），Android / 鸿蒙 / Web 用 backdrop-filter 磨砂，小程序实底近似。遮罩保持实色不玻璃化，`maskColor` 照常生效。

## 0.83.0（2026-11-28）
- `vx-navigation-bar` 支持液态玻璃底：新增 `liquidGlass`，传 `true` 强制玻璃，不传或 `false` 跟随全局控件风格（`libs/global-style`）。玻璃底铺满状态栏和内容行整条；iOS 上换 `glass-effect-view` 系统材质（iOS 26+ 真液态玻璃，15~25 降级系统毛玻璃，跟随系统外观），Android / 鸿蒙 / Web 用 backdrop-filter 磨砂，小程序半透明实底。玻璃底不接 `bgColor`，`fade` / `transparent` 渐显逻辑不作用于玻璃底，分割线和 `--shadow-md` 阴影在玻璃态不画。

## 0.82.0（2026-11-28）
- 玻璃令牌通用化：`--vx-tabbar-glass-bg / -bg-blur / -bg-clear / -border / -shadow` 迁移为 `--vx-glass-bg / -bg-blur / -bg-clear / -border / -shadow`（新增 `--vx-glass-blur` 磨砂半径），亮暗两份，后续玻璃化组件统一消费；tabbar 布局令牌（inset / thumb-gap）保留原前缀。旧令牌名直接删除，自定义覆盖了旧名的样式需同步改名。
- `vx-tabbar` 的 `liquidGlass` 接全局风格（`libs/global-style.ts`，0.81.0 引入）：传 `true` 强制玻璃，不传或 `false` 跟随全局风格，全局为 liquid-glass 时默认玻璃化。显式 false 强制关的能力不做——Vue 对无 default 的 Boolean prop 缺席即 false（web / 小程序），App 端缺席是 null，缺席检测跨端不一致。
- 演示页玻璃示例改为「跟随全局 / 显式开启 / clear 透档」三组，固定演示栏保持显式玻璃。

## 0.81.0（2026-11-28）
- 新增全局控件风格配置：`libs/global-style.ts` 提供 `vxStyle` / `isGlassStyle` / `vxSetStyle()`，风格 key `default` / `liquid-glass`。本版本只落配置底座，组件从下一版本起逐个接入；液态玻璃组件在全局风格为 liquid-glass 时默认玻璃化，组件 prop 显式传值仍可覆盖。
- 示例应用「我的」页新增控件风格选择卡（默认 / 液态玻璃），选择持久化，重启恢复。

## 0.80.0 (2026-11-28)
- `vx-tabbar` 玻璃底新增 `glassStyle` 透档：`regular`（默认）是常规磨砂；`clear` 更透——iOS 直传系统 clear 材质（`glass-effect-view` 的 `glass-style`），Android / 鸿蒙 / Web 底色换 `--vx-tabbar-glass-bg-clear`（亮 0.18 / 暗 0.32），小程序无磨砂、不生效。透档可读性弱一档，给正文色块丰富的页面用。
- 修 Web 兜底回归：0.79 把 `--glass` 基础底色换成透档后，不支持 `backdrop-filter` 的引擎会停在「透底且无模糊」；现在 `#ifdef WEB` 先落回 `--vx-tabbar-glass-bg`（0.86），`@supports` 内才换透档，clear 同一结构。

## 0.79.0（2026-11-27）

- `vx-tabbar` 液态玻璃升级为系统材质优先：iOS 上玻璃底换 `glass-effect-view`（uni-app x 5.25+ 蒸汽模式内置组件），iOS 26+ 出真·液态玻璃（边缘折射、系统发丝描边和亮暗自适应），15~25 自动降级为系统毛玻璃；材质跟随系统外观，不读应用的 `vx-theme-*`。Android / 鸿蒙蒸汽与 Web 走 `backdrop-filter: blur`（App 端 5.25+ 支持，官方兼容表实锤；App 只认 `blur()`，`saturate(1.8)` 只写进 WEB 块），小程序维持给足不透明度的半透明底。
- 玻璃投影从单层 `--vx-shadow-lg` 换成 `--vx-tabbar-glass-shadow` 分层浮起：近距接触影 + 远距环境影 + 上下 inset 高光，玻璃的「浮在内容上」感来自这一组；多层与 inset 在 App 蒸汽端探针实测可渲染。发丝描边保留（iOS 剥掉自绘描边交给系统材质）。
- `bgColor` 不再作用于玻璃底：用户色盖上去会把磨砂糊死，玻璃底色统一由令牌控制，`bgColor` 仅普通模式生效。底色更透一档（亮 blur 档 0.55→0.52，暗 0.45→0.58 提可读性）。
- 探针页（pro 仓库 `pages/probe/glass.uvue`）留存：glass-effect-view 七种形态（内容在内/盖外、clear、tint、interactive、叠阴影描边）+ backdrop-filter 五组对照 + 组件对照，iOS 27.2 模拟器全绿。
- 演示页固定演示栏换 `liquid-glass`，正文从玻璃底下穿过；文案同步。

## 0.78.0（2026-11-27）

- `vx-tabbar` 新增 `liquidGlass` 液态玻璃风格：整条收成悬浮胶囊，左右和底部各让 12px（`--vx-tabbar-glass-inset-*`），半透明玻璃底配整圈 1px 发丝描边和浮层同档阴影（`--vx-shadow-lg`）；顶部分割线由描边替代，`divider` 开关在玻璃模式下不再影响外观。
- 选中项底下多一枚 `type` 浅色胶囊（`*-soft`）滑动指示：宽度按列数等分，`transform: translateX(index * 100%)` 滑到当前列，时长 280ms（`VX_TABBAR_GLASS_SLIDE`，variables.css 没有对应档位，独立一个值）；当前索引指向 `action` 项时没有选中态，胶囊跟着藏掉。App 没有 CSS 关键帧，滑动沿用回弹同一条 transform 过渡的路子：过渡属性写在样式表、时长由行内给，首次挂载直接落位不播滑行。几何全用写死的机制：玻璃底和胶囊外层的高度都取 `--vx-tabbar-height-*` 显式声明，胶囊本体用 absolute 四边 inset 收边（surface 同款）。第一版把玻璃底和胶囊的 bottom 绑在 `--uni-safe-area-inset-bottom` 上，编译产物没问题、渲染全错：这个变量由运行时在页面根上全局注入（iPhone 形态的模拟器和真机上是 34），和 `safeArea` 开关无关，把 56 的栏裁成 22，胶囊悬在玻璃条外面——Web 上变量是 0，才一直没暴露。宽度百分比和 translateX 百分比两端实测正常，保留。
- App 端没有 `backdrop-filter`，玻璃底不透明度给足（亮 0.86 / 暗 0.88，`--vx-tabbar-glass-bg`），不模糊也读得清；Web 端在 `#ifdef WEB` 里用 `@supports` 探测，支持 `backdrop-filter` 才开 `blur(18px) saturate(1.8)` 并把底色换成更透的一档（亮 0.55 / 暗 0.45，`--vx-tabbar-glass-bg-blur`），不支持的引擎停在普通玻璃底上。暗色玻璃更实才不陷进底色，描边用白色发丝线。
- 玻璃风格里 `raised` 凸起圆钮按普通项渲染（`action` 照常只抛点击）：实心圆钮混进胶囊栏里不好看，也不跟选中胶囊对齐。`bgColor` 照常整条盖玻璃底，`type` / `size` / `color` / 角标 / 禁用 / 回弹动画的行为都不变。
- 布局新增一层 `__float` 悬浮层包住底色、胶囊和行：安全区留白从根节点挪到这一层（`__float--safe`），surface 铺的还是同一块区域，普通模式的视觉和从前一致；玻璃模式再在这一层收边距（`__float--glass`），固定时占位多补一段 12px 悬浮间隙（`__spacer-glass`）。悬浮间隙是外边距，不是 view，不接点击。
- 演示页、库内 API 文档、文档站（中英）和 DESIGN.md 补液态玻璃章节与令牌；文档站 TabbarMock 加 `tabbar-liquid-glass` 实时演示，`VX_VERSION` 升到 0.78.0。
- 验证：文档站 Web 预览通过——亮暗两套玻璃底、发丝描边与浮层阴影，Chrome 实测 `backdrop-filter: blur(18px) saturate(1.8)` 生效且底色切到透档，点击后胶囊滑动与 `v-model` 双向、暗色切换都正常；`vue-tsc` 通过。微信小程序模拟器（iPhone 形态，全局安全区变量 34）实测玻璃底、胶囊外层、胶囊本体三层的 boundingClientRect 全部落在设计值（285×56 / 57×56 / 49×48，3 项栏 95×56 / 87×48），选中切换正常；App 端没有背景模糊，玻璃底走给足不透明度的兜底，同一份修复随 iOS 运行会话热更新，发版前照例真机复核。


## 0.77.0（2026-11-25）

- 修扩展图标（extend 1000 个）在 Web 上的垂直居中。字体文件没问题：四份 TTF 与八份 woff2 的 `hhea` / `OS/2` 完全一致（upm 1000、ascent 1000、descent 0、typo 1000/0、win 1000/0），字形轮廓也在同一位置。问题在 Web 把 extend 按 `unicode-range` 拆成 4 个 `@font-face` 分片：**Chrome 对这类分片 face 算出的字体度量偏大**（实测 100px 下 ascent 106 / descent 34，正确是 100 / 0），行盒上移，字形整体偏高约 0.14em。
- 不能写死补偿：**WebKit 没有这个偏差**（同一份文件在 Safari 里量到 100 / 0、渲染居中），固定 `translateY(0.14em)` 会把 Safari 的图标压低 3px。
- 修法：新增 `libs/extend-glyph-shift.ts`。extend 字形首次渲染时按当前浏览器实测度量，把需要下移的量写进根节点的 `--vx-extend-glyph-shift`（em）；`vx-icon` / `vx-avatar` / `vx-no-data` / `vx-toast` 的 extend 类改成 `transform: translateY(var(--vx-extend-glyph-shift, 0em))`，整条规则仍在 `#ifdef WEB` 内。Chrome 量到 0.140em、WebKit 量到 0em，等于没偏差的引擎不补。
- 只量 regular 家族：WebKit 下 fill 家族在 canvas 里的量法不稳定（同一份 CSS 给 90 / 25，单独的 `@font-face` 又是 100 / 0），不拿它当依据；Chrome 两档偏差一致，共用一个值。
- 验证：18px extend 图标在头像里的墨迹中心与圆心偏差，Chrome 修正后 dx 0.13 / dy −0.11px（修正前偏高约 2.5px），WebKit dx 0.00 / dy −0.38px（不加补偿）；`cli launch app-ios --compile true` 与 `cli launch mp-weixin --compile true` 通过，两端产物里没有这条 transform。


## 0.76.0（2026-11-24）

- `vx-button` 新增 `gradient`：传入 `linear-gradient(...)` 为启用中的实心按钮铺渐变背景；镂空、浅底、纯文字和禁用态保持原外观，加载态保留渐变。
- 渐变按钮隐藏可见边框，保留 `1px` 边框宽度，尺寸和热区不变；App 端方向使用 `to right` / `to bottom` 等关键字，渐变不支持时回落到 `type` 的纯色底。
- 按钮演示页、库内 API 和文档站补充横向主题渐变、纵向品牌渐变、加载与禁用示例。Web、微信小程序和 iOS 蒸汽模式已验证。

## 0.75.0 (2026-11-22)
- `vx-loader` 液面动画节奏调快：2800/3200ms → 1800/2200ms（亮暗两套令牌同步），横移幅度大，再快不显急躁。
- 演示工程对齐 Pro 版式：`demo-topbar` / `demo-hero` / `demo-section-head` / `demo-page-nav` / `demo-footer` 5 个壳组件与 demo.css / pro-demo.css / catalog 54 条目录数据搬进免费库单源；54 个组件演示页整页替换（`navigationStyle: custom`）；首页重写为轮播 hero + 吸顶搜索/页签目录。
- 演示首页视觉改版：卡片图标块 8 色彩虹轮换（按组件全局下标取色，搜索过滤不漂移）、5 类专属渐变分组头与计数胶囊（白字对比度 ≥4.5:1）、蓝→紫→粉三停渐变首屏与彩色玻璃胶囊、回顶渐变圆钮；版本号/组件数单源进 `catalog.ts`（`DEMO_VERSION` / `DEMO_COMPONENT_COUNT`）。

## 0.74.0（2026-11-20）

- `vx-drawer` 新增 `coverNavbar`：默认 `true` 保持整页覆盖；传 `false` 时遮罩和面板整体让出状态栏 + 48px 导航栏行高（`--vx-navigation-bar-height`），自定义导航栏保持可见可点，面板不再重复留顶部安全区，进出场在让位后的层内裁切，四个方向都适用。只对 `navigationStyle: custom` 的页面有意义；导航栏带 `extra` 第二行时仍按标准行高让位。

## 0.73.0（2026-11-19）

- **行内单选 / 复选 / 开关热区外扩到 44**（`--vx-hit-size`）：`vx-radio` / `vx-checkbox` / `vx-switch` 的 inline 形态 sm / md 视觉高度仍是 32 / 40，纵向 padding 撑热区、等值负 margin 抵掉占位，行占位、轨道位置和项间距都不变；lg 48 已达标不动。list 形态行高本来就 ≥44，不受影响。
- App 端 min-height 按内容盒算：inline 三档在 `#ifdef APP` 里把 min-height 降回控件高，内容高 + 纵向 padding 才是 44 热区。
- `vx-icon` 新增 `hit`：单独可点的图标开 `hit` 撑出 44×44 热区，字形居中、字号不变，Web 补 pointer；默认 false，装饰图标和组件内部图标不受影响。

## 0.72.1 (2026-11-19)
修复小程序导航栏、吸顶和页签高度，开关空文案不再整件不渲染。

## 0.72.2（2026-11-18）

- `vx-switch` 修微信小程序整件不渲染：`hasOnSide` / `hasOffSide` 在 `onText` / `offText` 未注入时读 `.length` 抛错，轨道和文案都不画；改空串再比长度。

## 0.72.1（2026-11-18）

- 插件市场的兼容性表把蒸汽模式标成了不支持：`package.json` 的 `dcloudext.vapor` 从 `x` 改为 `√`。
- readme 接入第 1 步去掉指向插件市场自己的链接——市场页会整段过滤掉。`changelog.md`、`license.md` 改绝对地址，市场页原来指向 `ext.dcloud.net.cn` 下的相对路径，点了 404。
- readme 首屏三张演示图改挂官网 `www.vaporix-ui.com/readme/`：gitee 对第三方站点防盗链，市场页加载出来是空图。

## 0.72.0 (2026-11-18)
- `vx-switch` 新增 `onText` / `offText`：把「开 / 关」写进轨道另一半，随状态换边换字；`on` / `off` 插槽放图标。滑块、轨道尺寸和位移不变，文字建议 1 个汉字或 2~3 个字母，超出裁掉；字号走 `--vx-switch-text-*`（9 / 10 / 11）。
- 文档拆开：组件 API 移到 `api/`，一个组件一个文件；`readme.md` 只留优势、接入和组件清单。升级不受影响，只看文档的话路径变了。

## 0.71.2（2026-11-18）

- `vx-input` / `vx-textarea` 修 App 端标题末字被裁：`labelWidth` 比「星号 + 标题」窄时，标题位放开裁切、星号和标题不收缩，墨迹溢进右边距，后续节点位置不变。
- 演示页反馈表单 `labelWidth`：md 档 72 → 80px，lg 档 72 → 88px。

## 0.71.1（2026-11-17）

- `vx-input` 修 App 端两处布局：unit 末字符（如 `%`）被 text 边界裁尾，加 6px 内边距补余量、负外边距找回位置；`readonly` 的值文字顶格，去掉固定高度改由根节点垂直居中。

## 0.71.0（2026-11-17）

- Web 图标字体改 woff2：extend 按码点切四段各带 `unicode-range`，页面只下载命中的段；core 28 → 11 KB。同一页面图标字体从约 302 KB 降到 65 KB 左右。
- `static/fonts/` 新增 woff2，ttf 保留给 App、小程序与出图。App 和小程序分支仍内嵌 base64，字形不变。

## 0.70.0（2026-11-17）

- **导航栏内容行 44 → 48**（`--vx-navigation-bar-height`），内置返回和右侧动作一起加高，左右内边距 8 → 4。这是可见的尺寸变更，按 44 留过占位或算过偏移的要复核。
- 返回和右侧动作改跟行高，不再取 `--vx-hit-size`；`--vx-hit-size` 仍是 44，继续给关闭叉、回到顶部和独立图标按钮。`vx-tips` 的自绘导航栏补偿同步到 48。

## 0.69.0（2026-11-16）

- `vx-tips` 新增 `opacity`：整条一起淡，底色、文字、图标和阴影都乘这个值，默认 1；与 `bgOpacity` 同时传时相乘。低于 1 时对比度归业务，压在图片上的横幅建议不低于 0.6。
- Web 的淡入关键帧从盒子挪到定位层，行内 `opacity` 才不会被关键帧盖成 1。

## 0.68.2（2026-11-16）

- 修 `vx-tips` 顶部横幅压住导航栏：自绘导航栏的页面补「状态栏 + 导航栏」，原生导航栏的页面补 0，两种页面横幅都落在导航栏下方。

## 0.68.1（2026-11-16）

- **列表行三档高度改为 44 / 48 / 52**（原 44 / 52 / 60），`lg` 纵向内边距 16 → 12。页签、开关、单选复选、折叠面板标题、卡片头部、操作菜单动作行一起变矮，按旧值留过高度的要复核。
- App 端行高补偿：同一层写 `min-height` 加纵向内边距会多出一份，7 个列表行组件用 `calc()` 补回。
- 新增 `--vx-overlay-head`（52px）：弹层头部不再借列表行令牌，列表行改档时头部不动。
- 修 `vx-tabs` 非滚动形态点不动：指示线外框从铺满整行改成只占底部 2px，不再接管整排点击。
- `vx-actionsheet` 补退场动画：遮罩淡出、面板滑出，没播完又打开会取消计时。

## 0.68.0（2026-11-13）

- 控件文案字号 13 / 14 / 16 → 14 / 16 / 18，行高仍 20 / 22 / 24；单选圆圈和复选方框 14 / 16 / 18 → 16 / 18 / 20，重新比文案大 2px。
- `--vx-form-label-width` 72 → 80px：16px 下四字标题带星号放得下；`lg` 档的四字标题仍超出，自己传 88px。
- 升级后界面字大一号，版面和截图要跟着复查。

## 0.67.0（2026-11-12）

- 修弹层反复开关后整层不画：`vx-popup`、`vx-modal`、`vx-drawer`、`vx-picker`、`vx-calendar` 改首开后常驻，关闭只加隐藏 class（`display: none`）。要完全释放用 `v-if` 包住整个弹层。
- 弹层补 250ms 遮罩保护窗（`VX_POPUP_MASK_GUARD`），打开那一下的抬手不再误关；弹层打开期间锁页面滚动（Web）。
- `vx-actionsheet` 动作超过一屏时取消栏不再被顶出窗口；`vx-modal` 短屏或键盘弹起后不再出屏，只缩正文。
- `vx-popup` 新增 `overlay` 插槽和 `maxWidth`；贴边弹层去掉 `lg` 阴影。
- `vx-popup` 的 `closeable` 改名 `closable`，旧写法不再识别。
- `vx-popup` / `vx-drawer` / `vx-bubble-popup` 新增 `cancel()`，给页面 `onBackPress` 用。
- `vx-avatar` 新增 `clickable`；`vx-list-view` 新增 `size`；`vx-swipe-action` 新增 `group`，同页多个列表各传一个值。
- `vx-checkbox` / `vx-radio` / `vx-collapse` 系列新增 `index`：中间插入后顺序不再错位，同组都传才生效。
- 新增 `--vx-hit-size`（44px），关闭叉、返回、可点标题栏和独立图标按钮统一用它。
- 浮层层级统一到 1000–1100：操作菜单 1000、抽屉 1005、消息提示 1010、弹框 1015、日期时间 1020、加载浮层 1050、轻提示 1100。

## 0.66.2（2026-11-06）

- 修 `vx-tabs` 竖排角标压行：角标改成跟文案同一个 flex 行、垂直居中，不再绝对定位；竖排文案单行省略，角标完整。
- 修 `vx-input` 搜索变体的键盘确认键：`confirmType` 不传时 `search` 变体用「搜索」，其余变体仍是「完成」，切回 `outline` / `line` 时键面跟着回。

## 0.66.1（2026-11-06）

- 修 App 端图标全部显示成方框：HBuilderX 5.34 的增量构建不保证把 `uni_modules` 下 static 里的 ttf 同步到设备。App 分支的 `@font-face` 改成内嵌 base64，字体跟样式一起进包。
- 体积：`variables.css` 内嵌 core 两个字重（约 +70 KB），`icons-extend.css` 内嵌 extend（约 +694 KB，只有引入扩展 CSS 的项目才付）。Web 端不动。

## 0.66.0（2026-11-06）

- `vx-input` 新增 `variant="search"`：浅底胶囊搜索框，前置搜索图标，右侧取消按钮，新增 `search` / `cancel` 事件；键盘确认键默认「搜索」。
- `vx-tabs` 新增 `direction="vertical"` 和 `verticalWidth`：侧边导航形态，底部下划线换成左侧竖条，选中项整行铺浅底，`divider` 变成项间横线。
- 两个变体都不新增组件和令牌，`vx-` 组件数不变。

## 0.65.0（2026-11-05）

- 新增 `vx-avatar`：`src` / `text` / `icon` 三态回落，图片失败 → 首字 → 图标；首字按 code point 取，emoji 不会被截成半个。
- 三档外框 32 / 40 / 48，`shape` 三档，`ring` 用内层描边不改变外框；六种语义色，`clickable` 可点。
- 免费层到 60 件。

## 0.64.0（2026-11-05）

- 新增 `vx-image`：加载中 / 成功 / 失败三态，`width` / `height` / `ratio` 三种定尺寸，`radius` 五档，`lazyLoad` 和 200ms 淡入。
- 新增 `vx-divider`：横竖两向、虚线、文字位置、自定义间距和颜色。
- 新增 `vx-safe-area`：底部 / 顶部安全区占位，读 `--uni-safe-area-inset-*`，可固定。
- 不新增令牌，占位色、线色和安全区都复用现有变量。

## 0.63.0（2026-11-05）

- 新增弹层底座 `libs/overlay.ts`：层级常量、进出场时长、贴边方向和滚动锁类名，后几个免费弹层逐个迁过来。
- 新增 `vx-popup`：四向贴边和居中，`show` 支持 `v-model:show`，暴露 `open()` / `close()` / `toggle()`；只圆朝向页面的那一侧，安全区由面板内边距承担。
- 新增 `--vx-popup-width`（280px）和 `--vx-popup-max-width`（480px），以及全局 `.vx-scroll-lock`（Web 锁页面滚动；App 不锁，小程序只拦遮罩手势）。

## 0.62.0（2026-11-05）

- 新增 `vx-form` / `vx-form-item`：容器登记与串行校验，表单项管标题、星号、说明和错误行；不管数据、不带提交按钮。
- 新增 `libs/form.ts`：`required` / `len` / `min` / `max` / `pattern` / `type` / `validator` 七项，内置手机号、邮箱、身份证号、链接和数字。
- 标题归属定一条规则：输入类控件的标题在控件内部；开关、评分、多选由表单项画。
- 不新增令牌。

## 0.61.0（2026-11-03）

- 新增树型菜单令牌 `--vx-tree-row-*`（36 / 44 / 52）、`--vx-tree-indent-*`（16 / 20 / 24）和 `--vx-tree-marker-*`（20 / 24 / 28）。
- 供 Pro 的 `vx-tree-view` 使用，免费组件没有改动，升级时两个模块一起换。

## 0.60.0（2026-11-03）

- 新增数字键盘令牌 `--vx-keyboard-key-*`（44 / 52 / 60）、`--vx-keyboard-font-*`（20 / 24 / 28）、`--vx-keyboard-slot-*`（32 / 36 / 40）、`--vx-keyboard-slot-height`（44）和 `--vx-keyboard-dot-*`（8 / 10 / 12）。
- 供 Pro 的 `vx-keyboard` / `vx-keyboard-input` 使用，免费组件没有改动。

## 0.59.0（2026-11-02）

- 新增骨架屏令牌 `--vx-skeleton-*`：标题、行、头像、资料、媒体、方块、间距、行高各三档，加 `--vx-skeleton-duration-pulse`（1400ms）和 `-shimmer`（1600ms）。
- 新增占位色 `--vx-skeleton-fill` 和扫光色 `--vx-skeleton-shine`，亮暗各一份。
- 供 Pro 的 `vx-skeleton` 使用，免费组件没有改动。

## 0.58.0（2026-11-01）

- 从 Pro 迁入 `vx-radio` / `vx-radio-group` / `vx-checkbox` / `vx-checkbox-group` / `vx-switch`，免费库 50 → 53 件，Pro 从 1.20.0 起不再提供这五个组件。
- 单项选择、多项选择、开关的用法见对应条目。

## 0.57.0（2026-11-01）

- 从 Pro 迁入 `vx-text` 和 `vx-link`，免费库 48 → 50 件，Pro 从 1.19.0 起不再提供。
- `vx-text` 管正文、说明、金额和证件；`vx-link` 管外部入口，Web 新开标签页，App 和小程序复制并提示。

## 0.56.0（2026-11-01）

- 从 Pro 迁入 `vx-row` / `vx-col` 栅格和 `vx-status-bar` 状态栏，免费库 45 → 48 件，Pro 从 1.18.0 起不再提供。
- 状态栏用 0.55.0 起的安全区变量，三个组件都不新增令牌。

## 0.55.0（2026-10-30）

- 补状态栏的设计规则：默认取 `--uni-safe-area-inset-top` 留高并铺底色，支持 `height` 覆盖、透明、固定占位、滚动渐显、横屏安全区、默认插槽和 `ready`。
- 组件在 Pro 1.17.0，不新增令牌。

## 0.54.0（2026-10-30）

- 新增验证码输入框令牌 `--vx-code-cell-*`（40 / 48 / 56）、`--vx-code-font-*`（18 / 22 / 26）、`--vx-code-dot-*`（6 / 8 / 10）和 `--vx-code-caret-*`（20 / 24 / 28）。
- 格子默认正方形，宽度不够时只收窄；供 Pro 的 `vx-code-input` 使用。

## 0.53.0（2026-10-30）

- 补数据选择器的设计规则：一组数据排成可换行的胶囊，单选用 `v-model`，多选用 `v-model:values`；三档尺寸、六种语义色、三种未选中外观。
- 组件在 Pro 1.15.0，不新增令牌。

## 0.52.0（2026-10-30）

- 补链接的设计规则：正文级文字入口，默认 primary，下划线，三档正文字号，`tel:` / `mailto:`，App 与 Web 的打开差异。
- 组件在 Pro 1.14.0，不新增令牌。

## 0.51.0（2026-10-30）

- 补文本的设计规则：正文 13 / 15 / 17，字重 400 / 500 / 600 / 700，语义色、截断、格式化和长按复制。
- 组件在 Pro 1.13.0，不新增令牌。

## 0.50.0（2026-10-30）

- 新增选择框令牌 `--vx-select-max-width`（480px）和 `--vx-select-media-*`（28 / 32 / 36）；行高仍用列表行，标记仍用单选复选令牌。
- 供 Pro 的 `vx-select` 使用。

## 0.49.0（2026-10-30）

- 新增分隔列表令牌 `--vx-divide-*`：数值 17 / 20 / 24、说明 12 / 13 / 14、媒体 32 / 40 / 48、行高 56 / 70 / 84，加 `--vx-divide-gap`（2px）。
- 供 Pro 的 `vx-divide-list` 使用。

## 0.48.0（2026-10-30）

- 补分段器的设计规则：2–5 段等宽，选中段填充语义色，可选分割线；沿用控件三档高度和 6 / 8 / 10 圆角。
- 组件在 Pro 1.10.0，不新增令牌。

## 0.47.0（2026-10-30）

- 补栅格的设计规则：24 份制、负外边距抵消间距、断点 576 / 768 / 992 / 1200。
- 组件在 Pro 1.9.0，不新增令牌。

## 0.46.0（2026-10-30）

- 新增滑动选择器令牌 `--vx-slider-track-*`（4 / 6 / 8）、`--vx-slider-thumb-*`（20 / 24 / 28）、`--vx-slider-inset-*`（10 / 12 / 14）和 `--vx-slider-height-*`（32 / 36 / 40）。
- 供 Pro 的 `vx-slider` 使用。

## 0.45.0（2026-10-29）

- 新增提示页令牌 `--vx-msg-disc-*`（56 / 72 / 88）、`--vx-msg-glyph-*`（28 / 36 / 44）、`--vx-msg-title-*`（17 / 20 / 26）和 `--vx-msg-copy-max` / `--vx-msg-actions-max`（360 / 320）。
- 供 Pro 的 `vx-msg` 使用。

## 0.44.0（2026-10-29）

- 新增环形进度令牌 `--vx-circular-progress-size-*`（64 / 80 / 100）和 `--vx-circular-progress-stroke-*`（6 / 8 / 10）。
- 供 Pro 的 `vx-circular-progress` 使用。

## 0.43.0（2026-10-29）

- 新增 `vx-tabbar` 标签栏：`items` 等宽排列，`v-model` 当前索引；支持 `raised` 凸起圆钮、`action` 项、`fixed` / `placeholder` / `safeArea`、角标和分割线。
- 新增 `--vx-tabbar-*`：栏高 48 / 56 / 64、凸起行高 70 / 80 / 90、图标 20 / 24 / 28、圆钮 44 / 52 / 60。

## 0.42.0（2026-10-29）

- 新增索引列表令牌 `--vx-index-*`：分组标题 28 / 32 / 36、头像 32 / 40 / 48、字母 16 / 18 / 20、索引条 28 / 32 / 36、指示器 56 / 64 / 72。
- 供 Pro 的 `vx-index-list` 使用。

## 0.41.0（2026-10-29）

- 新增开关令牌 `--vx-switch-width-*`（36 / 44 / 52）、`--vx-switch-height-*`（20 / 24 / 28）、`--vx-switch-thumb-*`（16 / 20 / 24）、`--vx-switch-spinner-*`（8 / 10 / 12）和 `--vx-switch-inset`（2px）。
- 供 Pro 的 `vx-switch` 使用。

## 0.40.0（2026-10-29）

- 新增复选框令牌 `--vx-checkbox-size-*`（14 / 16 / 18）和 `--vx-checkbox-radius-*`（4 / 5 / 6）；单选标记同时从 18 / 22 / 26 收到这一档。
- 供 Pro 的 `vx-checkbox` / `vx-checkbox-group` 使用。

## 0.39.0（2026-10-29）

- 新增单选令牌 `--vx-radio-size-*`（18 / 22 / 26）。
- 供 Pro 的 `vx-radio` / `vx-radio-group` 使用。

## 0.38.0（2026-10-28）

- 新增加载动画令牌 `--vx-loader-size-*`（20 / 28 / 40）、`--vx-loader-dot-*`（6 / 8 / 10）、面板尺寸与配色，以及四种动画的时长。
- 深色面板固定白字，不跟主题反色；供 Pro 的 `vx-loader` 使用。

## 0.37.1（2026-10-28）

- 新增图片预览令牌 `--vx-gallery-bar` / `-control` / `-foot`（44 / 44 / 60）和 `--vx-color-viewer-*`：预览层固定黑底白字，不跟主题反色。
- 浮层层级增加图片预览 105，高于消息提示、低于弹框；供 Pro 的 `vx-gallery` 使用。

## 0.37.0（2026-10-28）

- 新增 `vx-progress` 进度条：`percent` 传 0–100，标签、轨道、数值三段；六种语义色、三档尺寸、三种形状，`end` 事件在过渡结束时抛最终值。
- 新增 `--vx-progress-height-*` 和 `--vx-progress-value-min-*`（40 / 44 / 52）。
- 从 ThorUI `tui-progress` 迁移：`showInfo` → `showText`，`activeColor` → `bgColor`，`backgroundColor` → `trackColor`，`width` → `size` / `height`，`radius` → `shape`，`activeend` → `end`。
- `vx-wing-blank` 纵向不再被压扁。

## 0.36.0（2026-10-28）

- 新增 `vx-white-space` 上下留白和 `vx-wing-blank` 左右留白：`size` 三档取间距 8 / 12 / 16，也可传带单位的值覆盖。
- 两个组件都不接点击、不画外框、不加动效；`bgColor` 是色带，不表达状态。
- 与 ThorUI 的差异：尺寸改 `sm` / `md` / `lg`，`height` / `gap` 必须带单位，`background` 换 `bgColor`，点击交给外层。

## 0.35.0（2026-10-27）

- 新增 `vx-qrcode` 二维码：`text` 按 UTF-8 编码，自动选版本 1–40 和最优掩码；用 `view` 绘制，同一行连续深色模块合成一条，不依赖 canvas。
- `size` 三档 120 / 160 / 200，`width` 只认 px；`level` 四档默认 M，`margin` 默认 2；深码浅底，不跟主题反色。
- `logo` / `logoSize` 支持中心图标，建议配 `level="H"`；内容为空或超出容量时显示占位文案，不画空白方阵。
- 新增 `libs/qrcode.ts` 和 `--vx-qrcode-*` 令牌；编码器用 jsQR 做了回读校验。

## 0.34.0（2026-10-27）

- 新增 `vx-bubble-popup` 气泡弹框：触发区加默认插槽，`items` 菜单、`content` 单段文案、`extra` 自定义面板。
- 一侧放不下自动翻到对面，两侧都放不下夹在屏幕内；气泡挂在页面层，卡片和 `scroll-view` 不会裁掉它。
- `variant` 有 `surface` / `solid`，另有 `inline` 聊天气泡形态；点遮罩、Web 上按 Esc 都会收起并抛 `close`。
- 新增 `--vx-bubble-*` 令牌；面板打开时先量尺寸再显示，第一帧不会落在左上角。
- 打磨 `vx-notice-bar` 和 `vx-rolling-news`：单行省略改为定宽截断，滚动轨道改用令牌。

## 0.33.0（2026-10-27）

- 新增 `vx-notice-bar` 通告栏：`text` 显示一条公告，`wrap` 换行，`scrollable` 超出视口时横向匀速滚动；多条轮播仍用 `vx-rolling-news`。
- `type` 六种语义色，`variant` 三种外观，`size` 三档，`shape` 三档；`closable`、`v-model:show`、`close` 事件和 `prefix` / `suffix` 插槽。
- 滚动用 `transform` 匀速位移，不依赖关键帧；文字宽度量失败重试三次后按静态展示。
- 新增 `--vx-notice-bar-height-*` 和速度常量。

## 0.32.0（2026-10-27）

- 新增 `vx-rolling-news` 滚动消息：`items` 按顺序轮播，点击整条抛 `click(index, item)`；空数组不渲染，只有一条时不轮播。
- 两层叠放换条，落位后对调，不测宽高；`direction` 横竖两向，`interval` 默认 3000ms，按下暂停、松手重新计时。
- `variant` 三档、`shape` 三档、`size` 三档，`prefix` / `suffix` 插槽独立，点它们不触发整条点击。
- 新增 `--vx-rolling-news-height-*` 和时长常量。

## 0.31.0（2026-10-27）

- 新增 `vx-section` 区块标题栏：承载标题、说明、竖线、分割线和右侧短操作，组件不包内容。
- `size` 三档，`variant` 的 `plain` / `soft`，`marker` 竖线，`divider` 分割线，`clickable` 可点，`prefix` / `extra` / `suffix` 插槽。
- 新增 `--vx-section-*` 令牌；`soft` 浅底上的说明单独调色，保证对比度。

## 0.30.0（2026-10-26）

- 新增 `vx-picker` 联动选择：底部弹层里的多列滚轮，`options` 用树形节点表达层级，列数跟着当前路径走。
- 滚动只改草稿，点确定才写回；`confirm` / `change` 回传 `values` / `texts` / `indices`，`vxPickerText()` 直接拼完整路径。
- 支持禁用节点、空数据和异步补下一级；不可选项留在滚轮里转灰，停上去时头部提示、确定置灰。
- 新增 `libs/picker.ts` 和 `--vx-picker-row`（44px）/ `-wheel`（220px）/ `-max-width`（480px）。

## 0.29.0（2026-10-26）

- 新增 `vx-image-group` 图片组合：`items` 按顺序排缩略图，方框三档 40 / 64 / 88；`shape`、`direction`、`offset`、`wrap`、`ring` 可调。
- 图片失败或空地址换占位色加图标并抛 `error(index, item)`；同一个地址失败只抛一次。
- 新增 `--vx-image-group-size-*`。
- 演示工程改为三 tab：组件目录、JS 接口、我的；原 234 组示例拆成 30 个演示页。
- 打磨 `vx-swipe-action`：点按和纵向滚动不再改写展开距离，长列表只收起已展开的行。

## 0.28.0（2026-10-26）

- 新增 `vx-navigation-bar` 自定义导航栏：标题居中、内置返回、左右插槽和第二行 `extra`；固定时在文档流里补等高占位。
- 支持 `statusBar`、`transparent`、`bgColor`（可渐变）、`fade` + `scrollTop` 渐显、`divider` / `shadow`、`ready` 和 `refresh()`。
- 内置返回只抛 `back`，不做路由；小程序自动让出右上角胶囊。
- 新增 `--vx-navigation-bar-height`（44px，0.70.0 改 48）。

## 0.27.0（2026-10-26）

- 新增 `vx-swipe-action` 滑动菜单：左滑露出 1–3 条动作，拖动跟手，超过一半或快速轻扫展开。
- `name` 原样带回 `select` / `change`；`multiple` 允许多行同时展开，默认只开一行。
- 展开后内容上盖透明保护层，点内容只收起；`swipeable`、`closeOnSelect`、`extraWidth` 可调。
- 新增 `libs/swipe-action.ts`：宽度、接管阈值、轻扫判定、点击保护时长和展开登记表。
- 不新增令牌。

## 0.26.0（2026-10-26）

- 打磨 `vx-calendar`：点选不再重算整月农历，范围外的日子去掉选中底色，`ref` 增加 `confirm()`。
- 新增 `vx-drawer` 抽屉：四向滑出，左右 280px、上下 45%，面板贴屏一侧不圆角；`title` / `closable` / `prefix` / `extra` / `suffix` 组成头尾。
- 正文用 `scroll-view` 占满头尾之间；层级默认 90，遮罩只压页面。
- 新增 `--vx-drawer-width` / `--vx-drawer-height`。

## 0.25.0（2026-10-26）

- 新增 `vx-calendar` 日历：`single` 选一天，`range` 选区间；`popup` 走底部弹层，不写就平铺。
- 支持 `minDate` / `maxDate` 可选范围、`showLunar` 农历、`marks` 日期标记、六种语义色和翻年箭头。
- 新增 `libs/calendar.ts` 和 `libs/lunar.ts`（1900–2100 公历转农历）。
- 新增 `--vx-calendar-*` 令牌；网格按当月占几周排 5 或 6 行。
- 修翻月箭头一直点不动、`marks` 日期归一化的问题。

## 0.24.0（2026-10-26）

- 新增 `vx-tabs` 标签页：`items` 等宽渲染，`v-model` 当前索引；`line` / `soft` / `inverse` 三种外观。
- `size` 三档，高 44 / 52 / 60；支持 `badge` / `dot` / `disabled`，计数超过 `badgeMax` 显示 `99+`。
- 页签只切视图，不内置内容、路由和请求，也不横向滚动。
- 新增 `--vx-tabs-indicator-*`。

## 0.23.0（2026-10-26）

- 新增 `vx-datetime` 日期时间选择器：十种 `mode`，列数 1 到 6；滚轮用原生 `picker-view`。
- 支持 `startYear` / `endYear`、`minuteStep` / `secondStep`、`unitPosition` 和 `format`；天数跟着年月走。
- 新增 `libs/datetime.ts` 和 `--vx-datetime-row` / `-wheel` / `-max-width`。

## 0.22.0（2026-10-26）

- 新增 `vx-no-data` 暂无数据：内置线稿插图按 96 / 128 / 160 三档缩放，不依赖图片；动作按钮整套透传。
- 支持 `fill` 撑满父级并居中，`iconVariant` 和 `image`；`VxButtonVariant` / `VxButtonShape` 移到 `libs/types/common.ts`。
- 新增 `--vx-no-data-*` 令牌。

## 0.21.0（2026-10-26）

- 新增 `vx-collapse` / `vx-collapse-item` 折叠面板：容器用 `v-model` 绑展开的 `name` 数组，支持手风琴、卡片 / 平面形态、固定高度滚动和整组禁用。
- 容器方法 `open()` / `close()` / `toggle()`，`change(name, open)`；标题行沿用列表行高度。
- 不新增令牌。
- `vx-modal` 内置动作收到 `sm` 档，新增 `closable` 关闭叉。

## 0.20.0（2026-10-26）

- 新增 `vx-modal` 弹框：居中对话框，默认取消、确定两个动作；`actions` 可自定义，一个铺满、两个并排、三个以上纵向。
- `size` 三档 280 / 320 / 400，`icon` / `iconType` 状态图标；`closeOnAction=false` 时异步提交保持打开。
- 浮层层级增加 110。
- 新增 `--vx-modal-max-width-*` 和 `--vx-modal-icon-size`。
- 打磨 `vx-actionsheet` 和 `vx-modal` 的阴影裁切、图标间距和长文案。

## 0.19.0（2026-10-26）

- 新增 `vx-actionsheet` 操作菜单：底部弹层，`items` 列动作，默认带取消；`default` / `primary` / `danger` 三种类型。
- `closeOnSelect=false` 保持打开；`maskClosable=false` 只能点动作或取消退出。
- 面板最大宽度 480px；浮层层级增加 90。
- 新增 `--vx-actionsheet-max-width`。

## 0.18.0（2026-10-25）

- 新增 `vx-steps` 步骤条：`items` 按顺序渲染，`active` 是当前索引，`-1` 表示未开始。
- `variant` 的 `dot` / `number`，`direction` 横竖，`lineStyle` 实虚线，可点击整步。
- 新增 `--vx-steps-*` 令牌。

## 0.17.0（2026-10-25）

- 新增 `vx-countdown` 倒计时：`time` 传剩余秒数，四个 `show*` 控制可见单位；`separator` 冒号或单位，三档尺寸和三种盒形。
- 计时按截止时间重算，不在回调里递减；`tick` / `end` / `reset` 事件和 `start()` / `pause()` / `reset()` 方法。
- 新增 `--vx-countdown-height-*` 和 `-ms-width-*`。

## 0.16.0（2026-10-25）

- 新增 `vx-number-box` 数字框：减号、数值、加号三段；范围、步长、三档尺寸、描边 / 浅底形态和校验失败态。
- 输入中只同步范围内的值，失焦或确认时收口；精度按最多的小数位截断，不留浮点尾巴。
- 新增 `--vx-number-box-field-*`。

## 0.15.0（2026-10-25）

- 新增 `vx-time-axis` 时间轴：`items` 从上到下渲染节点、竖线、标题、说明和时间；有 `title` 是阶段，没有的是同一阶段下的事件。
- 节点三档 20 / 24 / 28，事件圆点 6 / 8 / 10；`type` 六种语义色，`lineColor` 只改线色。
- 新增 `--vx-time-axis-*` 令牌。

## 0.14.0（2026-10-25）

- 新增 `vx-sticky` 吸顶容器：用 `scrollTop` 驱动，在文档流和 `fixed` 之间切换，吸顶后补等高占位。App 不支持 `position: sticky`，各端共用这一套。
- `offsetTop` 在安全区之外再让出距离，`suffix` 插槽决定吸到哪里结束，`refresh()` 供异步内容后重测。
- `zIndex` 默认 10。

## 0.13.0（2026-10-25）

- 新增 `vx-loading` 加载中：`ring` / `arc` / `bars` 三种形态，`row` / `column` 两种排列，三档尺寸、六种语义色。
- `overlay` 全屏浮层，层级 150，挡页面点击；`mask=false` 只去掉压暗，不放开点击。
- 新增 `vx-loadmore` 加载更多和 `vx-nomore` 没有更多，两者同尺寸同高，切换时不跳高度。
- 新增 `--vx-loading-min-width` / `-max-width` 和 `--vx-nomore-dot`。

## 0.12.0（2026-10-25）

- 新增 `vx-grid` / `vx-grid-item` 宫格：容器管底色、外框和圆角，格子管宽度、内部线和内容。
- `columns` 取 2–5，`index` 按行递增决定内部线；三档最小高度 72 / 88 / 104。
- 图标、图片和 `icon` 插槽三选一，新增 `--vx-grid-height-*` 和 `-media-*`。

## 0.11.0（2026-10-25）

- 新增 `vx-card` 卡片：头部、正文、底部三段，`avatar` / `title` / `meta` 组成头部；三档尺寸，`bodyPadded=false` 让内容贴边，`full` 用于通栏。
- 圆角统一到 `md` 8px，和按钮、输入框一致。
- 新增 `--vx-card-avatar-*` 和 `--vx-card-meta-max`。
- `vx-list-cell` 分割线新增 `dividerColor` / `dividerOpacity`。

## 0.10.0（2026-10-25）

- 新增 `vx-list-view` 列表分组：标题在卡片外，`variant="card"` 或 `plain`。
- 新增 `vx-list-cell` 列表行：`title` / `description` / `value`，三档行高 44 / 52 / 60（0.68.1 改 44 / 48 / 52）。
- 新增 `--vx-list-height-*`。

## 0.9.0（2026-10-24）

- 新增 `vx-toast` 轻提示：全屏浮层，图标加一句短文案，默认 2000ms 收起；`duration="0"` 常驻。
- 六种语义只决定默认图标，盒子固定用正文反相底，亮暗自动互换。
- 新增 `--vx-toast-icon-size` / `-min-width`；`vx-toast` 与 `vx-tips` 新增 `bgOpacity`。

## 0.8.0（2026-10-24）

- 新增 `vx-rate` 评分：`v-model` 绑分值，`count` 收敛到 1–10，`allowHalf` 半星，三档星形 20 / 24 / 28。
- 选中层按百分比裁出小数进度，`3.45` 也能如实显示；点按左右半区分别选半星和整星，也支持横向滑动。
- 新增 `--vx-rate-size-*` 和 `--vx-rate-gap`。

## 0.7.0（2026-10-24）

- 新增 `vx-tips` 消息提示：`top` 整条横幅，`center` / `bottom` 圆角浮层；`duration` 到点收起，`0` 常驻。
- 六种语义色沿用实心底加 `on-*` 前景；`zIndex` 默认 100。
- 新增 `icon` / `closable` / `offset` / `bgColor` / `color`、默认插槽和 `open()` / `close()`。

## 0.6.0（2026-10-24）

- 新增 `vx-footer` 页脚：版权、备案号和辅助链接；默认留在文档流，`fixed` 时贴安全区底部。
- 链接用 `links` 数组，相邻项自动加竖线，点击只抛 `click`，不内置跳转。
- 支持 `color` / `linkColor` / `borderColor` / `bgColor` 和默认插槽。

## 0.5.0（2026-10-24）

- 新增 `vx-badge` 徽章：计数、`max` 封顶、圆点、三档尺寸，solid / soft 两种形态。
- `absolute` 叠加到插槽右上角，`offsetX` / `offsetY` 调偏移，`ring` 用页面底色描边。
- 新增 `--vx-badge-height-*`（16 / 20 / 24）、`-font-*`（12 / 13 / 14）、`-dot-*`（6 / 8 / 10）。

## 0.4.0（2026-10-23）

- 新增 `vx-tag` 标签：solid / soft / plain 三种形态，六种语义色，三档尺寸，四种轮廓，可关闭。
- 控件高度统一到 28 / 32 / 36，按钮、输入框、标签共用；控件文案改用 `--vx-font-control-*`（13 / 14 / 16）。
- `vx-input` 内部间距收紧：单位与内容留 8px，清除图标和箭头对齐右侧基线。

## 0.3.0（2026-10-23）

- 首次发布，包含 `vx-button`、`vx-input`、`vx-textarea`、`vx-icon`。
- `vx-icon` 提供 core 112 与 extend 1000，regular / fill 两套，图标来自 Phosphor 2.1.2（MIT）。
- 设计令牌在 `libs/style/variables.css`，页面根节点用 `vx-theme-light` 或 `vx-theme-dark`。
