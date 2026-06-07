import { useState } from 'react'
import { Wallet, Zap } from 'lucide-react'
import Modal from './Modal'
import { kpiData } from '../../data/analytics'
import { creditCards } from '../../data/cards'

const formatEUR = value =>
  new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(value)

const quickAmounts = [50, 100, 250, 500]

export default function TopUpModal({ open, onClose }) {
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState(creditCards[0].id)

  const handleClose = () => {
    setAmount('')
    setMethod(creditCards[0].id)
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Top Up Balance">
      <div className="flex flex-col gap-5">
        {/* Current balance */}
        <div className="flex items-center gap-3 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/20">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0">
            <Wallet size={18} className="text-white" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Current Balance</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">{formatEUR(kpiData.totalBalance)}</p>
          </div>
        </div>

        {/* Amount input */}
        <div>
          <label className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2 block">
            Amount to add
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">€</span>
            <input
              type="number"
              placeholder="0,00"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className="w-full pl-9 pr-4 py-3 text-sm rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 border border-transparent focus:border-indigo-400 focus:outline-none font-semibold"
            />
          </div>
          <div className="flex gap-2 mt-2">
            {quickAmounts.map(v => (
              <button
                key={v}
                onClick={() => setAmount(String(v))}
                className={`flex-1 text-xs font-semibold py-1.5 rounded-lg transition-colors ${
                  amount === String(v)
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                €{v}
              </button>
            ))}
          </div>
        </div>

        {/* Payment method */}
        <div>
          <label className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2 block">
            Payment method
          </label>
          <div className="flex flex-col gap-2">
            {creditCards.map(card => (
              <button
                key={card.id}
                onClick={() => setMethod(card.id)}
                className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-colors ${
                  method === card.id
                    ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-900/20'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg bg-linear-to-br ${card.gradient} flex items-center justify-center shrink-0`}>
                  <Zap size={14} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{card.bank}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 truncate">{card.number}</p>
                </div>
                <span className={`w-4 h-4 rounded-full border-2 shrink-0 ${
                  method === card.id ? 'border-indigo-600 bg-indigo-600 ring-2 ring-indigo-100 dark:ring-indigo-900/40' : 'border-slate-300 dark:border-slate-600'
                }`} />
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleClose}
          className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors shadow-lg shadow-indigo-500/30"
        >
          Confirm Top Up{amount ? ` — €${Number(amount).toFixed(2)}` : ''}
        </button>
      </div>
    </Modal>
  )
}
