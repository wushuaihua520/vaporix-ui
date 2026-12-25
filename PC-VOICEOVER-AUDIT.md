# PC 无障碍 · VoiceOver 实测记录（第三十一批补充，2026-12-24）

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
