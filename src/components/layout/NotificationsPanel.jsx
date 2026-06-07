import { useEffect, useRef, useState } from 'react'
import { ArrowLeftRight, Landmark, CheckCheck } from 'lucide-react'
import { notifications as initialNotifications } from '../../data/notifications'

const filters = [
  { key: 'all', label: 'All' },
  { key: 'transfer', label: 'Transfers', icon: ArrowLeftRight },
  { key: 'account', label: 'Account', icon: Landmark },
]

export default function NotificationsPanel({ open, onClose, anchorRef }) {
  const [items, setItems] = useState(initialNotifications)
  const [filter, setFilter] = useState('all')
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const handleClick = e => {
      if (panelRef.current?.contains(e.target)) return
      if (anchorRef?.current?.contains(e.target)) return
      onClose()
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open, onClose, anchorRef])

  if (!open) return null

  const filtered = items.filter(n => filter === 'all' || n.type === filter)
  const unreadCount = items.filter(n => !n.read).length

  const markAllRead = () => setItems(prev => prev.map(n => ({ ...n, read: true })))

  return (
    <div
      ref={panelRef}
      className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl z-40 overflow-hidden animate-[slideDown_0.15s_ease-out]"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="font-semibold text-sm text-slate-900 dark:text-white">Notifications</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            <CheckCheck size={13} />
            Mark all read
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-1.5 px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
        {filters.map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg transition-colors ${
              filter === f.key
                ? 'bg-indigo-600 text-white'
                : 'text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {f.icon && <f.icon size={12} />}
            {f.label}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="max-h-80 overflow-y-auto">
        {filtered.length === 0 && (
          <div className="py-10 text-center text-sm text-slate-400 dark:text-slate-500">
            No notifications here.
          </div>
        )}
        {filtered.map(n => (
          <div
            key={n.id}
            className={`flex items-start gap-3 px-4 py-3 border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors ${
              !n.read ? 'bg-indigo-50/40 dark:bg-indigo-900/10' : ''
            }`}
          >
            <span className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-base ${n.color}`}>
              {n.icon}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{n.title}</p>
                {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{n.message}</p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">{n.time}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes slideDown { from { opacity: 0; transform: translateY(-6px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>
    </div>
  )
}
