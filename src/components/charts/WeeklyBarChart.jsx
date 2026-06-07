import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { weeklySpending } from '../../data/analytics'
import { useTheme } from '../../context/ThemeContext'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 shadow-xl text-xs">
      <p className="font-semibold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
      <p className="text-indigo-600 dark:text-indigo-400 font-bold">
        {new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(payload[0].value)}
      </p>
    </div>
  )
}

const maxDay = weeklySpending.reduce((m, d) => d.amount > m.amount ? d : m, weeklySpending[0])

export default function WeeklyBarChart() {
  const { dark } = useTheme()
  const axisColor = dark ? '#475569' : '#94a3b8'
  const gridColor = dark ? '#1e293b' : '#f1f5f9'

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
      <div className="mb-4">
        <h3 className="font-semibold text-slate-900 dark:text-white">Weekly Spending</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Daily expenses this week</p>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={weeklySpending} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barSize={28}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="day" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false}
            tickFormatter={v => `€${v}`} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
          <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
            {weeklySpending.map(entry => (
              <Cell
                key={entry.day}
                fill={entry.day === maxDay.day ? '#6366f1' : (dark ? '#1e293b' : '#e0e7ff')}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
