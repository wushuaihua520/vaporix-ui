## 0.99.0 (2026-12-15)
- 新增图表令牌：`--vx-chart-1` 到 `--vx-chart-6`、`--vx-chart-grid`、`--vx-chart-axis`，亮暗各一套；
  分类色独立于语义色，不借用 primary / success / warning 表达数据系列。
- 只加令牌，不加免费组件；免费层仍是 63 件。配套 Pro 1.50.0 的 `vx-chart`，Pro 依赖本版本及以上。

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
