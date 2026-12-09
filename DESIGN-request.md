# 元汽UI · 网络请求模块

> 状态：**已实现并在 Web / iOS 模拟器 / 微信小程序实测通过**（`request`、`upload`、`download`、重试）
> 发版：**合并为 `0.94.0` 一次发**。原计划拆 `0.94.0`（request）+ `0.95.0`（upload / download / 重试），
> 实现后两个都在同一天做完并验完，拆版只会留下一份描述中间状态的 changelog，所以并成一次。
> 定稿日期：2026-12-09 · 实现日期：2026-12-09
> 关联文档：[`DESIGN.md`](./DESIGN.md)（设计系统）、`uni_modules/vaporix-ui/readme.md`（接入）

---

## 0. 一句话

在 `libs/` 下新增一个**接口模块**（不是组件），只做传输层：拼地址、序列化、超时、取消、去重、解信封、错误归一。业务信封、token、UI 提示全部留在应用侧。

---

## 1. 背景与边界

### 1.1 为什么不做成组件

`vx-*` 组件是视觉件，进「六族 60 件」清单，每件要配 `api/vx-<name>.md`、demo 页、`catalog.ts`、`pages.json`。网络请求没有视觉契约，塞进这条流水线是错配。

库已经有一条非 UI 的公共通道：`libs/` + demo 工程的 `pages/api`（JS API 浏览器）+ `pages/api-detail`（数据驱动，无 per-module 分支）。目前挂了 7 个模块：`theme`、`icons`、`locale`、`datetime`、`calendar`、`lunar`、`gesture`。

**本模块作为第 8 个 `libs/` 模块进入，不占组件数、不动分层表、不动免费/Pro 结构。** 按 `DESIGN.md`「组件分层」的第一条判断——免费件里没有能承载这个语义的东西——所以归**免费层**（MIT）。

### 1.2 为什么不独立成 `uni_modules` 包

最初考虑过 `vaporix-request` 独立包。否掉的理由：uni-app x 按引用编译，未被 `import` 的 UTS 文件不进产物，所以放在同一个包里，只用组件的用户边际成本接近 0；拆包只会增加安装摩擦和版本对齐成本。

> ⚠️ 该结论依赖「按引用编译」这一行为。实现前建议在真机包上抽一次体积对照（只装组件的包 vs 装了 request 的包），确认无隐性体积增长再最终锁定。

### 1.3 三条库内原则（不可违反）

| 原则 | 出处 | 对网络模块的约束 |
|---|---|---|
| **库不落盘** | `libs/locale.ts` 顶部原文 | 不读写 storage，token 由应用通过 `prepare` 注入 |
| **组件文案进语言包，开发者诊断不进** | `DESIGN.md`「语言与文案」 | 不内置任何错误文案，只给 `kind` / `code` |
| **不做隐藏全局状态** | 对外销售的库 | 无全局单例，`vxRequest()` 每次调用即一份实例 |

---

## 2. 决策记录

| # | 决策点 | 结论 | 原因 |
|---|---|---|---|
| 1 | 形态 | `libs/` 接口模块，不做组件、不做独立包 | 见 1.1、1.2 |
| 2 | 后端信封 | 统一，`{code, msg, data}`，**成功码 `0`** | 已确认 |
| 3 | 售卖定位 | 对外销售的库 | 默认零 opinion，任何意见必须显式开启 |
| 4 | 信封默认值 | **默认关闭**，一行开启 | 卖出去的库不能猜别人后端；猜错的成本是首日差评 |
| 5 | 信封注入方式 | **声明式配置**，不是回调 | 可文档化、可序列化，不踩 UTS 函数字段边角 |
| 6 | upload / download | 本期一起做，**仅单文件上传** | 多文件 `files[]` 各端行为未验证 |
| 7 | UI 三态 | 后置，且定为 **Pro 件** | `vx-loading` + `vx-no-data` + `vx-loadmore` 已能拼；按分层第 3 条归付费 |
| 8 | 实例构造 | **工厂函数** `vxRequest()`，不 export class | `libs/` 现无 class；工厂对实现方式前向兼容 |
| 9 | 错误载体 | reject **类型化对象**，不是 `Error` 实例 | UTS 跨端继承与字段附带别扭；业务本就该看 `kind` |
| 10 | 取消的错误上报 | **不进 `onError`** | 否则搜索框每敲一字就往埋点塞一条失败 |
| 11 | 文件拆分 | **单文件** `libs/request.ts`，纯函数在同一文件内用分段注释隔开 | 网络层无法单测，纯函数必须可断言；但两文件会让类型与函数互相循环引用，UTS 的再导出没有把握（见 10.1） |

