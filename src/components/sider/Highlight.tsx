import { Fragment } from 'react'
import styles from './Highlight.module.css'

/**
 * 搜索命中高亮：按关键词把文本切成片段，命中片段包成 mark。
 * 用 indexOf 逐段匹配而不是拼正则，关键词里的 `.`、`(` 等字符按字面处理，不需要转义。
 * 片段以文本节点渲染，由 React 负责转义，不会把用户输入当作标记解析。
 */
export const Highlight = ({ text, keyword }: { text: string; keyword: string }) => {
  const trimmed = keyword.trim()
  if (!trimmed) {
    return <>{text}</>
  }
  const lower = text.toLowerCase()
  const needle = trimmed.toLowerCase()
  const parts: { text: string; hit: boolean }[] = []
  let from = 0
  for (;;) {
    const index = lower.indexOf(needle, from)
    if (index === -1) {
      parts.push({ text: text.slice(from), hit: false })
      break
    }
    if (index > from) {
      parts.push({ text: text.slice(from, index), hit: false })
    }
    parts.push({ text: text.slice(index, index + trimmed.length), hit: true })
    from = index + trimmed.length
  }
  return (
    <>
      {parts.map((part, index) =>
        part.hit ? (
          <mark key={index} className={styles.mark}>
            {part.text}
          </mark>
        ) : (
          <Fragment key={index}>{part.text}</Fragment>
        )
      )}
    </>
  )
}
