/**
 * English message pack. Keys match the Chinese packs; a missing key falls back to
 * Simplified Chinese and then to the key itself (see libs/locale.ts).
 *
 * Placeholders are positional: {0}, {1}. Reorder them in a translation if the
 * language needs it, but never renumber them.
 *
 * Wording avoids plural forms that break at 1 ("Minimum length 3" instead of
 * "At least 3 characters"), so no plural engine is needed in v1.
 */
export const VX_MESSAGES_EN: Record<string, string> = {
	'vx.common.confirm': 'Confirm',
	'vx.common.cancel': 'Cancel',
	'vx.common.clear': 'Clear',
	'vx.common.empty': 'No data',
	'vx.common.loading': 'Loading',
	'vx.common.loadingMore': 'Loading...',
	'vx.common.noMore': 'No more data',
	'vx.common.imageFailed': 'Image failed to load',
	'vx.common.copyFailed': 'Copy failed',

	'vx.calendar.title': 'Select date',
	'vx.calendar.placeholder': 'Please select a date',
	'vx.calendar.start': 'Start',
	'vx.calendar.end': 'End',
	'vx.calendar.months': 'Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec',
	'vx.calendar.monthText': '{1} {0}',
	'vx.calendar.weekdays': 'Su,Mo,Tu,We,Th,Fr,Sa',
	'vx.calendar.weekNames': 'Sunday,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday',
	'vx.calendar.range': '{0} – {1}',
	'vx.calendar.singleResult': '{0}, {1}',

	// English wheels show the number alone; pass a unit through vxSetMessages if needed.
	'vx.datetime.unit.year': '',
	'vx.datetime.unit.month': '',
	'vx.datetime.unit.day': '',
	'vx.datetime.unit.hour': '',
	'vx.datetime.unit.minute': '',
	'vx.datetime.unit.second': '',

	'vx.picker.empty': 'No options',
	'vx.picker.invalid': 'This option is unavailable',

	'vx.qrcode.empty': 'No QR code content',
	'vx.qrcode.overflow': 'Content exceeds capacity',
	'vx.barcode.empty': 'No barcode content',
	'vx.barcode.invalid': 'Content does not fit this barcode format',
	'vx.barcode.tooLong': 'Not wide enough for the barcode',

	'vx.link.copiedPhone': 'Phone number copied',
	'vx.link.copiedMail': 'Email copied',
	'vx.link.copied': 'Link copied',

	'vx.countdown.day': 'd',
	'vx.countdown.hour': 'h',
	'vx.countdown.minute': 'm',
	'vx.countdown.second': 's',

	'vx.form.required': 'Required',
	'vx.form.lenChars': 'Length must be {0}',
	'vx.form.minChars': 'Minimum length {0}',
	'vx.form.maxChars': 'Maximum length {0}',
	'vx.form.lenItems': 'Select exactly {0}',
	'vx.form.minItems': 'Select at least {0}',
	'vx.form.maxItems': 'Select at most {0}',
	'vx.form.lenNumber': 'Must equal {0}',
	'vx.form.minNumber': 'Minimum {0}',
	'vx.form.maxNumber': 'Maximum {0}',
	'vx.form.phone': 'Invalid phone number',
	'vx.form.email': 'Invalid email address',
	'vx.form.idcard': 'Invalid ID number',
	'vx.form.url': 'Invalid URL',
	'vx.form.number': 'Enter a number',
	'vx.form.pattern': 'Invalid format',
	'vx.form.failed': 'Validation failed',
	'vx.common.close': 'Close'
}