### 变更记录

- **2026-12-09 第二批实现修订**（upload / download / 重试，后与第一批合并为 0.94.0）：
  - **`VxRetry` / `VxRequestConfig.retry` 回到契约**。0.94.0 移出去是因为当时不做，现在做了。
    只对 `network` / `timeout` 重试；`http` 不默认重试（401 和 503 该不该重试是业务判断，不是一个开关能定的）。
  - **新增 `VxRequestError.tempFile`**。下载失败时服务端已经把文件写下去了，路径得交回业务，
    但给它单独开一个错误类型不值当，所以做成可选字段，只有 download 的 http 失败会带值。
  - **`vxRequestRetryable()` 的参数从 `VxRequestError` 收窄成 `VxRequestErrorKind`**。判断只用这一项，
    收窄之后它才是真的纯函数，探针页也不必为测一个布尔值拼一整个错误对象。
  - **上传和下载不继承实例的 `timeout`**，默认用平台的 120000。接口 15 秒超时不该把上传 10MB 也掐掉。
  - **`onError` 从「每次尝试」改成「整次请求一次」**。重试三次的请求只该在埋点里出现一次；
    `onResponse` 保持每次响应都调，那是两件事。
  - **重试等待期也登记进取消表**。否则第一次失败到第二次发出之间有个空档，此时取消什么都不发生，
    请求会在用户离开后才发出去。
- **2026-12-09 实现修订**（以代码为准，逐条对应 0.94.0）：
  - **单文件落地**。原计划的 `request-core.ts` 取消，理由见 10.1。纯函数仍然 `export`，供探针页断言。
  - **去掉 `VxRetry` / `VxRequestConfig.retry`**。第一批不做重试；留一个不生效的字段比不留更糟，挪到第二批。
  - **`VxResponse` 去掉 `retry` 字段**，并新增 `VxRequestConfig.onResponse`。原契约里 `VxResponse` 没有任何消费方，是个悬空类型；`onResponse` 让它有了用处，也补上了「记录耗时 / 观察状态码」这个真实需求。
  - **`data` 不再承诺自动 stringify 数组**。Android 只接受 `UTSJSONObject` 或 `string`，类型上就不该放进数组；把 `any` 放开只会让错误推迟到运行期。改为在类型和文档里都要求业务自己 `JSON.stringify`。
  - **`VX_ENVELOPE_SUCCESS_DATA` 的 `successCodes` 是 `[1]`**，不是 `[0]`：布尔式信封里 `success: 1` 才是成功。原契约表格里三行都写 `[0]`，是排版时的笔误。
  - 探针页 56 条断言，分布在地址、query、请求头、信封、状态码与错误码、实例装配六组。
- **2026-12-09 修订**：业务码确认成功为 `0`，`successCodes` 默认从 `[0, 200]` 收窄为 `[0]`；预设 `VX_ENVELOPE_CODE_MSG_DATA` 同步收窄。
- 早期草案曾设计 `unwrap` 回调注入，因决策 3、5 被否，改为声明式 `envelope`。

---

## 3. 公共契约

### 3.1 完整签名

