/**
 * 繁體中文語言包。鍵與簡體一致，缺鍵時先借簡體再落英文（見 libs/locale.ts 的回退鏈）。
 *
 * 占位是位置參數：{0}、{1}。譯文裡可以調換順序，但不要改占位編號。
 */
export const VX_MESSAGES_ZH_HANT: Record<string, string> = {
	'vx.common.confirm': '確定',
	'vx.common.cancel': '取消',
	'vx.common.clear': '清除',
	'vx.common.empty': '暫無資料',
	'vx.common.loading': '載入中',
	'vx.common.loadingMore': '正在載入...',
	'vx.common.noMore': '沒有更多了',
	'vx.common.imageFailed': '圖片載入失敗',
	'vx.common.copyFailed': '複製失敗',

	'vx.calendar.title': '日期選擇',
	'vx.calendar.placeholder': '請選擇日期',
	'vx.calendar.start': '開始',
	'vx.calendar.end': '結束',
	'vx.calendar.months': '1月,2月,3月,4月,5月,6月,7月,8月,9月,10月,11月,12月',
	'vx.calendar.monthText': '{0}年{1}月',
	'vx.calendar.weekdays': '日,一,二,三,四,五,六',
	'vx.calendar.weekNames': '星期日,星期一,星期二,星期三,星期四,星期五,星期六',
	'vx.calendar.range': '{0} 至 {1}',
	'vx.calendar.singleResult': '{0} {1}',

	'vx.datetime.unit.year': '年',
	'vx.datetime.unit.month': '月',
	'vx.datetime.unit.day': '日',
	'vx.datetime.unit.hour': '時',
	'vx.datetime.unit.minute': '分',
	'vx.datetime.unit.second': '秒',

	'vx.picker.empty': '暫無可選項',
	'vx.picker.invalid': '此選項不可選',

	'vx.qrcode.empty': '暫無二維碼內容',
	'vx.qrcode.overflow': '內容超出容量',
	'vx.barcode.empty': '暫無條碼內容',
	'vx.barcode.invalid': '內容不合條碼規則',
	'vx.barcode.tooLong': '寬度不夠，條碼放不下',

	'vx.link.copiedPhone': '號碼已複製',
	'vx.link.copiedMail': '信箱已複製',
	'vx.link.copied': '連結已複製',

	'vx.countdown.day': '天',
	'vx.countdown.hour': '時',
	'vx.countdown.minute': '分',
	'vx.countdown.second': '秒',

	'vx.form.required': '請填寫',
	'vx.form.lenChars': '長度需為 {0} 個字元',
	'vx.form.minChars': '不能少於 {0} 個字元',
	'vx.form.maxChars': '不能超過 {0} 個字元',
	'vx.form.lenItems': '需選擇 {0} 項',
	'vx.form.minItems': '至少選擇 {0} 項',
	'vx.form.maxItems': '至多選擇 {0} 項',
	'vx.form.lenNumber': '需等於 {0}',
	'vx.form.minNumber': '不能小於 {0}',
	'vx.form.maxNumber': '不能大於 {0}',
	'vx.form.phone': '手機號格式不正確',
	'vx.form.email': '信箱格式不正確',
	'vx.form.idcard': '身分證號格式不正確',
	'vx.form.url': '連結格式不正確',
	'vx.form.number': '請輸入數字',
	'vx.form.pattern': '格式不正確',
	'vx.form.failed': '校驗未通過',
	'vx.common.close': '關閉'
}
