/**
 * 网络请求的传输层：拼地址、序列化、超时、取消、去重、解信封、错误归一。
 *
 * 只做传输，不碰业务。token 怎么取、401 怎么跳、失败怎么提示，都在应用侧。
 * 三条边界来自库的既有原则：库不落盘（token 由 prepare 注入）、不内置文案（只给 kind / code）、
 * 不留隐藏全局状态（vxRequest() 每次调用都是一个独立实例）。
 *
 * 信封默认关闭。对外销售的库不能猜别人的后端：把 code 200 当成功的项目同样存在，
 * 默认开信封会让首次接入变成一堆业务错误。要用就一行传 VX_ENVELOPE_CODE_MSG_DATA。
 *
 * 类型收口是应用的职责，不是库的：跨端把 UTSJSONObject 转成具体 type，官方只在 Android
 * 提供 UTSJSONObject.parse<T>()，Web / iOS / 鸿蒙 都标 x。库里强行解包会在 iOS 上静默降级，
 * 所以 request() 交回响应体本身，业务用 as 收口。这条写进 readme，否则会被当成 bug 报上来。
 *
 * 平台底座：uni.request 没有拦截器，只给 success / fail / complete 和一个 RequestTask。
 * 过滤、解包、取消语义全部在这一层用 Promise 重建，底层只用到 RequestTask.abort()。
 */

/** 默认超时，和 uni.request 的默认值一致。传 0 或负数按默认处理，避免变成「立刻超时」。 */
export const VX_REQUEST_TIMEOUT = 60000

/**
 * 传文件的默认超时，和 uni.uploadFile / downloadFile 的默认值一致。
 * 传文件可能很慢，所以它不继承实例的 timeout —— 接口 15 秒超时不该把上传 10MB 也掐掉。
 */
export const VX_TRANSFER_TIMEOUT = 120000

/**
 * 默认信封：{ code, msg, data }，0 表示成功。
 *
 * 0 是本项目后端的约定，不是通用默认。别的后端常用 200 或 true，
 * 所以 successCodes 必须可覆盖；文档里也要写明这一点，否则会被当成普适规则抄走。
 */
export const VX_ENVELOPE_CODE_MSG_DATA: VxEnvelope = {
	codeKey: 'code',
	messageKey: 'msg',
	dataKey: 'data',
	successCodes: [0]
}

/** 同上，消息字段叫 message。 */
export const VX_ENVELOPE_CODE_MESSAGE_DATA: VxEnvelope = {
	codeKey: 'code',
	messageKey: 'message',
	dataKey: 'data',
	successCodes: [0]
}

/** 布尔式的信封：{ success, message, data }，success 为 true 算成功（按 1 处理）。 */
export const VX_ENVELOPE_SUCCESS_DATA: VxEnvelope = {
	codeKey: 'success',
	messageKey: 'message',
	dataKey: 'data',
	successCodes: [1]
}

/** 请求方法。和 uni.request 的合法值对齐，TRACE / CONNECT 不给。 */
export type VxRequestMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD'

/**
 * 失败分类。稳定字符串，业务拿它做分支，不要去解析 message。
 *
 * cancel 是正常流程，不进 onError：否则搜索框每敲一个字都会往埋点里塞一条失败。
 */
export type VxRequestErrorKind =
	| 'config' // 参数不合法，没发出去
	| 'network' // 没拿到响应：断网、DNS、TLS
	| 'timeout'
	| 'http' // 拿到响应，状态码不通过
	| 'parse' // 期望 JSON，拿到的不是
	| 'business' // 信封判定的业务失败
	| 'cancel' // 主动取消 / 被同 tag 顶掉 / prepare 中断

/** 请求失败时 reject 出来的对象。不是 Error 实例，判 kind / code 就够。 */
export type VxRequestError = {
	kind: VxRequestErrorKind
	/** 稳定码：ERR_CANCELED / TIMEOUT / NETWORK / PARSE / CONFIG / HTTP_401 / BIZ_<业务码> */
	code: string
	/** HTTP 状态码；没拿到响应时是 0。 */
	status: number
	/** 服务端给的原文，或者平台给的 errMsg。库不生成文案。 */
	message: string
	/** 原始响应体，便于业务取错误详情。 */
	body: UTSJSONObject | null
	/**
	 * 下载失败时，服务端已经写下的临时文件路径，业务可据此清理。
	 * 只有 download 的 http 失败会带值，其余失败为 undefined。
	 */
	tempFile?: string
	/** 发出去的那一份参数，原样保留，便于排查。 */
	options: VxRequestOptions
}

export type VxRequestOptions = {
	url: string
	method?: VxRequestMethod
	/** 拼进地址栏的参数。只序列化 string / number / boolean。 */
	query?: UTSJSONObject
	/**
	 * 请求体。Android 只接受 UTSJSONObject 或 string，所以数组请自己 JSON.stringify 后传字符串。
	 * GET / HEAD 传 data 会被平台当成 query 拼到地址上，需要参数请用 query。
	 */
	data?: UTSJSONObject | string
	headers?: UTSJSONObject
	timeout?: number
	/** 取消与去重用的标；同一 tag 在同一实例里只有一个存活。 */
	tag?: string
	/** 同名请求自动顶掉旧的，默认 false。搜索联想这类场景才开。 */
	dedupe?: boolean
}

export type VxResponse = {
	status: number
	headers: UTSJSONObject
	/** 解析出来的响应体，未解包。 */
	body: UTSJSONObject | null
	/** 毫秒，从发起到回调。 */
	duration: number
}

/** 传输进度。percent 为 -1 表示总量未知，不要当成 0。 */
export type VxProgress = {
	percent: number
	loaded: number
	total: number
}

