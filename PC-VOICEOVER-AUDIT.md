# PC 无障碍 · 真实 VoiceOver 实测记录

## 第三十一批补充（2026-12-24）

- 环境：macOS 27.2.1、VoiceOver 10、Chrome（Playwright headed，1440×1000）、H5 页面 `pages/demo/pc-a11y-closeout/pc-a11y-closeout`。
- 方法：在 VoiceOver Utility → 通用里用 AXPress 打开「允许使用AppleScript来控制旁白」；CUA 权限为 accessibility=true、screenRecording=true（systemInput=false）。用 Playwright 把 Chrome 带到前台并 focus 目标，等待播报后用 `osascript -e 'tell application id "com.apple.VoiceOver" to get content of last phrase'` 读取真实 `last phrase`。没有伪造 VoiceOver 文字。
- 真实播报（原文）：

| 触发 | VoiceOver last phrase |
| --- | --- |
| 页面加载 | 无障碍收尾 · 跨组件验收 网页内容 |
| focus 打开 Modal 按钮 | 打开 Modal 按钮 |
| NumberBox，`invalid=true` | 22.2% 无效的数据 步进器 |
| NumberBox，`invalid=false` | 22.2% 步进器 |
| focus 第一个 checkbox | 邮件通知 已勾选 复选框, 组 通知渠道 组 |
| focus 第一个 radio | 自提 已选择 单选按钮, 组，第1项（共2项） 交付方式 单选按钮组 |
| focus 第一个 tab | 概览 已选择 标签, 组，第1项（共2项） 内容页签 标签页组 |
| focus CollapseItem 标题 | 无障碍收尾折叠项 展开后正文用标题命名 region 已展开 按钮 |
| 打开 Modal | Modal 收尾验收 对话框 包含3个项目 在 Modal 内打开第二层 Modal 按钮 |
| Modal 内 Esc | 打开 Modal 按钮 |

- 结论：真实 VoiceOver 能读到 CheckboxGroup / RadioGroup / Tabs 的组名、dialog 名称与展开状态；NumberBox 的「无效的数据」随 `aria-invalid` true→false 消失；Modal 按 Esc 后回到 opener 并读 opener 名称。
- 边界：VoiceOver 的焦点在 CollapseItem 的 disclosure button 上，因此只读到按钮的「已展开」；正文的 `role=region` / `aria-labelledby` 用 Chrome `ariaSnapshot` 验证，不把这次 last phrase 当作 region 进入后的独立读数。`perform command`（VoiceOver Commander）在该 macOS 27 VoiceOver 10 上返回 AppleScript type 4 错误，没用它做光标遍历；因此这是真实 VoiceOver 的定点播报验收，不是全页面逐项人工走查。
- 未覆盖：NVDA（无 Windows）、iOS VoiceOver / 真机读屏。

- 测试后收尾：已退出 VoiceOver 主进程、关闭 VoiceOver Utility，并把「允许使用AppleScript来控制旁白」恢复为 0；未改动用户系统级授权。

## 第三十九批 · 导航组件真实 VoiceOver 补充（2026-12-28）

- 设备：真实 MacBook Pro（Mac17,9、Apple M5 Pro、48 GB），macOS 27.2.1（26B131）、VoiceOver 10；真实 Google Chrome 159.0.8154.108（Playwright headed、1440×1000）打开本地 H5，不是模拟器、不是 Playwright WebKit。
- 授权与方法：用户在本机通过 VoiceOver Utility → 通用开启「允许使用AppleScript来控制旁白」。用 Playwright 把真实 Chrome 带到前台并给真实 DOM 目标焦点 / 按 Tab / 触发页面按钮，用 `osascript -e 'tell application id "com.apple.VoiceOver" to get content of last phrase'` 读取真实播报；不可聚焦的禁用项与静态当前项另用 VoiceOver cursor 的 `move right` 读取。没有手写、伪造或从 DOM 拼装播报文本。`last phrase` 是异步分段的，脚本最多等约 4.8 秒；第一轮因恰好读到空值误报一次，延后重跑 35/35 全过（不是产品失败）。
- 覆盖：`vx-breadcrumb` 21 条、`vx-nav-menu` v2 8 条、`vx-app-shell` 6 条，共 **35 条断言、35 条通过**。脚本：`vaporix-ui-pro/.qa/pc-review-39/voiceover-navigation-suite.mjs`；日志：`vaporix-ui-pro/.qa/pc-review-39/voiceover-navigation-suite.log`。

### vx-breadcrumb（21 条）

