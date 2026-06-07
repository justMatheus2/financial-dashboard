import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { categoryExpenses } from '../../data/analytics'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 shadow-xl text-xs">
      <div className="flex items-center gap-2 mb-1">
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.payload.color }} />
        <span className="font-semibold text-slate-800 dark:text-slate-200">{d.name}</span>
      </div>
      <p className="text-slate-500 dark:text-slate-400">
        {new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(d.value)}
        {' '}
        <span className="text-slate-400">({d.payload.percent}%)</span>
      </p>
    </div>
  )
}

function CustomLegend({ payload }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 justify-center mt-2">
      {payload.map(entry => (
        <li key={entry.value} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ background: entry.color }} />
          {entry.value}
        </li>
      ))}
    </ul>
  )
}

export default function CategoryPieChart() {
  const total = categoryExpenses.reduce((s, c) => s + c.value, 0)
  const data = categoryExpenses.map(c => ({ ...c, percent: ((c.value / total) * 100).toFixed(1) }))

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
      <div className="mb-4">
        <h3 className="font-semibold text-slate-900 dark:text-white">Spending by Category</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">This month's breakdown</p>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={95}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Center label */}
      <div className="-mt-6 flex flex-col items-center pointer-events-none">
        <p className="text-xs text-slate-400 dark:text-slate-500">Total</p>
        <p className="text-base font-bold text-slate-900 dark:text-white">
          {new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(total)}
        </p>
      </div>
    </div>
  )
}
