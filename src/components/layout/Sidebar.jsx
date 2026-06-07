import {
  LayoutDashboard, CreditCard, ArrowLeftRight, PieChart,
  TrendingUp, Settings, HelpCircle, Wallet, ChevronRight,
} from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: CreditCard, label: 'Cards' },
  { icon: ArrowLeftRight, label: 'Transactions' },
  { icon: PieChart, label: 'Analytics' },
  { icon: TrendingUp, label: 'Investments' },
  { icon: Wallet, label: 'Budget' },
]

const bottomItems = [
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help' },
]

function NavItem({ icon: Icon, label, active }) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
        active
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
          : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
      }`}
    >
      <Icon size={18} className="shrink-0" />
      <span className="flex-1 text-left">{label}</span>
      {active && <ChevronRight size={14} className="opacity-70" />}
    </button>
  )
}

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 h-screen sticky top-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 gap-1">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
          <TrendingUp size={16} className="text-white" />
        </div>
        <span className="font-bold text-slate-900 dark:text-white text-lg tracking-tight">FinanceOS</span>
      </div>

      {/* Main nav */}
      <nav className="flex-1 flex flex-col gap-1">
        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-600 uppercase tracking-widest px-4 mb-2">
          Main Menu
        </p>
        {navItems.map(item => (
          <NavItem key={item.label} {...item} />
        ))}
      </nav>

      {/* Bottom nav */}
      <div className="flex flex-col gap-1 border-t border-slate-200 dark:border-slate-800 pt-4 mt-4">
        {bottomItems.map(item => (
          <NavItem key={item.label} {...item} />
        ))}
        {/* User avatar */}
        <div className="flex items-center gap-3 px-4 py-3 mt-2 rounded-xl bg-slate-50 dark:bg-slate-800">
          <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-semibold">
            MH
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">Matheus H.</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Premium Plan</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