```ts
// ---------- 方法 ----------
export type VxRequestMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD'

// ---------- 错误 ----------
export type VxRequestErrorKind =
  | 'config'    // 参数不合法，没发出去
  | 'network'   // 没拿到响应：断网 / DNS / TLS
  | 'timeout'
  | 'http'      // 拿到响应，状态码不通过
  | 'parse'     // 期望 JSON 但不是
  | 'business'  // 信封判定的业务失败
  | 'cancel'    // 主动取消 / 被同 tag 顶掉 / prepare 中断

export type VxRequestError = {
  kind: VxRequestErrorKind
  /** 稳定码：ERR_CANCELED / HTTP_401 / TIMEOUT / NETWORK / PARSE / BIZ_<code> */
  code: string
  /** 0 表示没拿到响应 */
  status: number
  /** 业务消息（服务端原文），库不生成文案 */
  message: string
  /** 原始响应体，便于业务取错误详情 */
  body: UTSJSONObject | null
  /** 下载失败时已经落下的临时文件；其余失败为 undefined */
  tempFile?: string
  /** 发出去的那份参数，原样保留，便于排查 */
  options: VxRequestOptions
}

// ---------- 请求 ----------
export type VxRequestOptions = {
  url: string
  method?: VxRequestMethod
  query?: UTSJSONObject
  /** Android 只吃 UTSJSONObject 或 string；数组请自己 JSON.stringify 后传字符串 */
  data?: UTSJSONObject | string
  headers?: UTSJSONObject
  timeout?: number
  /** 取消与去重用的标；同一 tag 只有一个存活 */
  tag?: string
  /** 同名请求自动顶掉旧的，默认 false */
  dedupe?: boolean
}

export type VxResponse = {
  status: number
  headers: UTSJSONObject
  /** 解析出来的响应体，未解包 */
  body: UTSJSONObject | null
  /** 毫秒，从发起到回调 */
  duration: number
}

// ---------- 进度 ----------
export type VxProgress = {
  /** 0–100；total 未知时给 -1，不要给 0 */
  percent: number
  loaded: number
  total: number
}

// ---------- 上传 ----------
export type VxUploadOptions = {
  url: string
  /** 单文件。多文件（files[]）留到 1.x，各端未验证 */
  filePath: string
  /** 表单字段名，默认 'file' */
  name?: string
  formData?: UTSJSONObject
  headers?: UTSJSONObject
  timeout?: number
  tag?: string
  onProgress?: (progress: VxProgress) => void
}

// ---------- 下载 ----------
export type VxDownloadOptions = {
  url: string
  headers?: UTSJSONObject
  /** 建议传完整路径；传目录时文件名由服务端 Content-Disposition 决定，行为不确定 */
  filePath?: string
  timeout?: number
  tag?: string
  onProgress?: (progress: VxProgress) => void
}

export type VxDownloadResult = {
  tempFilePath: string
  filePath: string | null
  status: number
}

// ---------- 配置 ----------
export type VxEnvelope = {
  codeKey?: string        // 默认 'code'
  messageKey?: string     // 默认 'msg'
  dataKey?: string        // 默认 'data'
  successCodes?: number[] // 默认 [0]
}

export type VxRetry = {
  count?: number                // 默认 0
  kinds?: VxRequestErrorKind[]  // 默认 ['network', 'timeout']
  delay?: number                // 退避基数，默认 300，上限 8 倍
}

export type VxRequestConfig = {
  baseURL?: string
  timeout?: number
  headers?: UTSJSONObject
  /** 默认 null：原样返回响应体 */
  envelope?: VxEnvelope | null
  /** 默认不重试；只作用于 request 和 download */
  retry?: VxRetry
  /** 每次请求现算，注入 token。库自己不读存储。返回 null 即中断（reject 成 cancel） */
  prepare?: (options: VxRequestOptions) => VxRequestOptions | null
  /** 只在非 cancel 的错误上调用。库不弹 toast、不写日志 */
  onError?: (error: VxRequestError) => void
  /** 拿到响应就调用，解信封之前。记耗时、看状态码放这里 */
  onResponse?: (response: VxResponse) => void
  validateStatus?: (status: number) => boolean  // 默认 200–299
}

// ---------- 实例 ----------
export type VxRequest = {
  request(options: VxRequestOptions): Promise<any>
  get(url: string, query?: UTSJSONObject, headers?: UTSJSONObject): Promise<any>
  post(url: string, data?: UTSJSONObject, headers?: UTSJSONObject): Promise<any>
  put(url: string, data?: UTSJSONObject, headers?: UTSJSONObject): Promise<any>
  patch(url: string, data?: UTSJSONObject, headers?: UTSJSONObject): Promise<any>
  /** 不叫 delete：保留字对手写补全和 codegen 都别扭 */
  del(url: string, data?: UTSJSONObject, headers?: UTSJSONObject): Promise<any>
  upload(options: VxUploadOptions): Promise<any>
  download(options: VxDownloadOptions): Promise<VxDownloadResult>
  /** 不传 tag 取消全部 */
  abort(tag?: string): void
  /** 派生：继承 headers / envelope / retry，覆盖其余 */
  create(config: VxRequestConfig): VxRequest
}

/** 工厂。刻意不 export class */
export function vxRequest(config?: VxRequestConfig): VxRequest

// ---------- 预设 ----------
/** code / msg / data，成功码 [0] */
export const VX_ENVELOPE_CODE_MSG_DATA: VxEnvelope
/** code / message / data，成功码 [0] */
export const VX_ENVELOPE_CODE_MESSAGE_DATA: VxEnvelope
/** success / message / data，成功码 [1] */
export const VX_ENVELOPE_SUCCESS_DATA: VxEnvelope
```

### 3.2 为什么是工厂 + `type`，不是 `class`

