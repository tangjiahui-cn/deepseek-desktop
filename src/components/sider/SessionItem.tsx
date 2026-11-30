import clsx from 'clsx'
import { memo, useState } from 'react'
import { useTranslate } from '../../i18n/index.js'
import {
  IconEditOutline16,
  IconEllipsisOutline16,
  IconStarFill16,
  IconStarOutline16,
  IconTrashOutline16,
} from '../base/icons.js'
import { renameSession, selectSession, setSessionFavorite } from '../../services/chat/store.js'
import { showToast } from '../base/toastState.js'
import type { SessionSummary } from '../../services/chat/types.js'
import { IconButton } from '../base/IconButton.js'
import { Menu } from '../base/Menu.js'
import { closeMobileSider } from './mobileSiderState.js'
import { Highlight } from './Highlight.js'
import styles from './SessionItem.module.css'

export const SessionItem = memo(function SessionItem({
  session,
  keyword,
  active,
  onDelete,
}: {
  session: SessionSummary
  /** 搜索关键词，命中部分以高亮渲染 */
  keyword: string
  active: boolean
  onDelete: () => void
}) {
  const t = useTranslate()
  const [editing, setEditing] = useState(false)
  /** 菜单展开期间保持「更多」按钮可见，菜单才不会因为鼠标移出条目而丢失定位锚点 */
  const [menuOpen, setMenuOpen] = useState(false)
  const displayTitle = session.title || t('untitledChat')

  if (editing) {
    const finish = (title: string) => {
      setEditing(false)
      if (title.trim() && title.trim() !== displayTitle) {
        renameSession(session.id, title.trim())
      }
    }
    return (
      <input
        className={styles.renameInput}
        defaultValue={displayTitle}
        autoFocus
        onFocus={(event) => event.target.select()}
        onBlur={(event) => finish(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
            finish(event.currentTarget.value)
          } else if (event.key === 'Escape') {
            setEditing(false)
          }
        }}
      />
    )
  }

  return (
    <div
      className={clsx(styles.item, active && styles.active, menuOpen && styles.menuOpen)}
      onClick={() => {
        selectSession(session.id)
        closeMobileSider()
      }}
    >
      {session.favorite ? (
        <span className={styles.favoriteStar} aria-hidden="true">
          <IconStarFill16 />
        </span>
      ) : null}
      <div className={styles.title}>
        <Highlight text={displayTitle} keyword={keyword} />
      </div>
      <div className={styles.action} onClick={(event) => event.stopPropagation()}>
        <Menu
          onOpenChange={setMenuOpen}
          options={[
            {
              key: 'rename',
              label: t('sessionItemMenuRenameOption'),
              icon: <IconEditOutline16 />,
              onSelect: () => setEditing(true),
            },
            {
              key: 'favorite',
              label: t(
                session.favorite
                  ? 'sessionItemMenuUnfavoriteOption'
                  : 'sessionItemMenuFavoriteOption'
              ),
              icon: <IconStarOutline16 />,
              onSelect: () => {
                const favorite = !session.favorite
                setSessionFavorite(session.id, favorite)
                showToast({ key: favorite ? 'sessionFavorited' : 'sessionUnfavorited' })
              },
            },
            {
              key: 'delete',
              label: t('delete'),
              icon: <IconTrashOutline16 />,
              danger: true,
              onSelect: onDelete,
            },
          ]}
        >
          {({ toggle }) => (
            <IconButton icon={<IconEllipsisOutline16 />} aria-label={t('more')} onClick={toggle} />
          )}
        </Menu>
      </div>
    </div>
  )
})
