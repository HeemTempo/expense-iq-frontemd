import { useState } from 'react'
import { Wallet, Plus, CreditCard, TrendingUp } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { accountsApi } from '@/api'
import AddAccountModal from '@/components/modals/AddAccountModal'

export default function AccountsPage() {
  const [showAddModal, setShowAddModal] = useState(false)
  
  const { data: accountsData, isLoading, error } = useQuery({
    queryKey: ['accounts'],
    queryFn: () => accountsApi.getAll(),
  })

  const accounts = accountsData?.data || []

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <p className="text-destructive font-semibold mb-2">Failed to load accounts</p>
          <p className="text-muted-foreground">Please try again later</p>
        </div>
      </div>
    )
  }

  const getIcon = (type: string) => {
    switch (type?.toUpperCase()) {
      case 'BANK': return Wallet
      case 'SAVINGS': return TrendingUp
      case 'CREDIT_CARD': return CreditCard
      case 'CASH': return Wallet
      case 'INVESTMENT': return TrendingUp
      default: return Wallet
    }
  }

  const getColor = (type: string) => {
    switch (type?.toUpperCase()) {
      case 'BANK': return 'bg-blue-500'
      case 'SAVINGS': return 'bg-green-500'
      case 'CREDIT_CARD': return 'bg-purple-500'
      case 'CASH': return 'bg-yellow-500'
      case 'INVESTMENT': return 'bg-indigo-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Accounts</h1>
          <p className="text-muted-foreground mt-2">
            Manage your financial accounts
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-5 w-5" />
          Add Account
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accounts.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-card rounded-xl border border-dashed border-border">
            <Wallet className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground font-medium mb-2">No accounts yet</p>
            <p className="text-sm text-muted-foreground">Add your first account to get started</p>
          </div>
        ) : (
          accounts.map((account: any) => {
            const Icon = getIcon(account.type)
            const colorClass = getColor(account.type)
            
            return (
              <div
                key={account.id}
                className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`${colorClass} p-3 rounded-xl text-white`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-sm px-3 py-1 bg-secondary rounded-full">
                    {account.type}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-1">{account.name}</h3>
                <p className={`text-2xl font-bold ${account.balance < 0 ? 'text-red-600' : 'text-foreground'}`}>
                  ${Math.abs(account.balance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  {account.balance < 0 && ' DR'}
                </p>
              </div>
            )
          })
        )}
      </div>

      {accounts.length > 0 && (
        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="text-xl font-bold mb-4">Total Balance</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Total Assets</p>
              <p className="text-2xl font-bold text-green-600">
                ${accounts.filter((a: any) => a.balance > 0).reduce((sum: number, a: any) => sum + a.balance, 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Total Liabilities</p>
              <p className="text-2xl font-bold text-red-600">
                ${Math.abs(accounts.filter((a: any) => a.balance < 0).reduce((sum: number, a: any) => sum + a.balance, 0)).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Net Worth</p>
              <p className="text-2xl font-bold text-blue-600">
                ${accounts.reduce((sum: number, a: any) => sum + a.balance, 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>
      )}

      <AddAccountModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  )
}