`libs/` 现有的导出只有两种形态：`vx*` 函数和 `Vx*` 类型（`datetime` / `calendar` / `lunar` / `form` 全部如此，一个 class 都没有）。对外卖，公共面越统一越好。

另有一个实用理由：如果 UTS 在 Android 上对闭包捕获可变 `Map` 有限制，改为 `class` 只需换实现，**公共 API 一个字都不用动**；反过来先暴露 `new VxRequest()` 就把实现方式锁死了。

### 3.3 为什么 reject 类型化对象而不是 `Error`

UTS 里 `Error` 的跨端继承和自定义字段附带都别扭，而业务判断本来就该看 `kind` / `code`，不该看 `instanceof`——主流封装（如 uView 的 `HttpError`）实际也是判 `error.code`，不是判类型。

代价是没有堆栈。补偿：`onError` 能拿到完整 `options`，`VxRequestError` 也带 `options` 和 `body`，定位够用。

---

## 4. 信封

### 4.1 判定顺序（顺序本身是契约）

1. `status` 不在 `validateStatus` → **`http`**，**不看信封**
   （500 带 JSON 不该报成业务错）
2. 有 `envelope` → 读 `code`
   - 不在 `successCodes` → **`business`**，`code` 为 `BIZ_<业务码>`，`message` 取 `messageKey`
3. 通过 → resolve **`body[dataKey]`**（不是整个 body）
4. 无 `envelope` → resolve 整个 `body`

### 4.2 预设

| 预设 | codeKey | messageKey | dataKey | successCodes |
|---|---|---|---|---|
| `VX_ENVELOPE_CODE_MSG_DATA` | `code` | `msg` | `data` | `[0]` |
| `VX_ENVELOPE_CODE_MESSAGE_DATA` | `code` | `message` | `data` | `[0]` |
| `VX_ENVELOPE_SUCCESS_DATA` | `success` | `message` | `data` | `[1]` |

`successCodes` 可覆盖。默认 `[0]` 是按本项目后端定的，**不是通用默认**——文档里必须写清楚这一点，否则用户会以为 `0` 是普适约定。

### 4.3 接入示例（应用侧）

```ts
// api/request.uts —— 应用自己的模块
import { vxRequest, VX_ENVELOPE_CODE_MSG_DATA } from '@/uni_modules/vaporix-ui/libs/request'

export const request = vxRequest({
  baseURL: 'https://api.example.com',
  envelope: VX_ENVELOPE_CODE_MSG_DATA,
  prepare: (options) => {
    const raw = uni.getStorageSync('token')
    if (raw == null || typeof raw != 'string') return options
    if ((raw as string).length == 0) return null   // 未登录：直接中断
    options.headers = UTSJSONObject.assign(options.headers ?? new UTSJSONObject(), {
      authorization: 'Bearer ' + (raw as string)
    })
    return options
  },
  onError: (error) => {
    if (error.kind == 'http' && error.status == 401) {
      // 跳登录，由应用决定
    }
  }
})
```

> 注意 `prepare` 里读 storage 是**应用**的行为，不是库的行为。库本身不碰存储。

### 4.4 为什么不做 `unwrap` 回调

声明式配置能覆盖绝大多数后端；闭包一旦进公共 API，就没法在文档里讲清"什么时候被调用几次"。真遇到怪信封，业务在自己的 api 层做一次后处理更干净。

这是对表面面积的克制，不是能力缺失——真有需求，1.x 再加不破坏兼容。

---

## 5. 上传与下载

### 5.1 平台差异（官方签名核对结果）

| | `request` | `uploadFile` | `downloadFile` |
|---|---|---|---|
| 响应体 | `dataType:'json'` 自动解析 | **`data: string`，没得选** | **没有响应体** |
| 非 2xx | 走 `success`，自己判 `statusCode` | 同左 | **同左，会把 404 错误页当文件存下来** |
| 进度 | 无 | `task.onProgressUpdate` | `task.onProgressUpdate` |
| 进度字段 | — | `progress` / `totalBytesSent` / `totalBytesExpectedToSend` | `progress` / `totalBytesWritten` / `totalBytesExpectedToWrite` |
| 默认超时 | 60000 | **120000** | **120000** |
| 取消 | `RequestTask.abort()` | `UploadTask.abort()` | `DownloadTask.abort()` |

三者 Vapor 模式的最低版本一致：Web 4.0 / 微信 4.41 / 支付宝 5.31 / Android 3.91 / iOS 4.11 / 鸿蒙 5.0。
库的 `engines` 已要求 `uni-app-x ^5.31`，**高于所有平台底线，无需额外版本门槛**。