| 触发 | VoiceOver 实际 last phrase |
| --- | --- |
| 主实例带 `aria-label="后台路径"` 的 navigation | 后台路径 导航 |
| focus 工作区祖先 | 工作区 按钮 列表 4个项目 |
| focus 订单祖先 | 订单中心 按钮 |
| cursor right 到禁用归档 | 归档 变暗 按钮 3项（共4项） |
| cursor right 到静态 current | 订单详情 当前页面 组 （4/4） 4项（共4项） |
| focus 长文案祖先 | 客户分群与复购分析（很长很长的面包屑文案，用来验证单行省略与完整读屏名称） 按钮 列表 12个项目 |
| focus 显式 `ariaLabel` 项 | 读屏名称 按钮 列表 4个项目 |
| focus key-only 项 | key-only 按钮 |
| cursor 右移两次到 current 的显式 `ariaLabel` | 当前读屏名称 当前页面 组 （4/4） 4项（共4项） |
| 英文空路径的 navigation | Breadcrumb navigation 导航 |
| cursor right 到英文空文案 | No breadcrumb items |
| focus 面包屑前站 | 焦点前站 按钮 |
| Tab 进入第一个祖先 | 工作区 按钮 列表 4个项目 |
| Tab 进入第二个祖先 | 订单中心 按钮 |
| Tab 离开面包屑 | 焦点后站 按钮 |
| focus 待删除的订单祖先 | 订单中心 按钮 列表 4个项目 |
| 删除获焦订单后的落点 | 工作区 按钮 |
| focus 待禁用的订单祖先 | 订单中心 按钮 |
| 禁用获焦订单后的落点 | 工作区 按钮 |
| focus 待清空的订单祖先 | 订单中心 按钮 |
| 同步清空后的根落点 | 后台路径 导航 |

### vx-nav-menu v2（8 条）

| 触发 | VoiceOver 实际 last phrase |
| --- | --- |
| focus 当前叶项（roving 停靠点） | 深层归档订单 当前页面 按钮 |
| focus 已展开分支 | 深层工作区 已展开 按钮 列表 3个项目 |
| focus 已折叠分支 | 深层报表 已折叠 按钮 列表 2个项目 级别2 |
| focus 当前项后作为 cursor 起点 | 深层归档订单 当前页面 按钮 列表 2个项目 级别5 |
| cursor right 到禁用行 | 深层废弃订单 变暗 按钮 2项（共2项） |
| focus 分组前首项 | 分组前概览 按钮 列表 6个项目 |
| cursor right 到分组标题 | 运营分组（读屏） 组 2项（共6项） |
| 继续 cursor right 到嵌套分支 | 运营明细分支 已展开 按钮 1项（共2项） |

### vx-app-shell（6 条）

| 触发 | VoiceOver 实际 last phrase |
| --- | --- |
| focus skip link | 链接 跳到主要内容 |
| focus 展开状态的收藏侧栏 toggle | 收起侧栏 已展开 按钮 |
| focus 当前导航项 | 订单 当前页面 按钮 运营后台主导航 导航 |
| focus 长文案导航项 | 客户分群与复购分析（长文案，用来验证单行截断与读屏完整名称） 按钮 |
| focus 禁用导航项 | 报表（已停用） 变暗 按钮 |
| skip link 按 Enter 后 | 运营工作台内容 主体内容 |

- 额外探测（不计入 35 条断言）：同步 / 异步清空后根读到 `后台路径 导航`；异步恢复稳定后回到 `订单中心 按钮 列表 4个项目`（`.qa/pc-review-39/voiceover-edge.log`）。真实的异步瞬态不单独写 PASS。
- 结论：35 条真实 VoiceOver 断言覆盖面内，命名、角色、列表数量、当前页、禁用「变暗」、展开 / 折叠、分组名、长文案全文、英文空态、Tab 跳过与焦点交接均按预期读出；本批未发现需要改组件代码的 VoiceOver 缺陷。
- 边界：这是真实 VoiceOver 的定点与 cursor 补充验收，不是一位读屏用户的全站人工走查。VoiceOver 把静态 `listitem[aria-current=page]` 读作「组」，这里保留原话，不用 ARIA 英文名替换。Safari 真实 App 未做：Safari 的 AppleEvents 自动化审批未取得，未继续 / 未绕过；真实 iOS / Android / 鸿蒙设备和 Windows / NVDA 仍无环境。模拟器中的 VoiceOver 不计入本批。
- 测试后收尾：已退出 VoiceOver 主进程并把「允许使用AppleScript来控制旁白」恢复为 0（`/var/db/Accessibility/.VoiceOverAppleScriptEnabled` 已移除）；Safari 自动化授权弹窗按「不允许」关闭，Safari 没有留下权限或测试页。没有改动其它系统级授权。
