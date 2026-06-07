import { useEffect, useRef } from 'react'
import {
  PlusCircle, TrendingUp, ArrowLeftRight, Bitcoin, Landmark, FileText,
} from 'lucide-react'

const actions = [
  { key: 'add-money', label: 'Add Money', desc: 'Top up your balance', icon: PlusCircle, color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' },
  { key: 'invest', label: 'Invest', desc: 'Grow your portfolio', icon: TrendingUp, color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' },
  { key: 'transfer', label: 'Transfer', desc: 'Send money to contacts', icon: ArrowLeftRight, color: 'bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400' },
  { key: 'crypto', label: 'Crypto', desc: 'Buy & track digital assets', icon: Bitcoin, color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' },
  { key: 'bank-details', label: 'Bank Details', desc: 'IBAN & account info', icon: Landmark, color: 'bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400' },
  { key: 'statement', label: 'Statement', desc: 'Download monthly reports', icon: FileText, color: 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400' },
]

export default function QuickActionsMenu({ open, onClose, anchorRef, onAction }) {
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

  return (
    <div
      ref={panelRef}
      className="absolute left-0 top-full mt-2 w-72 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl z-40 overflow-hidden animate-[slideDown_0.15s_ease-out]"
    >
      <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
        <h3 className="font-semibold text-sm text-slate-900 dark:text-white">Quick Actions</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Manage your money in one tap</p>
      </div>

      <div className="p-2">
        {actions.map(a => (
          <button
            key={a.key}
            onClick={() => {
              onAction?.(a.key)
              onClose()
            }}
            className="w-full flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
          >
            <span className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center ${a.color}`}>
              <a.icon size={17} />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{a.label}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{a.desc}</p>
            </div>
          </button>
        ))}
      </div>

      <style>{`
        @keyframes slideDown { from { opacity: 0; transform: translateY(-6px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>
    </div>
  )
}