### 5.2 必须抹平的四件事

1. **upload 自己 `JSON.parse` 再走信封。** `data` 是 `string` 且没有 `dataType` 选项；parse 失败按 `parse` 错误 reject，**不要静默返回字符串**。这样 `request` 与 `upload` 的解包行为一致。
2. **download 必须校验 `statusCode` 并 reject**，同时把 `tempFilePath` 带在错误里交给业务。这是最容易出事的地方——不校验的话，用户"下载成功"拿到的是一个 HTML 错误页。
3. **进度字段归一。** 两条链路字段名完全不同（`*ToSend` vs `*ToWrite`），统一成 `VxProgress`。`total` 为 0 时 `percent` 给 `-1`，**不要给 `0`**（否则 UI 卡在 0 看起来像失败）。
4. **取消后回调和进度仍会触发**，必须用标志位 guard，否则会重复 resolve、或取消后还往进度条上写。

### 5.3 兜底规则

- **upload 永远不重试**（非幂等，重传会在服务端留脏数据）。配置里写了也忽略，`allowRetry` 直接传 false。
- **download 可重试**（幂等），走和 `request` 同一套退避。
- **download 不套信封**（没有 body 可解），只看 `statusCode`。
- 不传 `timeout` 时用平台的 120000，且**不继承实例的 `timeout`**：接口超时和传文件超时不是一回事。
- **取消在重试等待期同样有效**：等待也登记进取消表，否则用户离开后请求还会再发一次。

---

## 6. 错误与取消

| 场景 | `kind` / `code` | 进 `onError` |
|---|---|---|
| 断网、DNS、TLS | `network` / `NETWORK` | 是 |
| 超时 | `timeout` / `TIMEOUT` | 是 |
| 401 / 500 | `http` / `HTTP_401` | 是 |
| 信封业务码不通过 | `business` / `BIZ_10086` | 是 |
| 期望 JSON 拿到 HTML | `parse` / `PARSE` | 是 |
| `abort()` 或被 `dedupe` 顶掉 | `cancel` / `ERR_CANCELED` | **否** |
| `prepare` 返回 null | `cancel` / `ERR_CANCELED` | **否** |

**cancel 不进 `onError`** 是刻意的：否则搜索框每敲一个字就往埋点里塞一条"失败"，数据全废。这一点主流封装通常把判断推给业务，本模块自己消化。

---

## 7. 平台约束清单（UTS 硬坑）

实现时必须遵守，文档必须写明：

| 约束 | 事实 | 应对 |
|---|---|---|
| `data` 类型 | Android 只接受 `UTSJSONObject` 或 `string`（ArrayBuffer 4.51+） | 类型收窄；数组由库 `JSON.stringify` 并补 content-type |
| `header` 类型 | 是 `UTSJSONObject`，**不是** `Record<string,string>` | 配置与入参统一用 `UTSJSONObject`；对象字面量可直接赋值 |
| 无拦截器 | `uni.request` 只接受 `success/fail/complete`，返回 `RequestTask` | 全部在 Promise 层实现，只用 `abort()` |
| 取消不 reject | `abort` 只结束 task | 包装层自己 reject 成 `cancel`，否则页面会转圈到超时 |
| Web CORS | App 无 CORS，Web 有 | 文档标注，不做自动重试 |
| 小程序域名白名单 | 未配域名直接 fail，重试无效 | 重试必须可关 |
| 泛型必须显式 | 官方要求写 `uni.request<T>(options)`，否则 Android `res.data` 退化为 `any` | 库里统一按 `UTSJSONObject` 处理，不依赖泛型 |
| Web 没有 `JSON.parseObject` | 实测是 `undefined`，调用直接 TypeError | 解析走 `vxRequestParseObject`：先 parseObject，失败退回 `JSON.parse` |
| iOS 的 `dataType: 'json'` 遇非 JSON 体走 fail | errMsg `invalid json`，状态码一起丢 | 声明 `dataType: 'text'` 且两种响应形态都接；解析自己做 |
| 下载 4xx 的平台差异 | Web / 小程序走 success（带 statusCode）；iOS 走 fail（无 statusCode、无 tempFilePath） | 状态码校验保留给前者；后者报 `network`，属平台限制，文档写明 |
| 泛型解析仅 Android | `UTSJSONObject.parse<T>()` 官方只支持 Android（Web/iOS/鸿蒙 标 `x`） | **库不做泛型解包**，返回 `any`（实为 `UTSJSONObject`），类型收口交应用 |

