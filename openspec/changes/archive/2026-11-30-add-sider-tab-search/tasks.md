# Tasks

## 1. 文案

- [x] 1.1 在 `src/i18n/zh.ts` 与 `src/i18n/en.ts` 新增搜索名称、三种范围占位文案、清空搜索、搜索空状态标题与提示共 7 个 key，中英文一一对应；运行 `pnpm type`（`en.ts` 需满足 `Record<TranslationKey, string>`，缺 key 会直接报错）

## 2. 标签行的展开与收起

- [x] 2.1 把 `src/components/sider/Sider.tsx` 的标签行拆成 `tabsRow` 容器 + 现有三个标签 + 搜索图标 + 搜索框结构；在 `Sider.module.css` 实现覆盖式展开（绝对定位、`width: 28px → 100%`、180ms 过渡、标签淡出），并同步 `Sider.module.css.d.ts`；运行 `pnpm type` 与 `pnpm build`，确认标签行高度与列表起始位置不变
- [x] 2.2 实现展开与收起的四条路径：悬停/点击图标展开并在展开后聚焦输入框；`Esc`（`document` 级监听）、清空按钮（只清空、保持展开）、无输入内容时鼠标移出标签行收起；有关键词时点击标签行以外保留结果；运行 `pnpm lint`，用无头 Chrome 逐条验证并截图到 `tmp/evidence/`
- [x] 2.3 补齐无障碍：搜索图标 `aria-label` + `aria-expanded` + `aria-controls`；展开时 `tablist` 加 `aria-hidden`、三个标签 `tabIndex=-1`、输入框 `tabIndex=0`，输入框 `aria-label` 使用范围文案；用无头 Chrome 验证焦点落在输入框、展开时标签不可 Tab 聚焦
- [x] 2.4 移动端抽屉适配：标签行 36px、输入框字号 16px、搜索图标按钮 36px，点击展开；用无头 Chrome 在 390px 视口打开抽屉验证展开与字号，截图到 `tmp/evidence/`

## 3. 过滤与高亮

- [x] 3.1 新增 `src/components/sider/Highlight.tsx` 与样式：受控 `{ text, keyword }`，按 `indexOf` 分段（不做正则替换），命中片段包成 `<mark>`，其余片段原样输出并对文本做 HTML 转义；运行 `pnpm type`，用无头 Chrome 验证 `a.b`、`(` 等特殊字符关键词只高亮字面命中、不出现整段误高亮
- [x] 3.2 在 `Sider.tsx` 用 `useMemo` 实现过滤：`keyword = query.trim().toLowerCase()`；「全部 / 收藏夹」按 `(title || t('untitledChat'))` 不区分大小写匹配，「书签」按摘要或来源标题匹配；`groupSessions` 只渲染有命中的分组；运行 `pnpm type`，用无头 Chrome 验证三个标签页各自的命中集合与清空后恢复完整列表
- [x] 3.3 给 `SessionItem` 与 `BookmarkItem` 增加 `keyword` 属性并接入 `Highlight`（标题、摘要、来源标题）；运行 `pnpm type`，用无头 Chrome 验证长标题仍单行省略、书签摘要仍两行截断、高亮不改变行数
- [x] 3.4 区分搜索空状态与原有空状态：有关键词且当前标签页无命中时显示「没有匹配的内容 / 换个关键词试试」，无关键词时收藏夹与书签仍显示原有空状态；运行 `pnpm lint`，用无头 Chrome 验证无命中、清空后回到「暂无收藏的对话」/「暂无书签」

## 4. 集成验证

- [x] 4.1 运行 `pnpm type`、`pnpm lint`、`pnpm build`，全部通过且无新增告警
- [x] 4.2 用无头 Chrome 跑一遍交互回归：悬停展开、点击展开、按标签过滤、命中高亮、`Esc`、清空按钮、空内容移出、有内容点外部、无命中空状态、中英文占位文案、移动端抽屉；断言与截图放到 `tmp/evidence/sider-search/`
- [x] 4.3 核对浅色与深色主题下的标签行、展开态、命中高亮与空状态截图，确认与现有侧栏视觉一致，没有出现布局跳动或高亮溢出

## Workflow follow-up

- 用户验收后使用 `openspec-archive-change` 归档，并把 delta 同步进 `openspec/specs/sidebar-navigation/spec.md`。
- 归档完成后按项目要求询问是否提交并发布；未确认前不提交、不推送、不发布。
