# vx-watermark

覆盖在内容上的平铺水印。文字或图片按固定间距铺满容器，每格绕自身中心旋转，整层共用一档不透明度。容器尺寸用 `createSelectorQuery` 量出来（挂载时一次，窗口尺寸变化时重量），按量到的宽高算格数，不依赖 canvas，也不改插槽内容的布局。

## 示例

```vue
<vx-watermark content="内部资料">
	<view class="page vx-theme-light">
		<vx-text block text="仅限项目组内部传阅" />
	</view>
</vx-watermark>

<vx-watermark content="已审核" :gap="160" :font-size="16" :opacity="0.14">
	<view class="page vx-theme-light">
		<vx-text block text="审核人：张三" />
	</view>
</vx-watermark>

<vx-watermark image="/static/logo.png" :gap="100">
	<view class="page vx-theme-light">
		<vx-text block text="图片水印" />
	</view>
</vx-watermark>

<vx-watermark content="草稿" color="#b91c1c" :rotate="-35" :z-index="20">
	<view class="page vx-theme-light">
		<vx-text block text="草稿，勿外发" />
	</view>
</vx-watermark>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| content | string | `''` | 水印文字；和 image 都不传时整层不渲染 |
| image | string | `''` | 水印图片地址，和文字排在同一格，图片在上 |
| gap | number | `120` | 平铺间距，px，收敛到 40–400 |
| fontSize | number | `13` | 文字字号，px，收敛到 10–32；图片按它的 1.6 倍取边长 |
| color | string | `''` | 文字颜色，字面值；不传时跟随页面亮暗 |
| opacity | number | `0.1` | 整层不透明度，收敛到 0.02–1，文字和图片共用 |
| rotate | number | `-22` | 每格绕自身中心旋转的角度，收敛到 -90–90 |
| zIndex | number | `9` | 平铺层层级；要压过页面浮层时调大 |

只有一个默认插槽。无事件、无方法：水印是纯展示层，点按、刷新和校验由业务承载。

## 说明

- 一层即整块覆盖：文字和图片是同一个平铺层，分别改不了位置、间距和透明度。要两块水印就叠两个组件。
- 挂载后量一次；窗口尺寸变化（转屏、分屏、桌面缩放）会重新量。改 `gap`、`rotate` 只按已量到的宽高重画格内，不重量容器；抽屉展开、列表重排这类同窗口内的布局变化不会自动重铺，重新挂载才生效。
- 根节点 `overflow: hidden`，探出容器的格子会被裁掉。代价是插槽里需要溢出的内容（阴影、下拉面板）也会被裁掉，这类内容放到组件外层。
- 平铺层 `pointer-events: none`，不挡插槽里的点击；拍平后这条会失效，所以平铺层不要加 `flatten`。
- 默认色取 `--vx-color-text-secondary`，亮暗两套跟随页面。水印本身不判断主题、不读存储。
- 内容高度为 0 时铺不出格子：插槽里要有实际占位的元素，或者给外层定高。空容器上不会凭空出现水印。