### 类型收口的定位

**库只保证传输层正确，类型收口是应用的职责。** 强行在库里做泛型解包，会在 iOS / 鸿蒙上埋一颗静默降级的雷。这一点必须写进 `readme.md`，否则会被当成 bug 报上来。

---

## 8. 非目标

| 不做 | 原因 |
|---|---|
| 内置 token 存储 / 刷新 | 违反「库不落盘」；刷新并发去重是应用级策略 |
| 内置 `showToast` / `showLoading` | 库不弹 UI；由 `onError` 里业务决定 |
| 全局单例 | 对外卖不能有隐藏全局状态 |
| 内置错误文案 / 进语言包 | 网络错误文案强依赖业务语境 |
| 并发队列 | 小程序并发上限 10 是平台事实，库排队只会把问题藏起来 |
| 关闭 `sslVerify` 的开关 | 卖出去的库不提供降低安全默认值的开关 |
| 多文件上传 | `files[]` 各端行为未验证，1.x 再加 |
| `getNetworkType` 等辅助 | 直接调 `uni.*` 即可，不膨胀表面 |
| UI 三态 | 后置，且归 Pro 件（见决策 7） |

---

## 9. 发版计划

| 版本 | 内容 | 状态 |
|---|---|---|
| **0.94.0** | `request` / `get` / `post` / `put` / `patch` / `del` / `upload` / `download`、信封、取消、去重、错误模型、进度归一、`retry`、探针页、readme、demo 接口页、docs 站指南 | **已完成并发版**；三端实测通过 |
| **1.x** | 多文件上传、`unwrap` 逃生口、UI 三态（Pro） | 有真实需求再加 |

> 原计划是拆两版，理由是「upload / download 验证周期长一个量级」。实际做下来两个都在当天验完了，
> 拆版反而要维护一份没人跑过的中间状态，所以合并。以后再有大改动，仍然按「先小版跑通再加」来。

---

## 10. 落地清单

### 10.1 文件结构

```
uni_modules/vaporix-ui/libs/
└── request.ts          单文件：类型 + 预设 + 纯函数 + vxRequest（约 600 行，对齐 qrcode.ts 的单文件风格）
```

原计划拆成 `request.ts` + `request-core.ts`，实现时否掉了：类型定义在两个文件之间会形成循环依赖
（`request-core` 要用 `request` 的类型，`request` 又要用 `request-core` 的函数），而 UTS 里
`export type { X } from './y'` 这种再导出没有把握。改成单文件后，目标仍然达成——纯函数照样
`export` 出来给探针页断言，只是不靠文件边界来划分内外。

**拆分的初衷是「可断言」，不是「多一个文件」。** 网络层在 uvue 里无法跑真实单测；
把纯计算单独成段并用探针页覆盖，**不打一次网络也能覆盖大部分分支**。

### 10.2 登记清单

| # | 文件 | 改动 | 版本 |
|---|---|---|---|
| 1 | `libs/request.ts` | 新增（公共面 + 纯函数，单文件） | 0.94 |
| 2 | `pages/api/shared/modules.ts` | 加 `requestModule` 条目 + 第 4 分组「网络与数据」 | 0.94 |
| 3 | `messages/zh-Hans.ts` / `zh-Hant.ts` / `en.ts` | `api.request.name`、`api.request.summary`、`api.group3`，并更新 `api.heroLead` 的模块列举 | 0.94 |
| 4 | `pages/probe/net/` | 新增探针页（56 条纯函数断言，无网络） | 0.94 |
| 5 | `readme.md` | 「网络请求」一节（含类型收口说明） | 0.94 |
| 6 | `changelog.md` | 0.94.0 条目 | 0.94 |
| 7 | `package.json` / `manifest.json` | 0.94.0；manifest 顺带从 0.80.0 对齐 | 0.94 |
| 8 | docs 站 `content/zh-CN/request.md` + `content/en-US/request.md` | 新增指南 | 0.94 ✅ |
| 9 | docs 站 `src/docs/nav.ts` + `src/locales/{zh-CN,en-US}.ts` | `nav.request`、`meta.request`、`docsIndex.request` | 0.94 ✅ |
| 10 | `libs/request.ts` | 追加 `upload` / `download` / `retry` | 0.95 |
| 12 | `pages/probe/net/` | 追加真机进度 / 取消用例 | 0.95 |

`pages/api-detail` **不用改**——完全数据驱动，加条目自动出页面（`apiModuleName` 走 `api.<key>.name`，缺失回落字面值）。

### 10.3 文档放哪

