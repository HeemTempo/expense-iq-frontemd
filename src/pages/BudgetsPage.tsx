import { useState } from 'react'
import { Plus, TrendingDown, AlertCircle, Trash2 } from 'lucide-react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { budgetsApi } from '@/api'
import AddBudgetModal from '@/components/modals/AddBudgetModal'

export default function BudgetsPage() {
  const [showAddModal, setShowAddModal] = useState(false)
  const queryClient = useQueryClient()
  
  // Fetch budgets from backend
  const { data: budgetsData, isLoading } = useQuery({
    queryKey: ['budgets'],
    queryFn: () => budgetsApi.getAll(),
  })

  const budgets = budgetsData?.data || []

  const getPercentage = (spent: number, limit: number) => (spent / limit) * 100

  const deleteMutation = useMutation({
    mutationFn: budgetsApi.delete,
    onSuccess: () => {
      toast.success('Budget deleted successfully!')
      queryClient.invalidateQueries({ queryKey: ['budgets'] })
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to delete budget')
    },
  })

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this budget?')) {
      deleteMutation.mutate(id)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Budgets</h1>
          <p className="text-muted-foreground mt-2">
            Track your spending limits and stay on budget
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-5 w-5" />
          Create Budget
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {budgets.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-card rounded-xl border border-dashed border-border">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingDown className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No budgets yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first budget to track spending limits
            </p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Create Your First Budget
            </button>
          </div>
        ) : (
          budgets.map((budget: any) => {
            const budgetAmount = budget.amount || budget.limit || 1
            const percentage = getPercentage(budget.spent || 0, budgetAmount)
            const isOverBudget = percentage > 100
            const isWarning = percentage > 80 && !isOverBudget

            return (
              <div
                key={budget.id}
                className={`bg-card rounded-xl border p-6 hover:shadow-lg transition-all relative group ${
                  isOverBudget ? 'border-red-300' : isWarning ? 'border-yellow-300' : 'border-border'
                }`}
              >
                {/* Delete button */}
                <button
                  onClick={() => handleDelete(budget.id)}
                  className="absolute top-4 right-4 p-2 bg-red-100 text-red-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-200"
                  title="Delete budget"
                >
                  <Trash2 className="h-4 w-4" />
                </button>

                <div className="flex items-start justify-between mb-4 pr-10">
                  <div className="flex items-center gap-3">
                    <div className={`${budget.color || 'bg-blue-500'} w-3 h-12 rounded-full`}></div>
                    <div>
                      <h3 className="font-bold text-lg">
                        {budget.category?.name || budget.categoryName || 'Uncategorized'}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        ${(budget.spent || 0).toFixed(2)} of ${(budget.amount || budget.limit || 0).toFixed(2)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {budget.month}/{budget.year}
                      </p>
                    </div>
                  </div>
                  {(isOverBudget || isWarning) && (
                    <AlertCircle className={`h-5 w-5 ${isOverBudget ? 'text-red-600' : 'text-yellow-600'}`} />
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className={`font-semibold ${isOverBudget ? 'text-red-600' : isWarning ? 'text-yellow-600' : ''}`}>
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full transition-all rounded-full ${
                        isOverBudget ? 'bg-red-500' : isWarning ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-muted-foreground text-right">
                    ${(budgetAmount - (budget.spent || 0)).toFixed(2)} remaining
                  </p>
                </div>
              </div>
            )
          })
        )}
      </div>

      {budgets.length > 0 && (
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">Budget Summary</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Total Budget</p>
              <p className="text-2xl font-bold text-blue-600">
                ${budgets.reduce((sum: number, b: any) => sum + (b.amount || b.limit || 0), 0).toLocaleString()}
              </p>
            </div>
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
              <p className="text-2xl font-bold text-orange-600">
                ${budgets.reduce((sum: number, b: any) => sum + (b.spent || 0), 0).toLocaleString()}
              </p>
            </div>
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Remaining</p>
              <p className="text-2xl font-bold text-green-600">
                ${budgets.reduce((sum: number, b: any) => sum + ((b.amount || b.limit || 0) - (b.spent || 0)), 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      )}

      <AddBudgetModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  )
}
