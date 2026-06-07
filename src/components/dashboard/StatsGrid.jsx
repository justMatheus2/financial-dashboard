import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react'
import StatCard from './StatCard'
import { kpiData } from '../../data/analytics'

const cards = [
  {
    title: 'Total Balance',
    value: kpiData.totalBalance,
    change: kpiData.balanceChange,
    icon: Wallet,
    color: 'bg-indigo-500',
  },
  {
    title: 'Monthly Income',
    value: kpiData.monthlyIncome,
    change: kpiData.incomeChange,
    icon: TrendingUp,
    color: 'bg-emerald-500',
  },
  {
    title: 'Monthly Expenses',
    value: kpiData.monthlyExpenses,
    change: kpiData.expensesChange,
    icon: TrendingDown,
    color: 'bg-rose-500',
  },
  {
    title: 'Savings Rate',
    value: kpiData.savingsRate,
    change: kpiData.savingsChange,
    isCurrency: false,
    icon: PiggyBank,
    color: 'bg-amber-500',
  },
]

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map(card => (
        <StatCard key={card.title} {...card} />
      ))}
    </div>
  )
}