文档站原本只有 `docs` / `components` 两个分区，`libs` 模块（datetime、lunar、locale…）在文档站上没有页面，只在 demo 工程的 JS API 页能翻。

0.94.0 补上了：新增 **`api` 分区**，8 个模块各一页（中英双语），路由 `/api/:slug`，内容放 `content/<locale>/api/` 下避免和同名组件的 slug 撞文件。`/docs/request` 保留跳转。开工时先把它当成「网络请求先挂 `docs/` 下」，等补齐 7 个老模块后一并迁到 `api`。

### 10.4 顺带的卫生问题

`manifest.json` 的 `versionName` 仍是 `0.80.0`，`package.json` 已 `0.93.0`。发版前对齐。

---

## 11. 验证方案

### 11.1 探针页（`pages/probe/net/`，无网络）

照抄 `pages/probe/box` 的样式：逐条打印「期望 / 实际」，全部在 `setup` 里一次算完，不联网、不测量、不依赖时序。

**共 66 条，分七组**：

| 分组 | 条数 | 覆盖 |
|---|---:|---|
| 01 地址拼接 | 10 | 绝对地址三种前缀；base 与路径的斜杠四种组合；绝对地址不拼 baseURL；只有 query 时不补斜杠 |
| 02 query 序列化 | 12 | `null` / `NaN` / 对象跳过；`0` 与 `false` 保留；中文与 `&` 的编码；已有 `?` 时用 `&` 接 |
| 03 请求头合并 | 4 | 后传覆盖先传；不冲突的键保留；不改调用方传进来的那份；两边都空 |
| 04 信封 | 10 | `code:0` 成功、`code:200` 失败、`successCodes` 覆盖、字符串 `"0"`、缺 code、缺 data、布尔预设 |
| 05 状态码与错误码 | 15 | 2xx 边界；七类 `kind` 的稳定码；消息截断；失败消息「业务优先、原始文本兜底」 |
| 06 进度与重试 | 10 | 进度换算与回退、`cancel` 不重试、退避封顶 |
| 07 实例装配 | 5 | 十个方法齐全、`create` 返回新实例、不传配置可用、取消不存在的 tag 不报错 |

原来的「取消 guard」和「进度归一」两条没进探针页：它们要先造一个假 task，属于传输层而不是纯函数，
放进探针页会把「纯函数断言」这件事搅浑。

### 11.1.1 实现期的额外验证

uvue 在 HBuilderX 外跑不起来，所以纯函数在实现时还有一道额外校验：

- 用 `tsc --noEmit` + 手写的 `UTSJSONObject` / `uni` 桩做类型检查（能抓拼写、签名、空值收窄）。
- 把 `request.ts` 编成 CommonJS，配一个 `UTSJSONObject` 的 JS 垫片，用 Node 把同一批断言跑一遍。
  这一步在写探针页之前就抓出了「信封参数漏传」这类错误。

两道校验都不能替代真机编译，但能把「纯函数写错」和「UTS 编译问题」拆开，排查时不用两头猜。

这一步抓到的第一个真 bug 值得记下来：

> `abortTag` 原本写成「边遍历 `tracks` 边 abort」。`abort()` 会同步触发 `fail` 回调，回调里的
> `untrack()` 会重写 `tracks`；第一轮之后列表变短，循环条件当场不成立，**其余同名请求既没被
> abort、也丢掉了 abort 入口**，会一直挂到超时。改成先算好「留下的那一份」再逐个 abort。
>
> 这个 bug 纯函数断言和探针页都照不出来——它要造一个假 task 才能复现。所以做 upload / download
> 时，取消与进度的用例是先于实现写好的。

### 11.2 真机手测

- 上传：小文件成功、大文件进度、中途取消、服务端 500
- 下载：200 正常、**404（必须 reject 而不是存档）**、中途取消、`filePath` 传目录
- 断网、超时、弱网重试

### 11.3 为什么这对卖出去的库更重要

用户提 issue 时，能让他跑探针页复现，而不是让他"描述现象"。

---

## 12. 实测结论与遗留

### 12.1 已实测（Web / iOS 模拟器 / 微信小程序）

