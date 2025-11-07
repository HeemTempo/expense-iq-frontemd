import { useState } from 'react'
import { useAuthStore } from '@/store'
import { TrendingUp, TrendingDown, Wallet, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { transactionsApi, accountsApi } from '@/api'
import AddTransactionModal from '@/components/modals/AddTransactionModal'

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user)
  const [showAddModal, setShowAddModal] = useState(false)

  // Fetch transactions and accounts
  const { data: transactionsData } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => transactionsApi.getAll(),
  })

  const { data: accountsData } = useQuery({
    queryKey: ['accounts'],
    queryFn: () => accountsApi.getAll(),
  })

  const transactions = transactionsData?.data?.content || []
  const accounts = accountsData?.data || []

  // Calculate stats from real data
  const totalIncome = transactions
    .filter((t: any) => t.type === 'INCOME')
    .reduce((sum: number, t: any) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter((t: any) => t.type === 'EXPENSE')
    .reduce((sum: number, t: any) => sum + t.amount, 0)

  const balance = accounts.reduce((sum: number, a: any) => sum + (a.balance || 0), 0)

  const stats = [
    {
      name: 'Total Income',
      value: `$${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      change: '+12%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
    },
    {
      name: 'Total Expenses',
      value: `$${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      change: '+8%',
      trend: 'up',
      icon: TrendingDown,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-200',
    },
    {
      name: 'Balance',
      value: `$${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      change: '+4%',
      trend: 'up',
      icon: Wallet,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      name: 'Goals Progress',
      value: '0%',
      change: '+0%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
        <p className="text-muted-foreground mt-2">
          Here's what's happening with your finances today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className={`bg-card p-6 rounded-xl border ${stat.borderColor} hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bgColor} shadow-sm`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="flex items-center gap-1">
                {stat.trend === 'up' ? (
                  <ArrowUpRight className="h-4 w-4 text-emerald-600" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-rose-600" />
                )}
                <span className={`text-sm font-semibold ${stat.trend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {stat.change}
                </span>
              </div>
            </div>
            
            <h3 className="text-2xl md:text-3xl font-bold mb-1">{stat.value}</h3>
            <p className="text-sm text-muted-foreground font-medium">{stat.name}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Spending Trend
          </h2>
          <div className="h-64 flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-dashed border-border">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <p className="text-muted-foreground font-medium">Chart coming soon</p>
              <p className="text-sm text-muted-foreground mt-1">Visualize your spending patterns</p>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            Category Breakdown
          </h2>
          <div className="h-64 flex items-center justify-center bg-gradient-to-br from-secondary/5 to-primary/5 rounded-lg border border-dashed border-border">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <p className="text-muted-foreground font-medium">Chart coming soon</p>
              <p className="text-sm text-muted-foreground mt-1">See where your money goes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-shadow">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Wallet className="h-5 w-5 text-primary" />
            Recent Transactions
          </h2>
          <button className="text-sm text-primary hover:underline font-medium">
            View All
          </button>
        </div>
        <div className="text-center py-12 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-dashed border-border">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Wallet className="h-8 w-8 text-primary" />
          </div>
          <p className="text-muted-foreground font-medium mb-2">No transactions yet</p>
          <p className="text-sm text-muted-foreground">Start by adding your first transaction!</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="mt-4 px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Add Transaction
          </button>
        </div>
      </div>

      <AddTransactionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  )
}