export type VxUploadOptions = {
	url: string
	/** 本地文件路径。多文件（files[]）留到 1.x，各端行为未验证 */
	filePath: string
	/** 表单字段名，默认 'file' */
	name?: string
	formData?: UTSJSONObject
	headers?: UTSJSONObject
	/** 不传时用 120000，且不继承实例的 timeout：接口超时和传文件超时不是一回事 */
	timeout?: number
	tag?: string
	onProgress?: (progress: VxProgress) => void
}

export type VxDownloadOptions = {
	url: string
	headers?: UTSJSONObject
	/** 建议传完整路径；传目录时文件名由服务端 Content-Disposition 决定，行为不确定 */
	filePath?: string
	/** 不传时用 120000，规则同 upload */
	timeout?: number
	tag?: string
	onProgress?: (progress: VxProgress) => void
}

export type VxDownloadResult = {
	tempFilePath: string
	filePath: string | null
	status: number
}

/**
 * 重试。默认不重试。
 *
 * 打开后只对网络类和超时重试，因为 http 要按状态码分别判断（401 重试没有意义，
 * 503 才有），把这件事交给配置不如交给业务的接口层。cancel 永远不重试。
 *
 * upload 不看这个配置：非幂等，重传会在服务端留下重复数据。
 */
export type VxRetry = {
	/** 最多重试几次，不含首次。默认 0 */
	count?: number
	/** 哪些失败值得重试，默认 network / timeout */
	kinds?: Array<VxRequestErrorKind>
	/** 退避基数，毫秒，默认 300；第 n 次等待 base * 2^(n-1)，上限 base * 8 */
	delay?: number
}

/** 信封的读法。只描述字段位置和成功码，不描述副作用。 */
export type VxEnvelope = {
	/** 业务码字段，默认 code。 */
	codeKey?: string
	/** 业务消息字段，默认 msg。 */
	messageKey?: string
	/** 业务数据字段，默认 data。 */
	dataKey?: string
	/** 算成功的业务码，默认 [0]。 */
	successCodes?: Array<number>
}

export type VxRequestConfig = {
	baseURL?: string
	timeout?: number
	/** 每次请求都会带的基础头。 */
	headers?: UTSJSONObject
	/** 默认 null：原样交回响应体。 */
	envelope?: VxEnvelope | null
	/** 默认不重试。只作用于 request 和 download。 */
	retry?: VxRetry
	/**
	 * 发请求前现算一次。注入 token 就放这里。
	 *
	 * 库本身不读存储：登录后换 token 这里能立刻拿到新的，也不违背「库不落盘」。
	 * 返回 null 表示这次不发出去，reject 成 cancel，用于「未登录不发起请求」。
	 */
	prepare?: (options: VxRequestOptions) => VxRequestOptions | null
	/** 只在非 cancel 的失败上调用。库不弹 toast、不写日志。 */
	onError?: (error: VxRequestError) => void
	/** 拿到响应就调用，解信封之前。记耗时、看状态码放这里。 */
	onResponse?: (response: VxResponse) => void
	/** 状态码判定，默认 200–299。 */
	validateStatus?: (status: number) => boolean
}

/**
 * 一个请求实例。
 *
 * 刻意不 export class：库里 libs 的导出只有 vx* 函数和 Vx* 类型，一个 class 都没有。
 * 实例化走工厂还有一个好处——将来若要换成 class，公共 API 一个字都不用改。
 */
export type VxRequest = {
	request(options: VxRequestOptions): Promise<any>
	get(url: string, query?: UTSJSONObject, headers?: UTSJSONObject): Promise<any>
	post(url: string, data?: UTSJSONObject | string, headers?: UTSJSONObject): Promise<any>
	put(url: string, data?: UTSJSONObject | string, headers?: UTSJSONObject): Promise<any>
	patch(url: string, data?: UTSJSONObject | string, headers?: UTSJSONObject): Promise<any>
	/** 不叫 delete：delete 是运算符，方法名同形在各端的补全和 codegen 里都容易被误读。 */
	del(url: string, data?: UTSJSONObject | string, headers?: UTSJSONObject): Promise<any>
	/** 上传单个文件。响应体的 data 是字符串，库里解析后再走信封。 */
	upload(options: VxUploadOptions): Promise<any>
	/** 下载文件。不套信封：下载没有响应体可解，只看状态码。 */
	download(options: VxDownloadOptions): Promise<VxDownloadResult>
	/** 不传 tag 取消全部。已经结束请求的 tag 什么都不做。 */
	abort(tag?: string): void
	/** 派生一个实例：继承 baseURL / timeout / headers / envelope / 钩子，覆盖其余。 */
	create(config: VxRequestConfig): VxRequest
}

/**
 * 一个实例的运行态。
 *
 * 存的是 abort 闭包而不是 RequestTask：三种任务的类型不同，联合起来各端都不一样；
 * 一个 () => void 就能统一，也顺带把「已结束不再 abort」「abort 后不再 resolve」关在闭包里。
 */
type VxRequestTrack = {
	seq: number
	tag: string
	abort: () => void
}

/**
 * 一次尝试的结果。
 *
 * 用对象而不是 reject 交回：重试要按 kind 判断值不值得再来一次，用异常做控制流
 * 就得在 catch 里到处 any 转型，而各端对「抛出非 Error 对象」的支持并不一致。
 */
type VxOutcome = {
	error: VxRequestError | null
	value: any
}

/** 信封的读取结果。code 读不到时是 NaN，由调用方决定怎么报。 */
export type VxEnvelopeResult = {
	code: number
	ok: boolean
	message: string
	data: any
}

