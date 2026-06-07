import { ThemeProvider } from './context/ThemeContext'
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import StatsGrid from './components/dashboard/StatsGrid'
import RevenueChart from './components/charts/RevenueChart'
import CategoryPieChart from './components/charts/CategoryPieChart'
import WeeklyBarChart from './components/charts/WeeklyBarChart'
import InvestmentChart from './components/charts/InvestmentChart'
import TransactionsTable from './components/dashboard/TransactionsTable'
import CreditCardWidget from './components/dashboard/CreditCardWidget'
import QuickTransfer from './components/dashboard/QuickTransfer'

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        <main className="flex-1 p-6 space-y-6 overflow-auto">
          {/* Page title */}
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Welcome back, Matheus! Here&apos;s your financial overview.
            </p>
          </div>

          {/* KPI Cards */}
          <StatsGrid />

          {/* Row 2: Revenue chart + Credit card + Quick Transfer */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <RevenueChart />
            </div>
            <div className="flex flex-col gap-6">
              <CreditCardWidget />
            </div>
          </div>

          {/* Row 3: Category pie + Weekly bar + Investment line */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <CategoryPieChart />
            <WeeklyBarChart />
            <QuickTransfer />
          </div>

          {/* Row 4: Investment chart */}
          <InvestmentChart />

          {/* Row 5: Transactions table */}
          <TransactionsTable />
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  )
}
