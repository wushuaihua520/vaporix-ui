import { VxIconVariant, VxSemantic, VxSize } from '../../libs/types/common'
import { VxIconName } from '../../libs/icons/codepoints'

/** 一个标签栏项。图片优先于字体图标；action 项只抛点击，不参与选中。 */
export type VxTabbarItem = {
	/** 文案，建议 2–4 个字，单行省略。 */
	text?: string
	/** 字体图标名，取值由 libs/icons/codepoints.ts 生成；有 image 时用图片。 */
	icon?: VxIconName
	/** 选中时的字体图标名；不传时沿用 icon。 */
	activeIcon?: VxIconName
	/** 图标图片地址，优先于字体图标；成对传 activeImage。 */
	image?: string
	/** 选中时的图片地址；不传时沿用 image。 */
	activeImage?: string
	/** 计数角标，小于 1 不显示；超过 badgeMax 显示 max+。 */
	badge?: number
	/** 只显示圆点，优先于 badge。 */
	dot?: boolean
	/** 禁用后不响应点击，图标和文字转灰。 */
	disabled?: boolean
	/** 凸起成圆钮，浮在标签栏上沿；一个标签栏最多一个，多传时只认第一个。只有圆钮接收点击。 */
	raised?: boolean
	/** 只做按钮：点击不写 v-model，只抛 click；通常和 raised 一起用。 */
	action?: boolean
}

export type VxTabbarProps = {
	/** 标签栏项，一屏 3–5 个；空数组不渲染。 */
	items?: Array<VxTabbarItem>
	/** 栏高、图标和凸起按钮档位，默认 md。 */
	size?: VxSize
	/** 选中态和凸起按钮的语义色，默认 primary。 */
	type?: VxSemantic
	/** 固定在页面底部；默认打开。 */
	fixed?: boolean
	/** 固定时在文档流里占同高，默认打开；标签栏放在页面末尾才有意义。 */
	placeholder?: boolean
	/** 为底部手势条留白，默认打开；栏底色一直铺到屏幕底边。 */
	safeArea?: boolean
	/** 顶部 1px 分割线，默认打开。 */
	divider?: boolean
	/** 灵动岛：整条收成居中的悬浮胶囊，不再横贯屏幕，底下的内容从胶囊两侧露出来。未选中项只留图标，选中项向右展开成图标加文案的浅色胶囊，切换时展开列和收起列同时长过渡。胶囊高沿用栏高，展开列随文案估宽收紧（图标-文字间距取 gap），内边距和底部间隙取 --vx-tabbar-island-*。每一项都要有 icon 或 image，没有文案的项不展开；凸起项（raised）和顶部分割线在这个风格里不生效。 */
	island?: boolean
	/** 液态玻璃风格：整条收成悬浮胶囊，磨砂玻璃底加发丝描边，选中项用 type 的浅色胶囊滑动指示。传 true 强制玻璃；不传或 false 跟随全局控件风格（libs/global-style 的 isGlassStyle）。iOS 26+ 用系统液态玻璃材质（15~25 降级为系统毛玻璃）；材质明暗只跟系统外观走，所以玻璃面上叠一层主题半透底把明暗压回应用主题（暗色主题下不致配到浅材质）；Android / 鸿蒙 / Web 用 backdrop-filter 磨砂，小程序保持半透明底。玻璃底不接 bgColor。 */
	liquidGlass?: boolean
	/** 固定时整条（或胶囊）的宽度，数字是 px，也接受字面值；默认自适应，灵动岛按列宽求和。仅 fixed 生效。 */
	width?: number | string
	/** 栏高 / 胶囊高，数字是 px，也接受字面值；覆盖 size 档位令牌，普通栏、玻璃胶囊和灵动岛一并生效。 */
	height?: number | string
	/** 固定时距屏幕左边的距离，数字是 px，也接受字面值；覆盖默认档（普通栏贴安全区左边，玻璃 12）。灵动岛居中，不生效。 */
	left?: number | string
	/** 固定时距屏幕右边的距离，覆盖默认档（普通栏贴安全区右边，玻璃 12）。灵动岛居中，不生效。 */
	right?: number | string
	/** 固定时距屏幕底部的净距，数字是 px，也接受字面值；覆盖默认档（普通栏 0，玻璃和灵动岛 12）。胶囊风格的底部不再叠加手势条留白，这个值就是胶囊离屏幕底的距离。 */
	bottom?: number | string
	/** 图标与文字的间距（px），0 走档位默认：普通栏上下排列 2 / 2 / 4（跟 size），灵动岛并排 6。 */
	gap?: number
	/** 图标加文字整体在栏内的纵向偏移（px），正数向下；只挪内容，热区仍是整条栏身。 */
	offsetY?: number
	/** 灵动岛展开列文字在前：文字在左、图标在右。只对灵动岛的并排布局生效，展开时图标随胶囊向右让位。 */
	textFirst?: boolean
	/** 玻璃透档：regular 是常规磨砂（默认），clear 更透、内容从底下看得更清；可读性弱一档，浅色页面会近乎隐形。iOS 换系统 clear 材质，Android / 鸿蒙 / Web 换更透的底色，小程序无磨砂、不生效。仅在 liquidGlass 下有意义。 */
	glassStyle?: 'regular' | 'clear'
	/** 切换选中项时的回弹动画：新选中的图标先收一档再弹回，文案同时上浮归位，默认打开；关闭后切换直接落位。 */
	animated?: boolean
	/** 整条底色，字面值或主题令牌；不传时用 surface。 */
	bgColor?: string
	/** 未选中的文字和字体图标颜色，字面值或主题令牌；图片不受影响。 */
	color?: string
	/** 计数角标封顶，默认 99。 */
	badgeMax?: number
	/** 角标语义色，默认 danger；和徽章一样表达未读、待处理。 */
	badgeType?: VxSemantic
	/** 未选中字体图标的字重，默认 regular；图片不受影响。 */
	iconVariant?: VxIconVariant
	/** 选中字体图标的字重，默认 regular；做线性转实心时传 fill。 */
	activeIconVariant?: VxIconVariant
	/** 固定时的浮层层级，默认 1，和固定页脚同档。 */
	zIndex?: number
}
