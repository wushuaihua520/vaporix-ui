# vx-image-group

图片组合。用 `items` 按顺序排缩略图，支持三档方框、三种形状、横向 / 纵向和重叠 / 留缝；多行在 row 下打开 `wrap`。整张图默认可点，点击抛 `click(index, item)`，图片失败时换成占位图并抛 `error(index, item)`。

## 示例

```vue
<vx-image-group :items="photos" @click="preview" />

<vx-image-group :items="photos" size="sm" shape="circle" :offset="-12" ring />

<vx-image-group :items="photos" :offset="8" wrap />

<vx-image-group :items="photos" direction="column" :offset="8" />

<vx-image-group :items="photos" mode="aspectFit" shape="square" :clickable="false" />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| items | VxImageGroupItem[] | `[]` | `{ src, id?, alt?, ariaLabel? }`；空数组不渲染，null 按空数组处理 |
| size | `sm` \| `md` \| `lg` | `md` | 方框 40 / 64 / 88 |
| shape | `rounded` \| `circle` \| `square` | `rounded` | 形状；circle 用于头像 |
| mode | `aspectFill` \| `aspectFit` \| `scaleToFill` | `aspectFill` | 图片填充方式 |
| direction | `row` \| `column` | `row` | 横向一行或纵向一列 |
| offset | number | `0` | 相邻偏移，单位 px；负值重叠，正值留缝 |
| wrap | boolean | `false` | row 下多行；负 offset 按 0 处理 |
| ring | boolean | `false` | 每张图加 2px 内描边，重叠时分开 |
| ringColor | string | `''` | 描边颜色，字面值；默认 surface |
| clickable | boolean | `true` | 按下变淡并抛 `click`；静态展示传 `false`，不抛事件也不拦点击 |
| ariaLabel | string | `''` | 整组可读名称（PC 桌面交互）；trim 后为空时回退本地化「图片组」，不粘旧值 |

### items 每项

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| src | string | 图片地址；空字符串显示占位图，不抛 `error` |
| id | string | 可选业务标识，原样带回 `click` / `error`；不作为读屏名称 |
| alt | string | 可选图片说明；可点缩略图的可读名称优先用它，同时写到图片 `alt` |
| ariaLabel | string | 可选，可点缩略图的显式可读名称；`alt` 为空时使用 |

## 事件

| 事件 | 说明 |
| --- | --- |
| click | 可点图被点按时触发，回传 `index` 和该项 `item` |
| error | 图片加载失败时触发一次，回传 `index` 和该项 `item`；`src` 为空只显示占位图，不抛事件 |

## 说明

- 方框固定正方形，不跟父级宽度缩放，同一组只用一档 `size`；圆角跟 `size` 取 6 / 8 / 10。
- `offset` 单位 px，取整；重叠量建议控制在方框三分之一以内。
- `wrap` 只在 `row` 下生效，父级要有宽度边界；横向和纵向留缝都取 `offset`，负值按 0，`column` 忽略 `wrap`。
- `ring` 是方框内侧的 2px 描边，默认 `surface`；放在页面底色上时传 `ring-color`。
- 加载失败或 `src` 为空显示占位底色和图标，失败抛 `error`、空地址不抛；同一个地址只抛一次。
- `clickable` 默认打开，点击停在单张图上；静态展示传 `:clickable="false"`，点缩略图等同于点外层行。
- 不加外框、底色和外部间距；标题、「查看全部」和删除由外层卡片或列表行承担。
- 没有最大数量 / `maximum`、`disabled`、`loading` 属性，传多少张就渲染多少张；尺寸、圆角、间距、形状都只改样式，不改变语义。
- 从 ThorUI `tui-image-group` 迁移：`imageList` → `items`，`width` / `height` → `size`，`distance` → `offset`，`multiLine` → `wrap`，`borderWidth` → `ring`；`@errorEvent` → `@error`。

## PC 交互（第二十一批）

- 桌面且 `items.length > 0` 时根节点是 `role="group"`；名称取 `ariaLabel` → 根节点原有 `aria-label` → 本地化「图片组」，根节点有 `aria-labelledby` 时优先它。legacy / 600 收回 role 与默认名，显式 `ariaLabel` 仍按旧 attrs 写回根节点。
- `clickable` 时每张缩略图是独立 Tab 停靠点的 `role="button"`：名称 `item.alt` → `item.ariaLabel` → 本地化「第 N 张图片，共 M 张」（英文 `Image N of M`），从不使用 URL 或 `id`。Enter / Space 走同一个 `click(index, item)` 出口并忽略 `repeat` / `isComposing`；沿用原鼠标点击路径，不修改 `click` / `error` 参数，也不替业务打开 `vx-gallery`。
- `clickable=false` 的静态组不挂 `role="button"` / `tabindex` / 焦点环类；`clickable=true` 时空 `src` 占位和坏图占位仍是独立 Tab 停靠点的命名 button（原 `click` / `error` 出口不变）。占位 `vx-icon` 是装饰（`aria-hidden`）。图片 `alt` 只放显式 `alt` / `ariaLabel`，都没有时留空，避免浏览器把地址当名称读。重复 `src`、空 `id` 各自仍是独立缩略图；坏地址只抛一次 `error(index, item)`，空地址不抛。
- 动态删掉获焦的图时焦点接同下标的下一张（越界收最后一张）；清空 `items` 卸载根节点并把焦点交文档顺序下一个可聚焦元素（无则上一个），恢复后重新挂 role / tabindex / 名称。`clickable` 开关、`size` / `shape` / `direction` / `offset` / `wrap` / `ring`、keyed 重建、locale 切换都重新对账。
- 焦点环用全局 `.vx-pc-focusable:focus-visible`（2px / -3px currentColor 内收），只挂可点缩略图；满幅图片会盖住内收 outline，所以可点 tile 内还有一层只在 `:focus-visible` 显示的 `.vx-image-group__focus`（3px 内收、2px 实线、currentColor、`pointer-events:none`）把同一圈焦点环画在上面。`items` 或单项传 null、`ringColor` 传 null 都不抛错。