| 项 | 结果 |
|---|---|
| HBuilderX 编译 | **三端通过**。Web（VDOM）、iOS 模拟器、mp-weixin 均编译成功，59 个页面全过；闭包捕获可变 `tracks`、对象字面量赋给 `UTSJSONObject`、`uni.request` 选项字面量、`setTimeout` 都没问题 |
| 探针页（纯函数） | Web **66 / 66**、iOS **66 / 66**、小程序 **66 / 66**；嵌套 `v-for`、`computed` 依赖模块级常量都正常 |
| 真实请求 | 三端一致：信封取值、业务码判 `business`、404 判 `HTTP_404` 且 `message` 带 HTML 原文 |
| 下载 | 2MB 落盘 + 进度可用，三端通过 |
| 取消 | 三端：`abort(tag)` reject 成 `cancel / ERR_CANCELED` |
| 下载 404 | Web / 小程序：`http / HTTP_404`，`tempFile` **有**；iOS：`network`，`tempFile` **无** |
| `onProgressUpdate` 字段名 | **三端都可用**，按字节归一后小程序回调 33 次 |
| 进度末次 | **小程序不保证是 100**：同一份代码两次跑出 97 和 100。业务要收尾进度得自己在 `then` 里补，别等回调 |

### 12.2 实测推翻的两个假设

1. **`JSON.parseObject` 不是跨端的。** Web 上是 `undefined`，调用直接 TypeError。修法：`vxRequestParseObject` 先试它，失败退回 `JSON.parse`。
2. **`dataType: 'json'` 不能用来区分错误体。** iOS 上遇非 JSON 响应体直接走 `fail`（errMsg `invalid json`），状态码一起丢掉——修之前 404 会被报成 `network`。改成按文本收、自己解析，`request` 和 `upload` 因此走同一条路径。另外 `dataType: 'text'` 也不阻止平台把 JSON 体解析成对象，所以两种形态都要接。

第三条不算推翻，是确认了平台差异：**下载 4xx 在 Web / 小程序走 `success`，在 iOS 走 `fail`**。前者靠状态码拒掉并能拿到 `tempFile`，后者只能报 `network`。

### 12.3 仍未覆盖

| 项 | 状态 | 处理 |
|---|---|---|
| Android / 鸿蒙编译与运行 | **未验证** | 本机没有 Android 模拟器和鸿蒙 hdc（见 `.cursor/rules/three-platform-verify.mdc` 的环境边界），结论不能拿 iOS 或 Web 顶替 |
| 上传的真实网络路径 | **未实测** | 上传需要真实文件路径，本轮没有可复现的选文件流程；`upload` 的解析与判定和 `request` 共用，风险集中在选文件那一侧 |
| 「未被 import 的 UTS 不进产物」的体积结论 | **未验证** | 真机包体积对照 |
| 多文件上传 `files[]` 各端行为 | 未调研 | 1.x 前调研 |
| 是否需要 `unwrap` 逃生口 | 观察中 | 有真实需求再加，不破坏兼容 |
| docs 站「网络请求」指南 | **已补** | 中英双语；`vite build` 通过，232 个静态页含新增两页 |
| 多文件上传 `files[]` 各端行为 | 未调研 | 1.x 前调研 |
| 是否需要 `unwrap` 逃生口 | 观察中 | 有真实需求再加，不破坏兼容 |

---

## 附：与主流封装的取舍对比

| 案例 | 值得借鉴 | 不采用 |
|---|---|---|
| [uView Pro X `http`](https://uts.uviewpro.cn/zh/request/best-practice.html) | `create()` 派生实例、`defaults` 深合并、`HttpError` 统一错误、取消不算错误 | 拦截器只能 `use` 不能 `eject`（数组只增不减）；`create()` 不继承拦截器；拦截器里读 storage；单例 `setDefaults` 污染全局 |
| [ux-request](https://ext.dcloud.net.cn/plugin?id=15690) | 用类 + `override` 写拦截器，编译期可查签名 | 主要面向 vue 版 uni-app，UTS 侧需重写 |
| [kux-request](https://ext.dcloud.net.cn/plugin?id=16177) | `sync` / `async` 两种拦截、`abort()` 中断 | API 面积偏大 |

> **许可提醒**：以上均为第三方项目，逻辑可参照，**代码不可直接搬入 MIT 库**，除非授权兼容。

---

## 参考

- [uni.request](https://doc.dcloud.net.cn/uni-app-x/api/request.html)
- [uni.uploadFile](https://doc.dcloud.net.cn/uni-app-x/api/upload-file.html)
- [uni.downloadFile](https://doc.dcloud.net.cn/uni-app-x/api/download-file.html)
- [UTSJSONObject](https://doc.dcloud.net.cn/uni-app-x/uts/buildin-object-api/utsjsonobject.html)
- [uni-app x 联网教程](https://doc.dcloud.net.cn/uni-app-x/tutorial/request.html)
