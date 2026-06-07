import { useState } from 'react'
import { Send } from 'lucide-react'
import { quickTransfer } from '../../data/cards'

export default function QuickTransfer() {
  const [selected, setSelected] = useState(quickTransfer[0].id)
  const [amount, setAmount] = useState('')

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 flex flex-col gap-4">
      <div>
        <h3 className="font-semibold text-slate-900 dark:text-white">Quick Transfer</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Send money instantly</p>
      </div>

      {/* Contacts */}
      <div className="flex gap-3 overflow-x-auto pb-1">
        {quickTransfer.map(contact => (
          <button
            key={contact.id}
            onClick={() => setSelected(contact.id)}
            className={`flex flex-col items-center gap-1.5 p-2 rounded-xl min-w-16 transition-all ${
              selected === contact.id
                ? 'bg-indigo-50 dark:bg-indigo-900/20 ring-2 ring-indigo-400'
                : 'hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <div className={`w-10 h-10 rounded-full ${contact.color} flex items-center justify-center text-white text-xs font-bold`}>
              {contact.avatar}
            </div>
            <p className="text-[11px] font-medium text-slate-700 dark:text-slate-300 text-center leading-tight">
              {contact.name.split(' ')[0]}
            </p>
          </button>
        ))}
      </div>

      {/* Amount input */}
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">€</span>
        <input
          type="number"
          placeholder="0,00"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 border border-transparent focus:border-indigo-400 focus:outline-none font-semibold"
        />
      </div>

      <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors shadow-lg shadow-indigo-500/30">
        <Send size={15} />
        Send Transfer
      </button>
    </div>
  )
}
