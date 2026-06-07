import { useRef, useState } from 'react'
import { Bell, Search, Sun, Moon, Menu } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import TopUpModal from '../modals/TopUpModal'
import NotificationsPanel from './NotificationsPanel'
import QuickActionsMenu from './QuickActionsMenu'
import { notifications } from '../../data/notifications'

export default function Header() {
  const { dark, toggle } = useTheme()
  const [topUpOpen, setTopUpOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [actionsOpen, setActionsOpen] = useState(false)
  const bellRef = useRef(null)
  const menuRef = useRef(null)

  const unreadCount = notifications.filter(n => !n.read).length

  const handleAction = key => {
    if (key === 'add-money') setTopUpOpen(true)
  }

  return (
    <header className="sticky top-0 z-30 flex items-center gap-4 px-6 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      {/* Quick actions menu */}
      <div className="relative">
        <button
          ref={menuRef}
          onClick={() => setActionsOpen(o => !o)}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Quick actions"
        >
          <Menu size={20} />
        </button>
        <QuickActionsMenu open={actionsOpen} onClose={() => setActionsOpen(false)} anchorRef={menuRef} onAction={handleAction} />
      </div>

      {/* Search */}
      <div className="flex-1 max-w-md relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search transactions, cards..."
          className="w-full pl-9 pr-4 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 border border-transparent focus:border-indigo-400 dark:focus:border-indigo-500 focus:outline-none transition-colors"
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Theme toggle */}
        <button
          onClick={toggle}
          className="p-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle theme"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            ref={bellRef}
            onClick={() => setNotifOpen(o => !o)}
            className="relative p-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
            )}
          </button>
          <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} anchorRef={bellRef} />
        </div>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-sm font-semibold ml-1">
          MH
        </div>
      </div>

      <TopUpModal open={topUpOpen} onClose={() => setTopUpOpen(false)} />
    </header>
  )
}
