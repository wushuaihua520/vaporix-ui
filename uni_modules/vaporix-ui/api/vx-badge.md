# vx-badge

徽章。用于计数、短词和圆点，也能叠在图标、头像的右上角。盒子比控件小一档，不参与点击。

## 示例

```vue
<vx-badge :value="12" />
<vx-badge :value="12" :max="9" />
<vx-badge text="NEW" type="success" />
<vx-badge :value="120" aria-label="未读 99+" />
<vx-badge absolute ring :value="9" type="danger" size="sm">
	<vx-icon name="bell" size="lg" />
</vx-badge>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| value | number | `0` | 计数；小于 1 不显示，超过 `max` 显示 `max+` |
| text | string | `''` | 自定义短文案，优先于 `value`；要显示 0 时传 `"0"` |
| max | number | `99` | 计数封顶值，超过显示 `max+` |
| dot | boolean | `false` | 只显示圆点，优先于 `text` / `value` |
| type | `primary` \| `success` \| `info` \| `warning` \| `danger` \| `default` | `danger` | 语义色 |
| variant | `solid` \| `soft` | `solid` | 实心、浅底 |
| size | `sm` \| `md` \| `lg` | `md` | 徽章尺寸，对应 `--vx-badge-height-*` |
| absolute | boolean | `false` | 定位到默认插槽的右上角 |
| offsetX | number | `0` | 在默认位置上的水平微调，单位 px；正值向右 |
| offsetY | number | `0` | 在默认位置上的垂直微调，单位 px；正值向下 |
| ring | boolean | `false` | 叠在内容上时加一圈页面底色描边和浮层阴影 |
| bgColor | string | `''` | 自定义底色，只覆盖背景 |
| color | string | `''` | 自定义文字色，只覆盖文字 |
| ariaLabel | string | `''` | 读屏文案，如「未读 99+」；缺省按 text → 计数（超 max 读本地化「超过 max」）→ dot 不出声。空 / 空白 / null 回退，不粘旧值 |

## 插槽

| 插槽 | 说明 |
| --- | --- |
| default | `absolute` 时作为被叠加的内容，如 `vx-icon`；其他情况不渲染 |

## 说明

- 三档尺寸 16 / 20 / 24，字号 12 / 13 / 14，圆点 6 / 8 / 10；单字符是正圆，多字符撑宽，轮廓固定胶囊。
- `type` 默认 `danger`，表达未读、待处理；普通计数传 `default`，其余用对应语义色。
- `value` 小于 1 不渲染；要显示 0 用 `text="0"`，`NEW` / `VIP` 这类短词也走 `text`。
- `absolute` 把圆心放在插槽内容的右上角，`offsetX` / `offsetY` 在此之上微调；叠在图标上时用 `size="sm"`，定位层不接点击。
- 角标和 `ring` 的阴影会伸出盒子，外层 `overflow: hidden` 会裁掉。
- `ring` 用 `surface` 描边加浮层阴影，只在叠图标、头像、图片时打开；`color` / `bgColor` 是字面值，要跟主题用 `type`。

## PC 交互与读屏

只在 `vxDesktopInteraction` 为真的 Web 桌面启用；legacy / 600 宽回退收回本批加的 sr 节点与 `aria-hidden`，原 DOM 与尺寸不变。

- 只读展示、不进 Tab：不加 `role` / `aria-live` / `tabindex` / `vx-pc-focusable`，不抢焦点，也不把 badge 当 status。需要播报动态未读时由业务用 `vx-toast` / 自己的 live region。
- 读数只给一份：桌面下可见胶囊（`.vx-badge__mark`）整只 `aria-hidden`，由视觉隐藏的 `.vx-badge__sr` 承载文本：`ariaLabel`（trim 后非空）→ 根节点原 `aria-label` 快照 → `text` → `value` 的显示文本。`ariaLabel` 默认空串；清空 / 空白 / null 回到当前 locale 的默认读法，不粘旧值。
- 计数：1 到 `max` 读数字；超过 `max` 的视觉 `99+` 默认读当前 locale「超过 99 / 超過 99 / More than 99」，不念「99加号」。需要业务状态时传 `ariaLabel`（如「未读 99+」）。`text` 优先于 `value`（要读 0 用 `text="0"`，空串回 `value`）；`dot=true` 优先于 text / value，没有 `ariaLabel` 时是纯装饰（mark `aria-hidden`、无 sr 文本），有 `ariaLabel` 时只读它。`value` 0 / 负数 / NaN 不渲染；小数向下取整；超大数按 `max` 封顶。
- `absolute`：默认插槽（图标等）保留自己的语义与 Tab，读屏顺序是插槽内容 → 徽章读数一次。叠在 `vx-button` / `vx-link` 内时，这份读数会并入控件的可访问名称（只读一次）；控件如果自己写了 `aria-label` 会覆盖内容名称，记得把未读数并入那段文案。dot 没有 `ariaLabel` 时是纯装饰，控件的未读状态要由 `ariaLabel` 或控件名称给出。
- 动态：`value` / `text` / `max` / `dot` / `ariaLabel` / locale 与显示 → 隐藏 → 再显示都会对账；不加 aria-live，不做自动播报。600 / legacy 收回 sr 节点与 mark 的 `aria-hidden`，显式 `ariaLabel` 按旧 attrs 约定写回根节点 `aria-label`。
- 不改 `absolute` 定位 / `offsetX` / `offsetY` / `ring` / 尺寸 / 颜色 / `variant` 与默认插槽排版。
