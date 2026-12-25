# vx-section

区块标题栏。标题、说明、竖线和右侧短操作组成一个标题层，不包内容。`title` / `description` 是文案快捷入口，默认插槽替换标题，`suffix` 替换说明。

## 示例

```vue
<vx-section title="今日推荐" description="根据你的浏览记录更新，每天 6:00 刷新。" />

<vx-section title="前端工程化" description="构建、规范和发布流程。" marker />

<vx-section title="设计系统" description="令牌、组件和文档。" marker marker-color="#7c3aed" />

<vx-section title="账户安全" description="最近 30 天内更新" variant="soft" marker>
	<template #prefix>
		<vx-icon name="shield" size="md" type="primary" />
	</template>
	<template #extra>
		<view class="section-action" @click="openSecurity">
			<text class="section-action__text">查看全部</text>
			<vx-icon name="chevron-right" size="sm" color="var(--vx-color-primary-pressed)" />
		</view>
	</template>
</vx-section>

<vx-section title="发布状态" marker>
	<template #suffix>
		<view class="section-tags">
			<vx-tag size="sm" type="success" variant="soft" text="已发布" />
			<vx-tag size="sm" type="default" variant="soft" text="自动同步" />
		</view>
	</template>
</vx-section>

<vx-section size="lg" title="第一章 · 起点" description="2026 年 10 月 27 日" marker divider />

<vx-section clickable title="查看全部订单" description="整条可点，点击更新状态。" @click="openOrders" />

<vx-section title="订单列表" description="按时间倒序" :heading-level="2" marker />
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title | string | `''` | 标题；传默认插槽时忽略 |
| description | string | `''` | 标题下的补充说明；传 `suffix` 插槽时忽略 |
| size | `sm` \| `md` \| `lg` | `md` | 标题、说明、竖线和留白档位 |
| variant | `plain` \| `soft` | `plain` | 透明底，或带浅底和 `md` 圆角的标题条 |
| marker | boolean | `false` | 标题前的 3px 竖线 |
| divider | boolean | `false` | 标题内容下方的 1px 分割线 |
| clickable | boolean | `false` | 整条可点：按下变淡并抛 `click` |
| titleColor | string | `''` | 标题自定义颜色，字面值 |
| descriptionColor | string | `''` | 说明自定义颜色，字面值 |
| markerColor | string | `''` | 竖线自定义颜色，字面值 |
| dividerColor | string | `''` | 分割线自定义颜色，字面值 |
| headingLevel | number | `0` | 仅桌面 + `title` prop：可选标题层级 1–6，写 `role="heading"` / `aria-level`；不传 / 0 / 越界 / 非整数不生成 heading |
| ariaLabel | string | `''` | 仅 PC `clickable` 整条按钮的读屏名称覆盖；空 / 空白 / null 回落内容名或本地化「区块」 |

## 事件

| 事件 | 说明 |
| --- | --- |
| click | `clickable` 时点击整条触发，不带参数 |

## 插槽

| 插槽 | 说明 |
| --- | --- |
| default | 标题，替换 `title`；内容自己带字号和颜色 |
| prefix | 标题左侧图标、编号或品牌标记；和 `marker` 可以同时使用 |
| extra | 标题行右侧短操作，如「查看全部」；不冒泡到整条 |
| suffix | 说明区，替换 `description`；放标签、时间或自定义富文本 |

## 说明

- 标题 15 / 17 / 20，行高 22 / 24 / 28，字重 600；说明 `sm` / `md` 13 / 20，`lg` 15 / 22。
- `plain` 上下各留 4；`soft` 用浅底加 `md` 圆角和 8/12、12/16、16/24 的内边距，浅底上的说明单独调色保证 4.5:1。
- `marker` 3px 宽、高 14 / 16 / 20，胶囊圆头；只作区块标记，不用语义色装饰。
- `divider` 画在标题内容下方 8 / 8 / 12 处，不替代区块之间的 24 留白。
- `extra` 是独立目标，不冒泡到整条；静态标题栏不拦点击，也不加箭头暗示可点。
- 四个颜色 props 是字面值，要跟主题就传 `var(--vx-color-*)`。
- 标题栏不包内容、不加外部间距，内容紧跟其后。
- ThorUI `tui-section` 迁移：`descr` → `description`，`isLine` → `marker`，`color` → `titleColor`，`size` 改 `sm | md | lg`，`background` 用 `variant="soft"`。

## PC 交互与读屏

- 标题 / 说明仍是普通内容，默认不生成 `heading`。需要标题层级时给 `title` prop 传 `headingLevel` 1–6（按页面大纲选 2–4）；只标 `.vx-section__title`，description 不进入 heading。默认插槽替换标题时由调用方自己的 heading / 标题元素控制层级。`0`、越界、小数、字符串和 `null` 都不写 `role` / `aria-level`，动态改成非法值会收回旧值。
- `clickable=true` 时，桌面下整条有一个覆盖标题、说明与 extra 的透明 `role="button"` 代理，单独作为 `.vx-section__head` 的子节点（与 heading / extra 同级，不包任何插槽，`pointer-events:none`）。它是唯一的 Tab 停靠点；Enter / Space 走原无参数 `click` 出口，忽略 `repeat` 与 `isComposing`。`clickable=false` 不渲染代理，也不会多出 Tab / 焦点环；原实现没有 `disabled` prop，本批不新增。
- 代理的 `aria-label` 按 `ariaLabel` → `title + description`（默认插槽 / `suffix` 插槽改为读取它们的可见文案）→ 当前 locale「区块 / 區塊 / Section」。`prefix` 与 extra 不并入名称；默认插槽 / suffix 里若放按钮，建议显式 `ariaLabel` 命名。多个同名 section 各自独立，不加序号、不生成 id，也不用 `aria-labelledby`。
- 没有显式 `ariaLabel`、标题也无合法 heading 层级时，可点状态的标题 / 说明文本 `aria-hidden`，由按钮名承载一次；有 `headingLevel` 时 title 保留 heading（读屏可导航，同时按钮名会再带标题），description 仍隐藏。显式 `ariaLabel` 生效时不隐藏标题 / 说明，避免覆盖名漏掉可见信息。默认 / suffix 插槽文本不隐藏，内容变化用 MutationObserver 重新取名称。
- `marker` / `divider` 是装饰，桌面下 `aria-hidden`；`prefix` / `extra` 是调用方内容，不隐藏、不并入名称。extra 内的链接 / 按钮 / 输入保留自己的 role、名称与 Tab 顺序。鼠标点击仍走原来的 root `@click`（保留 `stopPropagation` 与 `$event` 入口）；extra 仍 `@click.stop`，独立触发，不会触发整条或外层。
- 撤销 `clickable`、清空 `title` 与 `description` 使根节点 `v-if` 卸载、或 keyed 重建时，若焦点在代理上，按文档顺序接下一站（没有就上一站），用户已移走不抢；`clickable` 恢复 / 清空后重新出现不会自动抢回焦点，只重新进入 Tab 顺序。600 宽 / legacy 收回全部新增 `role` / `tabindex` / `aria-*` / 焦点环类，显式 `ariaLabel` 仍按旧 attrs 约定写回根节点 `aria-label`；调用方写在根上的 `role`、`aria-labelledby`、`aria-describedby` 等不改写。
- 未改尺寸 / 边距 / 竖线 / 分割线 / 字体 / `soft` 内边距 / 颜色；代理覆盖整条含上下留白和 divider 的几何范围，但不增加布局节点高度。没有新增事件 / 插槽；新增可选 props `headingLevel`、`ariaLabel` 和三语 `vx.section.label`。