/* ---------------------------------------------------------------------------
 * 纯函数
 *
 * 导出只为让探针页（pages/probe/net）能断言，不属于稳定契约：签名可能随实现调整，
 * 业务代码请只用 vxRequest()。它们不碰 uni.*，不读写状态，给定输入给定输出。
 * ------------------------------------------------------------------------- */

/** 是否是绝对地址。// 开头的协议相对地址也算，外链请求不该被 baseURL 改写。 */
export function vxRequestIsAbsoluteUrl(url: string): boolean {
	if (url.startsWith('http://')) return true
	if (url.startsWith('https://')) return true
	return url.startsWith('//')
}

/**
 * 拼地址。只处理边界上的斜杠，不改写路径本身：
 * baseURL 末尾的 / 去掉，url 首位的 / 补上，中间恰好一个。
 */
export function vxRequestJoinUrl(baseURL: string, url: string): string {
	if (url.length === 0) return baseURL
	if (vxRequestIsAbsoluteUrl(url)) return url
	if (baseURL.length === 0) return url
	const left = baseURL.endsWith('/') ? baseURL.substring(0, baseURL.length - 1) : baseURL
	// 只有 query 的地址（?a=1）不能补斜杠，否则会变成 /?a=1。
	if (url.startsWith('/') || url.startsWith('?')) return left + url
	return `${left}/${url}`
}

/**
 * 单个 query 值的文本形式。
 *
 * 只收标量：null 跳过，数字按十进制，布尔按 true / false。
 * 对象和数组一律返回 null（跳过）——各端对重复键和方括号的约定不统一，
 * 与其猜，不如让业务自己拼成逗号分隔的字符串再传。
 */
export function vxRequestQueryValue(value: any): string | null {
	if (value == null) return null
	if (typeof value === 'string') return value
	if (typeof value === 'number') return isNaN(value) ? null : `${value}`
	if (typeof value === 'boolean') return value ? 'true' : 'false'
	return null
}

/**
 * 把响应文本解析成对象。
 *
 * 先试 JSON.parseObject，再退回 JSON.parse。不是多此一举：Web 上根本没有
 * JSON.parseObject（实测是 undefined，调用直接 TypeError），App 上才有；
 * 而 JSON.parse 在 Web 上给出普通对象，正好是这里要的形态。
 *
 * 顶层数组和标量返回 null：信封模式要求对象，与其猜怎么装，不如让它明确失败。
 */
function vxRequestParseObject(text: string): UTSJSONObject | null {
	if (text.length === 0) return null
	try {
		const direct = JSON.parseObject(text)
		if (direct != null) return direct
	} catch (ignored) {
		// 这一端没有 parseObject，往下走 JSON.parse。
	}
	try {
		const fallback: any = JSON.parse(text)
		if (fallback == null) return null
		if (typeof fallback != 'object') return null
		if (Array.isArray(fallback)) return null
		return fallback as UTSJSONObject
	} catch (ignored) {
		return null
	}
}

/**
 * 取原始值。
 *
 * 用下标而不是 get()：调用方传进来的对象字面量在 Web 上就是普通 JS 对象，没有 get / getString
 * 这些实例方法，一调就 TypeError。下标是官方文档给的通用写法，两种形态都能读。
 */
function vxRequestRead(body: UTSJSONObject, key: string): any {
	let value: any = null
	try {
		value = body[key]
	} catch (ignored) {
		return null
	}
	// 缺键在 Web 上是 undefined，Android 上是 null；统一成 null，业务只判一种空。
	return value == null ? null : value
}

/** 取数字。数字直接用，字符串按十进制解析（后端把码写成 "0" 很常见），其余算读不到。 */
function vxRequestReadNumber(body: UTSJSONObject, key: string): number {
	const value = vxRequestRead(body, key)
	if (typeof value === 'number') return isNaN(value) ? NaN : value
	if (typeof value === 'string') return parseFloat(value)
	return NaN
}

/** 取文本。数字和布尔转成文本，对象和数组不当消息用。 */
function vxRequestReadText(body: UTSJSONObject, key: string): string {
	const value = vxRequestRead(body, key)
	if (value == null) return ''
	if (typeof value === 'string') return value
	if (typeof value === 'number') return `${value}`
	if (typeof value === 'boolean') return value ? 'true' : 'false'
	return ''
}

