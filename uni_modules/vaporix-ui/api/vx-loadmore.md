# vx-loadmore

列表尾部正在加载下一页。转圈加一句文案，和 `vx-nomore` 共用同一套上下留白，替换时不跳高度。

## 示例

```vue
<vx-loadmore />
<vx-loadmore text="上拉加载更多..." />
<vx-loadmore type="primary" size="lg" />
<vx-loadmore variant="arc" text="正在加载更多..." />
<vx-loadmore variant="bars" text="正在加载更多..." />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| text | string | `'正在加载...'` | 加载文案；传空串只显示转圈 |
| ariaLabel | string | `''` | 可选读屏名称；空 / 空白 / null 时回退 text，text 也为空时回退当前 locale「加载中」 |
| type | `primary` \| `success` \| `info` \| `warning` \| `danger` \| `default` | `default` | 转圈颜色，不改变文案颜色 |
| size | `sm` \| `md` \| `lg` | `md` | 转圈 14 / 18 / 22，文案 13 / 13 / 15 |
| variant | `ring` \| `arc` \| `bars` | `ring` | 转圈形态，和 `vx-loading` 共用 |

没有事件和插槽。

## 说明

- 只表示列表正在加载，不承载点击和重试；需要「加载更多」按钮时用按钮。
- 上下留白 16，文案单行不换行，避免和 `vx-nomore` 切换时跳高。
- 和 `vx-nomore` 放在同一个位置，加载中显示一个、结束后换另一个，不要同时渲染。
- 放在分组卡片外；转圈默认次要灰，需要主色时传 `type="primary"`。

## PC 交互与读屏

vx-loadmore 是只读加载状态，不是按钮 / dialog：没有 tabindex、焦点环、点击、键盘监听或焦点陷阱。桌面下**根节点**是整块唯一的 `role="status"` + `aria-live="polite"` + `aria-atomic="true"`，名称按 `ariaLabel`（trim 后非空）→ 根节点原 `aria-label` → 调用方 `aria-labelledby`（动态改绑跟随）→ `text` → 当前 locale「加载中 / 載入中 / Loading」。`text=""` / 纯空白只画转圈时也回退「加载中」，不会空名；不传 text 用 locale 的「正在加载...」。`type` / `size` / `variant` 只改转圈与字号，名称不变也不重播；只有 `text` / `ariaLabel` / locale 真正改变名称时才重写 `aria-label`。

内层 `vx-loading` 只做视觉展示：桌面下它的根节点挂 `aria-hidden="true"`，原来那套 status / live / aria-label 仍在 DOM 里但整棵子树不在可访问树里，所以整块状态只被读一次。内层 `wrap=false` 仍然生效，布局 / 上下 16 边距 / 13·15 文案 / 14·18·22 转圈与过渡都不变。**不写 `aria-busy`**：`aria-busy` 是让辅助技术把 live 更新攒到 false 再播报的容器状态，而 loadmore 本身就是这条播报，结束时通常被 `v-if` 移走；加载中的内容容器（如 `vx-virtual-list` 根）自己会挂 `aria-busy="true"`。多个 loadmore 各自是独立的 status、名称取各自 text；和静态 `vx-nomore` 相邻时只有 loadmore 是 live status。显式 `ariaLabel` 在 legacy / 600 仍按旧 attrs 约定写回根节点；其余新增语义（role / aria-live / aria-atomic / aria-label / aria-labelledby 与内层 aria-hidden）在 legacy / 600 收回，DOM 和外观不变；外层业务不要再给一屏里重复的 loadmore 套第二层 live region。
