import { useState } from 'react'
import { ChevronLeft, ChevronRight, Wifi } from 'lucide-react'
import { creditCards } from '../../data/cards'

function CreditCard({ card, active }) {
  return (
    <div className={`absolute inset-0 rounded-2xl p-5 bg-linear-to-br ${card.gradient} text-white transition-all duration-500 ${
      active ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 pointer-events-none'
    }`}>
      {/* Top row */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs opacity-70 font-medium">{card.bank}</p>
          <p className="text-sm font-bold">{card.holder}</p>
        </div>
        <Wifi size={20} className="opacity-70 rotate-90" />
      </div>

      {/* Card number */}
      <p className="text-base font-mono tracking-widest mb-6 opacity-90">{card.number}</p>

      {/* Bottom row */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] opacity-60 uppercase tracking-wide">Expires</p>
          <p className="text-sm font-semibold">{card.expiry}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] opacity-60 uppercase tracking-wide">Balance</p>
          <p className="text-sm font-bold">
            {new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(card.balance)}
          </p>
        </div>
        <p className="text-base font-bold italic opacity-90">{card.type}</p>
      </div>
    </div>
  )
}

export default function CreditCardWidget() {
  const [index, setIndex] = useState(0)
  const card = creditCards[index]
  const usedPct = (card.balance / card.limit) * 100

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">My Cards</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{creditCards.length} linked cards</p>
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => setIndex(i => (i - 1 + creditCards.length) % creditCards.length)}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => setIndex(i => (i + 1) % creditCards.length)}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Card display */}
      <div className="relative h-36">
        {creditCards.map((c, i) => (
          <CreditCard key={c.id} card={c} active={i === index} />
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-1.5">
        {creditCards.map((_, i) => (
          <button key={i} onClick={() => setIndex(i)}
            className={`rounded-full transition-all ${i === index ? 'w-5 h-2 bg-indigo-600' : 'w-2 h-2 bg-slate-300 dark:bg-slate-600'}`}
          />
        ))}
      </div>

      {/* Credit utilization */}
      <div>
        <div className="flex justify-between text-xs mb-2">
          <span className="text-slate-500 dark:text-slate-400">Credit Used</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">{usedPct.toFixed(0)}%</span>
        </div>
        <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${usedPct > 75 ? 'bg-rose-500' : usedPct > 50 ? 'bg-amber-400' : 'bg-indigo-500'}`}
            style={{ width: `${usedPct}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] mt-1.5 text-slate-400 dark:text-slate-500">
          <span>Used: {new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(card.balance)}</span>
          <span>Limit: {new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(card.limit)}</span>
        </div>
      </div>
    </div>
  )
}