/** 序列化成 a=1&b=2。键值都做 encodeURIComponent，中文和 & 不会把地址拆坏。 */
export function vxRequestQueryString(query: UTSJSONObject | null): string {
	if (query == null) return ''
	const keys = UTSJSONObject.keys(query)
	if (keys.length === 0) return ''
	const parts: Array<string> = []
	for (let index = 0; index < keys.length; index++) {
		const key = keys[index]
		const text = vxRequestQueryValue(vxRequestRead(query, key))
		if (text == null) continue
		parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(text)}`)
	}
	return parts.join('&')
}

/** 完整地址：先拼 baseURL，再接 query。地址里已经有 ? 时用 & 接。 */
export function vxRequestBuildUrl(baseURL: string, url: string, query: UTSJSONObject | null): string {
	const base = vxRequestJoinUrl(baseURL, url)
	const text = vxRequestQueryString(query)
	if (text.length === 0) return base
	const separator = base.indexOf('?') >= 0 ? '&' : '?'
	return `${base}${separator}${text}`
}

/**
 * 合并请求头：后传的覆盖先传的。
 *
 * 不用 UTSJSONObject.assign，手工拷一遍。assign 的深浅语义各端有出入，
 * 而且这里顺带保证结果是新对象，不会改到调用方传进来的那份头顶配置。
 */
export function vxRequestMergeHeaders(base: UTSJSONObject | null, extra: UTSJSONObject | null): UTSJSONObject {
	const merged: UTSJSONObject = {}
	if (base != null) {
		const keys = UTSJSONObject.keys(base)
		for (let index = 0; index < keys.length; index++) {
			merged[keys[index]] = vxRequestRead(base, keys[index])
		}
	}
	if (extra != null) {
		const keys = UTSJSONObject.keys(extra)
		for (let index = 0; index < keys.length; index++) {
			merged[keys[index]] = vxRequestRead(extra, keys[index])
		}
	}
	return merged
}

/** 默认的状态码判定：2xx 通过。 */
export function vxRequestStatusOk(status: number): boolean {
	return status >= 200 && status <= 299
}

/** 从响应体里取一句可以给业务看的原文。读不到就是空串，不编文案。 */
export function vxRequestBodyMessage(body: UTSJSONObject | null, envelope: VxEnvelope | null): string {
	if (body == null) return ''
	const keys: Array<string> = []
	if (envelope != null) {
		const key = envelope.messageKey
		if (key != null && key.length > 0) keys.push(key)
	}
	keys.push('message')
	keys.push('msg')
	for (let index = 0; index < keys.length; index++) {
		const text = vxRequestReadText(body, keys[index])
		if (text.length > 0) return text
	}
	return ''
}

/**
 * 失败时给人看的那一句话。
 *
 * 先取响应体里的业务消息；取不到再退回原始响应文本（截断）。
 * 这一步不是锦上添花：服务端 500 往往直接吐一张 HTML 错误页，body 解析不出对象，
 * 只认业务消息的话 message 会是空串——最需要线索的时候反而什么都没有。
 */
export function vxRequestFailureMessage(
	body: UTSJSONObject | null,
	rawText: string,
	envelope: VxEnvelope | null
): string {
	const message = vxRequestBodyMessage(body, envelope)
	if (message.length > 0) return message
	return vxRequestShorten(rawText, 200)
}

/**
 * 读信封。
 *
 * 业务码先按数字读，读不到再按字符串读一次（后端把 code 写成 "0" 的情况很常见）。
 * 两样都读不到时 code 是 NaN、ok 是 false：返回 200 但结构对不上，属于业务契约坏了，
 * 报 business 比报 parse 更接近事实。
 */
export function vxRequestEnvelopeRead(body: UTSJSONObject | null, envelope: VxEnvelope): VxEnvelopeResult {
	const codeKey = envelope.codeKey ?? 'code'
	const messageKey = envelope.messageKey ?? 'msg'
	const dataKey = envelope.dataKey ?? 'data'
	const successCodes = envelope.successCodes ?? [0]

	let code = NaN
	let message = ''
	let data: any = null

	if (body != null) {
		code = vxRequestReadNumber(body, codeKey)
		message = vxRequestReadText(body, messageKey)
		data = vxRequestRead(body, dataKey)
	}

	let ok = false
	if (!isNaN(code)) {
		for (let index = 0; index < successCodes.length; index++) {
			if (successCodes[index] === code) {
				ok = true
				break
			}
		}
	}

	return { code: code, ok: ok, message: message, data: data }
}

/** 稳定错误码。业务判断用它，不要跟着 message 走——文案随时会改。 */
export function vxRequestErrorCode(kind: VxRequestErrorKind, status: number, businessCode: string): string {
	if (kind === 'cancel') return 'ERR_CANCELED'
	if (kind === 'timeout') return 'TIMEOUT'
	if (kind === 'network') return 'NETWORK'
	if (kind === 'parse') return 'PARSE'
	if (kind === 'config') return 'CONFIG'
	if (kind === 'http') return `HTTP_${status}`
	return `BIZ_${businessCode}`
}

/**
 * 截断服务端原文。返回 HTML 错误页时整页塞进 message 会把 toast 撑爆，也会泄一屏标签。
 */
export function vxRequestShorten(text: string, limit: number): string {
	if (text.length <= limit) return text
	return text.substring(0, limit)
}

/**
 * 归一进度。
 *
 * 优先按字节算：upload 和 download 的进度回调字段名不同（`*ToSend` / `*ToWrite`），
 * 只有字节换算能让两边口径一致。总量拿不到时退回平台给的百分比；两样都没有给 -1，
 * 让业务能区分「没有总量」和「进度 0」——后者会让进度条看起来卡死。
 */
export function vxRequestProgress(loaded: number, total: number, fallback: number): VxProgress {
	let percent = -1
	if (total > 0) {
		percent = Math.round((loaded / total) * 100)
		if (percent < 0) percent = 0
		if (percent > 100) percent = 100
	} else if (fallback >= 0) {
		percent = Math.round(fallback)
		if (percent > 100) percent = 100
	}
	return { percent: percent, loaded: loaded, total: total }
}

/**
 * 这类失败值不值得重试。cancel 永远不重试，哪怕配置里写了。
 *
 * 只收 kind 而不是整个 error：判断用到的就这一项，收窄参数能让它保持纯函数的样子，
 * 探针页也不必为了测一个布尔值去拼一个完整的错误对象。
 */
export function vxRequestRetryable(kind: VxRequestErrorKind, retry: VxRetry): boolean {
	if (kind === 'cancel') return false
	const count = retry.count ?? 0
	if (count <= 0) return false
	const kinds: Array<VxRequestErrorKind> = retry.kinds ?? ['network', 'timeout']
	for (let index = 0; index < kinds.length; index++) {
		if (kinds[index] === kind) return true
	}
	return false
}

/** 第 round 次重试前等多久。round 从 1 开始，指数退避，上限是基数的 8 倍。 */
export function vxRequestRetryDelay(retry: VxRetry, round: number): number {
	const base = retry.delay ?? 300
	if (base <= 0) return 0
	let delay = base
	let step = 1
	while (step < round) {
		delay = delay * 2
		step += 1
	}
	const cap = base * 8
	return delay > cap ? cap : delay
}

/* ---------------------------------------------------------------------------
 * 实例
 * ------------------------------------------------------------------------- */

function vxRequestErrorOf(
	kind: VxRequestErrorKind,
	status: number,
	message: string,
	body: UTSJSONObject | null,
	options: VxRequestOptions,
	businessCode: string
): VxRequestError {
	return {
		kind: kind,
		code: vxRequestErrorCode(kind, status, businessCode),
		status: status,
		message: message,
		body: body,
		options: options
	}
}

/** 把 fail 回调的 errMsg 归类。平台只给一句话，这里按关键字认，认不出就是网络错误。 */
function vxRequestFailKind(message: string): VxRequestErrorKind {
	const lower = message.toLowerCase()
	if (lower.indexOf('abort') >= 0) return 'cancel'
	if (lower.indexOf('timeout') >= 0) return 'timeout'
	return 'network'
}

/** 派生实例时的配置合并：能继承的都继承，钩子也可以被替换。 */
function vxRequestMergeConfig(base: VxRequestConfig, next: VxRequestConfig): VxRequestConfig {
	const merged: VxRequestConfig = {}
	merged.baseURL = next.baseURL ?? base.baseURL
	merged.timeout = next.timeout ?? base.timeout
	merged.headers = next.headers ?? base.headers
	// envelope 用 ?? 合并，所以传 null 表示「不覆盖」，要关掉信封请新建实例。
	merged.envelope = next.envelope ?? base.envelope
	merged.retry = next.retry ?? base.retry
	merged.prepare = next.prepare ?? base.prepare
	merged.onError = next.onError ?? base.onError
	merged.onResponse = next.onResponse ?? base.onResponse
	merged.validateStatus = next.validateStatus ?? base.validateStatus
	return merged
}

function vxRequestBuild(settings: VxRequestConfig): VxRequest {
	let tracks: Array<VxRequestTrack> = []
	let seq = 0

	// 配置里 envelope 是三态（对象 / 显式 null / 没传），建实例时收成两态就不再变。
	const envelope: VxEnvelope | null = settings.envelope ?? null

	const untrack = (value: number): void => {
		const keep: Array<VxRequestTrack> = []
		for (let index = 0; index < tracks.length; index++) {
			const item = tracks[index]
			if (item.seq !== value) keep.push(item)
		}
		tracks = keep
	}

	/**
	 * 取消。先把登记表换成「要留下的那一份」，再逐个 abort。
	 *
	 * 顺序不能反：abort 会同步触发 fail 回调，回调里的 untrack 会重写 tracks。
	 * 若在同一个循环里边 abort 边读 tracks[index]，第一轮之后列表就变短了，
	 * 循环条件立刻不成立，其余同名请求既没被 abort、也丢掉了 abort 入口——它们会一直挂到超时。
	 */
	const abortTag = (tag: string | null): void => {
		const snapshot = tracks
		const keep: Array<VxRequestTrack> = []
		for (let index = 0; index < snapshot.length; index++) {
			const item = snapshot[index]
			if (tag != null && item.tag !== tag) keep.push(item)
		}
		tracks = keep
		for (let index = 0; index < snapshot.length; index++) {
			const item = snapshot[index]
			if (tag != null && item.tag !== tag) continue
			item.abort()
		}
	}

	/**
	 * 跑一次 prepre：注入 token 就放这儿。
	 *
	 * 上传和下载也走它，用的是一份只有 url / method / headers / tag 的视图：
	 * 它们没有 query 和 data，钩子能改的也就这几项。返回 null 表示这次不发。
	 */
	const applyPrepare = (draft: VxRequestOptions): VxRequestOptions | null => {
		const prepare = settings.prepare
		if (prepare == null) return draft
		try {
			return prepare(draft)
		} catch (ignored) {
			return null
		}
	}

	/**
	 * 拿到响应之后的统一判定：状态码 → 解析 → 信封。
	 *
	 * request 和 upload 都按文本收响应体、各自解析，再走这一套判定。
	 * 判定规则必须一模一样，否则同一个后端在两条路径上会有两套结论。
	 */
	const judge = (
		prepared: VxRequestOptions,
		status: number,
		body: UTSJSONObject | null,
		rawText: string,
		parseFailed: boolean,
		duration: number,
		headers: UTSJSONObject
	): VxOutcome => {
		const validator = settings.validateStatus
		const statusOk = validator != null ? validator(status) : vxRequestStatusOk(status)

		if (!statusOk) {
			const message = vxRequestFailureMessage(body, rawText, envelope)
			return { error: vxRequestErrorOf('http', status, message, body, prepared, ''), value: null }
		}

		if (parseFailed) {
			const message = vxRequestFailureMessage(null, rawText, null)
			return { error: vxRequestErrorOf('parse', status, message, null, prepared, ''), value: null }
		}

		const observer = settings.onResponse
		if (observer != null) {
			const response: VxResponse = { status: status, headers: headers, body: body, duration: duration }
			try {
				observer(response)
			} catch (ignored) {
				// 观察者抛异常不该让请求失败。
			}
		}

		if (envelope != null) {
			const result = vxRequestEnvelopeRead(body, envelope)
			if (!result.ok) {
				const businessCode = isNaN(result.code) ? 'UNKNOWN' : `${result.code}`
				return { error: vxRequestErrorOf('business', status, result.message, body, prepared, businessCode), value: null }
			}
			return { error: null, value: result.data }
		}

		return { error: null, value: body }
	}

	/**
	 * 发一次，不重试也不提示。
	 *
	 * 结果用 VxOutcome 交回而不是直接 reject：重试要判断失败属于哪一类，
	 * 用异常做控制流会让 deliver 里到处是 any 转型，各端对「抛非 Error 对象」的支持也不一致。
	 */
	const runRequest = (options: VxRequestOptions): Promise<VxOutcome> => {
		return new Promise<VxOutcome>((resolve) => {
			const settle = (value: any, error: VxRequestError | null): void => {
				resolve({ error: error, value: value })
			}

			const next = applyPrepare(options)
			if (next == null) {
				settle(null, vxRequestErrorOf('cancel', 0, '', null, options, ''))
				return
			}
			const prepared: VxRequestOptions = next

			const url = vxRequestBuildUrl(settings.baseURL ?? '', prepared.url, prepared.query ?? null)
			if (url.trim().length === 0) {
				// 这句是给接入的人看的技术诊断，不是给用户看的文案，所以不进语言包。
				settle(null, vxRequestErrorOf('config', 0, 'url 为空', null, prepared, ''))
				return
			}

			let timeout = prepared.timeout ?? settings.timeout
			if (timeout == null || timeout <= 0) timeout = VX_REQUEST_TIMEOUT

			const method: VxRequestMethod = prepared.method ?? 'GET'
			const headers = vxRequestMergeHeaders(settings.headers ?? null, prepared.headers ?? null)
			const tag = prepared.tag ?? ''

			if (prepared.dedupe === true && tag.length > 0) abortTag(tag)

			seq += 1
			const current = seq
			let done = false
			const started = Date.now()

			const task = uni.request({
				url: url,
				method: method,
				data: prepared.data,
				header: headers,
				timeout: timeout,
				// 按文本收，自己解析。不能用 dataType: 'json'：iOS 上它遇到非 JSON 响应体
				// 会直接走 fail（errMsg 是 invalid json），状态码一起丢掉——服务端吐 HTML 错误页时
				// 就分不清是 404 还是断网了。自己解析还能让 request 和 upload 走同一条路径。
				dataType: 'text',
				success: (res) => {
					if (done) return
					done = true
					untrack(current)

					const status = res.statusCode
					const duration = Date.now() - started

					// 平台对响应体的处理并不统一：JSON 体直接给对象，HTML 之类给字符串，
					// 而且 dataType 写 json 还是 text 都不改变这件事（iOS 实测）。所以两种形态都接。
					const raw = res.data
					let rawText = ''
					let body: UTSJSONObject | null = null
					let parseFailed = false
					if (typeof raw === 'string') {
						rawText = raw
						if (rawText.length > 0) {
							body = vxRequestParseObject(rawText)
							if (body == null) parseFailed = true
						}
					} else if (raw != null) {
						try {
							body = raw as UTSJSONObject
						} catch (ignored) {
							body = null
						}
					}

					let responseHeaders: UTSJSONObject = {}
					try {
						const rawHeader = res.header
						if (rawHeader != null) responseHeaders = rawHeader as UTSJSONObject
					} catch (ignored) {
						responseHeaders = {}
					}

					const outcome = judge(prepared, status, body, rawText, parseFailed, duration, responseHeaders)
					settle(outcome.value, outcome.error)
				},
				fail: (res) => {
					if (done) return
					done = true
					untrack(current)
					const message = res.errMsg ?? ''
					settle(null, vxRequestErrorOf(vxRequestFailKind(message), 0, message, null, prepared, ''))
				}
			})

			// done 已经为 true 说明回调同步跑完了（参数不合法时各端行为不一致），不必再登记。
			if (done) return

			tracks.push({
				seq: current,
				tag: tag,
				abort: () => {
					if (done) return
					done = true
					untrack(current)
					settle(null, vxRequestErrorOf('cancel', 0, '', null, prepared, ''))
					task.abort()
				}
			})
		})
	}

	/** 上传和下载没有 query / data，给钩子和错误对象用一份瘦视图就够了。 */
	const uploadView = (options: VxUploadOptions): VxRequestOptions => {
		const view: VxRequestOptions = { url: options.url, method: 'POST' }
		if (options.headers != null) view.headers = options.headers
		if (options.tag != null) view.tag = options.tag
		if (options.timeout != null) view.timeout = options.timeout
		return view
	}

	const downloadView = (options: VxDownloadOptions): VxRequestOptions => {
		const view: VxRequestOptions = { url: options.url, method: 'GET' }
		if (options.headers != null) view.headers = options.headers
		if (options.tag != null) view.tag = options.tag
		if (options.timeout != null) view.timeout = options.timeout
		return view
	}

	/**
	 * 上传单文件。
	 *
	 * 和 request 的区别集中在响应体：uploadFile 没有 dataType 选项，data 永远是字符串，
	 * 所以要自己解析。解析成功之后走的是同一个 judge，解包规则和 request 完全一致。
	 */
	const runUpload = (options: VxUploadOptions): Promise<VxOutcome> => {
		return new Promise<VxOutcome>((resolve) => {
			const settle = (value: any, error: VxRequestError | null): void => {
				resolve({ error: error, value: value })
			}

			const view = uploadView(options)
			const next = applyPrepare(view)
			if (next == null) {
				settle(null, vxRequestErrorOf('cancel', 0, '', null, view, ''))
				return
			}

			const url = vxRequestBuildUrl(settings.baseURL ?? '', next.url, null)
			if (url.trim().length === 0) {
				settle(null, vxRequestErrorOf('config', 0, 'url 为空', null, view, ''))
				return
			}

			const headers = vxRequestMergeHeaders(settings.headers ?? null, next.headers ?? null)
			const tag = next.tag ?? ''
			let timeout = options.timeout ?? 0
			if (timeout <= 0) timeout = VX_TRANSFER_TIMEOUT
			const field = options.name ?? 'file'

			seq += 1
			const current = seq
			let done = false
			const started = Date.now()

			const task = uni.uploadFile({
				url: url,
				filePath: options.filePath,
				name: field,
				formData: options.formData ?? null,
				header: headers,
				timeout: timeout,
				success: (res) => {
					if (done) return
					done = true
					untrack(current)

					const duration = Date.now() - started
					const text = res.data ?? ''
					let body: UTSJSONObject | null = null
					let parseFailed = false
					if (text.length > 0) {
						body = vxRequestParseObject(text)
						if (body == null) parseFailed = true
					}

					// uploadFile 的回调里没有响应头，给 judge 一个空对象保持签名一致。
					const emptyHeaders: UTSJSONObject = {}
					const outcome = judge(view, res.statusCode, body, text, parseFailed, duration, emptyHeaders)
					settle(outcome.value, outcome.error)
				},
				fail: (res) => {
					if (done) return
					done = true
					untrack(current)
					const message = res.errMsg ?? ''
					settle(null, vxRequestErrorOf(vxRequestFailKind(message), 0, message, null, view, ''))
				}
			})

			const progress = options.onProgress
			if (progress != null) {
				task.onProgressUpdate((res) => {
					progress(vxRequestProgress(res.totalBytesSent, res.totalBytesExpectedToSend, res.progress))
				})
			}

			if (done) return
			tracks.push({
				seq: current,
				tag: tag,
				abort: () => {
					if (done) return
					done = true
					untrack(current)
					settle(null, vxRequestErrorOf('cancel', 0, '', null, view, ''))
					task.abort()
				}
			})
		})
	}

	/**
	 * 下载文件。
	 *
	 * 不套信封：下载没有响应体可解。这里唯一必须做的事是校验状态码——
	 * downloadFile 遇到 404 也走 success，不校验就会把一张错误页当成文件存下来。
	 */
	const runDownload = (options: VxDownloadOptions): Promise<VxOutcome> => {
		return new Promise<VxOutcome>((resolve) => {
			const settle = (value: any, error: VxRequestError | null): void => {
				resolve({ error: error, value: value })
			}

			const view = downloadView(options)
			const next = applyPrepare(view)
			if (next == null) {
				settle(null, vxRequestErrorOf('cancel', 0, '', null, view, ''))
				return
			}

			const url = vxRequestBuildUrl(settings.baseURL ?? '', next.url, null)
			if (url.trim().length === 0) {
				settle(null, vxRequestErrorOf('config', 0, 'url 为空', null, view, ''))
				return
			}

			const headers = vxRequestMergeHeaders(settings.headers ?? null, next.headers ?? null)
			const tag = next.tag ?? ''
			let timeout = options.timeout ?? 0
			if (timeout <= 0) timeout = VX_TRANSFER_TIMEOUT

			seq += 1
			const current = seq
			let done = false
			const started = Date.now()

			const task = uni.downloadFile({
				url: url,
				header: headers,
				filePath: options.filePath ?? null,
				timeout: timeout,
				success: (res) => {
					if (done) return
					done = true
					untrack(current)

					const status = res.statusCode
					const duration = Date.now() - started
					const validator = settings.validateStatus
					const statusOk = validator != null ? validator(status) : vxRequestStatusOk(status)

					if (!statusOk) {
						const error = vxRequestErrorOf('http', status, '', null, view, '')
						// 已经落下的临时文件交给业务决定删不删，库不碰文件系统。
						error.tempFile = res.tempFilePath
						settle(null, error)
						return
					}

					const observer = settings.onResponse
					const emptyHeaders: UTSJSONObject = {}
					if (observer != null) {
						const response: VxResponse = {
							status: status,
							headers: emptyHeaders,
							body: null,
							duration: duration
						}
						try {
							observer(response)
						} catch (ignored) {
							// 观察者抛异常不该让请求失败。
						}
					}

					const result: VxDownloadResult = {
						tempFilePath: res.tempFilePath,
						filePath: res.filePath ?? null,
						status: status
					}
					settle(result, null)
				},
				fail: (res) => {
					if (done) return
					done = true
					untrack(current)
					const message = res.errMsg ?? ''
					settle(null, vxRequestErrorOf(vxRequestFailKind(message), 0, message, null, view, ''))
				}
			})

			const progress = options.onProgress
			if (progress != null) {
				task.onProgressUpdate((res) => {
					progress(vxRequestProgress(res.totalBytesWritten, res.totalBytesExpectedToWrite, res.progress))
				})
			}

			if (done) return
			tracks.push({
				seq: current,
				tag: tag,
				abort: () => {
					if (done) return
					done = true
					untrack(current)
					settle(null, vxRequestErrorOf('cancel', 0, '', null, view, ''))
					task.abort()
				}
			})
		})
	}

	/**
	 * 重试等待。也登记进 tracks，这样 abort(tag) 在这段空窗里同样有效。
	 *
	 * 不登记的话，第一次失败之后、第二次发出之前有个空档，用户此时取消什么都不会发生，
	 * 请求会在用户已经离开之后才发出去——取消的语义就断了。
	 */
	const waitRetry = (ms: number, tag: string): Promise<boolean> => {
		return new Promise<boolean>((resolve) => {
			seq += 1
			const current = seq
			let finished = false
			// 不引 clearTimeout：定时器到点后由 finished 挡掉，少一个各端行为可能有差异的 API。
			setTimeout(() => {
				if (finished) return
				finished = true
				untrack(current)
				resolve(true)
			}, ms)
			tracks.push({
				seq: current,
				tag: tag,
				abort: () => {
					if (finished) return
					finished = true
					untrack(current)
					resolve(false)
				}
			})
		})
	}

	/** cancel 不进 onError：用户取消和重试等待被取消都不该被记成「失败」。 */
	const notifyError = (error: VxRequestError): void => {
		const handler = settings.onError
		if (handler == null || error.kind === 'cancel') return
		try {
			handler(error)
		} catch (ignored) {
			// 钩子自己抛异常不该盖住请求结果。
		}
	}

	/**
	 * 发一次，失败按配置重试，最后把 onError 调一次。
	 *
	 * onError 放在这一层而不是每次尝试里：它描述的是「这个请求失败了」，
	 * 不是「这一次尝试失败了」。重试三次的请求只该在埋点里出现一次。
	 */
	const deliver = async (entry: VxRequestOptions, attempt: () => Promise<VxOutcome>, allowRetry: boolean): Promise<any> => {
		const tag = entry.tag ?? ''
		const retry = allowRetry ? (settings.retry ?? null) : null
		let left = retry != null ? (retry.count ?? 0) : 0
		let round = 0
		while (true) {
			round += 1
			let outcome: VxOutcome = { error: null, value: null }
			try {
				outcome = await attempt()
			} catch (raw) {
				// attempt 正常只会把失败放进 outcome；走到这里说明平台 API 同步抛了
				// （参数不合法时各端行为不一致）。归一成 config，保证调用方拿到的
				// 永远是 VxRequestError——这是对外承诺，不能靠平台守。
				const broken = vxRequestErrorOf('config', 0, `${raw}`, null, entry, '')
				notifyError(broken)
				throw broken
			}
			const error = outcome.error
			if (error == null) return outcome.value

			if (left > 0 && retry != null && vxRequestRetryable(error.kind, retry)) {
				left -= 1
				const resumed = await waitRetry(vxRequestRetryDelay(retry, round), tag)
				if (resumed) continue
				// 等待期间被取消：这次请求已经不属于任何人了，不该再发出去。
				const cancelled = vxRequestErrorOf('cancel', 0, '', null, entry, '')
				notifyError(cancelled)
				throw cancelled
			}

			notifyError(error)
			throw error
		}
	}

	const send = (options: VxRequestOptions): Promise<any> => {
		return deliver(options, (): Promise<VxOutcome> => runRequest(options), true)
	}

	const uploadCall = (options: VxUploadOptions): Promise<any> => {
		return deliver(uploadView(options), (): Promise<VxOutcome> => runUpload(options), false)
	}

	const downloadCall = (options: VxDownloadOptions): Promise<VxDownloadResult> => {
		return deliver(downloadView(options), (): Promise<VxOutcome> => runDownload(options), true)
	}

	/**
	 * 方法糖。参数名是什么就放哪儿，不做隐式搬家：
	 * get 的参数进 query，post 及以后的参数进 body。
	 *
	 * 拆成两个小函数而不是一个带分支的大函数，是为了让类型各管一段——
	 * query 只可能是对象，body 才可能是字符串，写成联合类型就得靠 as 断言往回掰。
	 */
	const queryCall = (
		method: VxRequestMethod,
		url: string,
		query: UTSJSONObject | null,
		headers: UTSJSONObject | null
	): Promise<any> => {
		const options: VxRequestOptions = { url: url, method: method }
		if (query != null) options.query = query
		if (headers != null) options.headers = headers
		return send(options)
	}

	const bodyCall = (
		method: VxRequestMethod,
		url: string,
		data: UTSJSONObject | string | null,
		headers: UTSJSONObject | null
	): Promise<any> => {
		const options: VxRequestOptions = { url: url, method: method }
		if (data != null) options.data = data
		if (headers != null) options.headers = headers
		return send(options)
	}

	return {
		request: (options: VxRequestOptions): Promise<any> => send(options),
		get: (url: string, query?: UTSJSONObject, headers?: UTSJSONObject): Promise<any> => {
			return queryCall('GET', url, query ?? null, headers ?? null)
		},
		post: (url: string, data?: UTSJSONObject | string, headers?: UTSJSONObject): Promise<any> => {
			return bodyCall('POST', url, data ?? null, headers ?? null)
		},
		put: (url: string, data?: UTSJSONObject | string, headers?: UTSJSONObject): Promise<any> => {
			return bodyCall('PUT', url, data ?? null, headers ?? null)
		},
		patch: (url: string, data?: UTSJSONObject | string, headers?: UTSJSONObject): Promise<any> => {
			return bodyCall('PATCH', url, data ?? null, headers ?? null)
		},
		del: (url: string, data?: UTSJSONObject | string, headers?: UTSJSONObject): Promise<any> => {
			return bodyCall('DELETE', url, data ?? null, headers ?? null)
		},
		upload: (options: VxUploadOptions): Promise<any> => {
			return uploadCall(options)
		},
		download: (options: VxDownloadOptions): Promise<VxDownloadResult> => {
			return downloadCall(options)
		},
		abort: (tag?: string): void => {
			abortTag(tag ?? null)
		},
		create: (config: VxRequestConfig): VxRequest => {
			return vxRequestBuild(vxRequestMergeConfig(settings, config))
		}
	}
}

/**
 * 建一个请求实例。
 *
 * 页面里不要在多个地方各建一个：把实例、默认头和钩子收敛到一个模块文件，
 * 页面统一 import 那份实例。模块只执行一次，天然是应用级单例——
 * 这是我唯一推荐的单例形态，库本身不提供全局实例。
 */
export function vxRequest(config?: VxRequestConfig): VxRequest {
	const settings: VxRequestConfig = config != null ? config : {}
	return vxRequestBuild(settings)
}
