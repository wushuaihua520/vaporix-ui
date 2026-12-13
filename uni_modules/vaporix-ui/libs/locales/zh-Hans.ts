/**
 * 简体中文语言包。键的约定和新增语言的写法见 libs/locale.ts 和文档站「多语言」。
 *
 * 占位是位置参数：{0}、{1}。译文里可以调换顺序，但不要改占位编号。
 */
export const VX_MESSAGES_ZH_HANS: Record<string, string> = {
	'vx.common.confirm': '确定',
	'vx.common.cancel': '取消',
	'vx.common.clear': '清除',
	'vx.common.empty': '暂无数据',
	'vx.common.loading': '加载中',
	'vx.common.loadingMore': '正在加载...',
	'vx.common.noMore': '没有更多了',
	'vx.common.imageFailed': '图片加载失败',
	'vx.common.copyFailed': '复制失败',

	'vx.calendar.title': '日期选择',
	'vx.calendar.placeholder': '请选择日期',
	'vx.calendar.start': '开始',
	'vx.calendar.end': '结束',
	'vx.calendar.months': '1月,2月,3月,4月,5月,6月,7月,8月,9月,10月,11月,12月',
	'vx.calendar.monthText': '{0}年{1}月',
	'vx.calendar.weekdays': '日,一,二,三,四,五,六',
	'vx.calendar.weekNames': '星期日,星期一,星期二,星期三,星期四,星期五,星期六',
	'vx.calendar.range': '{0} 至 {1}',
	'vx.calendar.singleResult': '{0} {1}',

	'vx.datetime.unit.year': '年',
	'vx.datetime.unit.month': '月',
	'vx.datetime.unit.day': '日',
	'vx.datetime.unit.hour': '时',
	'vx.datetime.unit.minute': '分',
	'vx.datetime.unit.second': '秒',

	'vx.picker.empty': '暂无可选项',
	'vx.picker.invalid': '该选项不可选',

	'vx.qrcode.empty': '暂无二维码内容',
	'vx.qrcode.overflow': '内容超出容量',
	'vx.barcode.empty': '暂无条码内容',
	'vx.barcode.invalid': '内容不合条码规则',
	'vx.barcode.tooLong': '宽度不够，条码放不下',

	'vx.link.copiedPhone': '号码已复制',
	'vx.link.copiedMail': '邮箱已复制',
	'vx.link.copied': '链接已复制',

	'vx.countdown.day': '天',
	'vx.countdown.hour': '时',
	'vx.countdown.minute': '分',
	'vx.countdown.second': '秒',

	'vx.form.required': '请填写',
	'vx.form.lenChars': '长度需为 {0} 个字符',
	'vx.form.minChars': '不能少于 {0} 个字符',
	'vx.form.maxChars': '不能超过 {0} 个字符',
	'vx.form.lenItems': '需选择 {0} 项',
	'vx.form.minItems': '至少选择 {0} 项',
	'vx.form.maxItems': '至多选择 {0} 项',
	'vx.form.lenNumber': '需等于 {0}',
	'vx.form.minNumber': '不能小于 {0}',
	'vx.form.maxNumber': '不能大于 {0}',
	'vx.form.phone': '手机号格式不正确',
	'vx.form.email': '邮箱格式不正确',
	'vx.form.idcard': '身份证号格式不正确',
	'vx.form.url': '链接格式不正确',
	'vx.form.number': '请输入数字',
	'vx.form.pattern': '格式不正确',
	'vx.form.failed': '校验未通过',
	'vx.common.close': '关闭'
}
