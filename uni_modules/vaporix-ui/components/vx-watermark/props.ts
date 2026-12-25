export type VxWatermarkProps = {
	/** 水印文字；和 image 都不传时整层不渲染，插槽照常显示。 */
	content?: string
	/** 水印图片地址，和文字排在同一格里，图片在上；加载失败只留文字。 */
	image?: string
	/** 平铺间距，px，默认 120，收敛到 40–400；窗口尺寸变化会自动重量，其余容器尺寸变化要重新挂载才会重铺。 */
	gap?: number
	/** 文字字号，px，默认 13，收敛到 10–32；图片按它的 1.6 倍取边长。 */
	fontSize?: number
	/** 文字颜色，字面值；不传时用 --vx-color-text-secondary，跟随页面亮暗。 */
	color?: string
	/** 整层不透明度，默认 0.1，收敛到 0.02–1；文字和图片共用这一个值。 */
	opacity?: number
	/** 每格绕自身中心旋转的角度，默认 -22，收敛到 -90–90。 */
	rotate?: number
	/** 平铺层层级，默认 9；要压过页面上的浮层时调大。 */
	zIndex?: number
	/** PC 读屏文案，如水印代表的版权说明；只读一次，不逐格重复。不传时水印保持纯装饰，不生成隐藏正文。 */
	ariaLabel?: string
}
