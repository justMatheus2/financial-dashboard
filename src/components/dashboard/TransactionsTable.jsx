import { useState } from 'react'
import { Search, Filter, ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import { transactions, categoryColors } from '../../data/transactions'

function Badge({ category }) {
  const color = categoryColors[category] ?? '#94a3b8'
  return (
    <span
      className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
      style={{ background: `${color}22`, color }}
    >
      {category}
    </span>
  )
}

export default function TransactionsTable() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const categories = ['All', 'Income', 'Food', 'Entertainment', 'Tech', 'Utilities', 'Health', 'Transport', 'Education']

  const filtered = transactions.filter(tx => {
    const matchSearch = tx.description.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || tx.category === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-5 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">Recent Transactions</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{filtered.length} transactions</p>
        </div>
        <div className="flex gap-2 sm:ml-auto">
          {/* Search */}
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 border border-transparent focus:border-indigo-400 focus:outline-none w-36"
            />
          </div>
          {/* Filter */}
          <div className="relative">
            <Filter size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="pl-8 pr-2 py-1.5 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border border-transparent focus:border-indigo-400 focus:outline-none appearance-none cursor-pointer"
            >
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800">
              {['Description', 'Category', 'Date', 'Amount', 'Status'].map(col => (
                <th key={col} className="text-left px-5 py-3 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(tx => {
              const income = tx.amount > 0
              return (
                <tr key={tx.id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{tx.icon}</span>
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                        {tx.description}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5"><Badge category={tx.category} /></td>
                  <td className="px-5 py-3.5 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">{tx.date}</td>
                  <td className="px-5 py-3.5">
                    <div className={`flex items-center gap-1 font-semibold text-sm ${income ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-200'}`}>
                      {income ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                      {new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(Math.abs(tx.amount))}
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      tx.status === 'completed'
                        ? 'text-emerald-700 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/30'
                        : 'text-amber-700 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/30'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <div className="py-12 text-center text-sm text-slate-400 dark:text-slate-500">
          No transactions found.
        </div>
      )}
    </div>
  )
}
