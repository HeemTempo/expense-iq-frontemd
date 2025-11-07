import { useState } from 'react'
import { X } from 'lucide-react'
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import { transactionsApi, accountsApi, categoriesApi } from '@/api'

interface AddTransactionModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function AddTransactionModal({ isOpen, onClose }: AddTransactionModalProps) {
  const queryClient = useQueryClient()

  const [formData, setFormData] = useState({
    amount: '',
    type: 'EXPENSE',
    category: '',
    account: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  })

  // Fetch accounts and categories
  const { data: accountsData } = useQuery({
    queryKey: ['accounts'],
    queryFn: () => accountsApi.getAll(),
    enabled: isOpen,
  })

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoriesApi.getAll(),
    enabled: isOpen,
  })

  const accounts = accountsData?.data || []
  const allCategories = categoriesData?.data || []
  
  // Filter categories by transaction type
  const categories = allCategories.filter((cat: any) => 
    cat.type === formData.type
  )

  const createMutation = useMutation({
    mutationFn: transactionsApi.create,
    onSuccess: () => {
      toast.success('Transaction added successfully!')
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      queryClient.invalidateQueries({ queryKey: ['accounts'] })
      onClose()
      resetForm()
    },
    onError: (error: any) => {
      console.error('Transaction error:', error)
      const errorMessage = error?.response?.data?.message || error?.response?.data?.errors || 'Failed to add transaction'
      toast.error(typeof errorMessage === 'object' ? JSON.stringify(errorMessage) : errorMessage)
    },
  })

  const resetForm = () => {
    setFormData({
      amount: '',
      type: 'EXPENSE',
      category: '',
      account: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.amount || !formData.account || !formData.category) {
      toast.error('Please fill in all required fields')
      return
    }

    const transactionData: any = {
      type: formData.type, // 'INCOME' or 'EXPENSE'
      amount: parseFloat(formData.amount),
      categoryId: parseInt(formData.category),
      accountId: parseInt(formData.account),
      date: formData.date,
      isRecurring: false,
    }

    if (formData.description) {
      transactionData.description = formData.description
    }

    console.log('Sending transaction data:', transactionData)
    createMutation.mutate(transactionData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border-2 border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between p-6 border-b-2 border-gray-200 dark:border-gray-700 bg-gradient-to-r from-primary/10 to-purple-500/10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Add Transaction</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-white dark:bg-gray-800">
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-200">Amount *</label>
            <input
              type="number"
              step="0.01"
              required
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-200">Type *</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value, category: '' })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="EXPENSE">Expense</option>
              <option value="INCOME">Income</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-200">Account *</label>
            <select
              required
              value={formData.account}
              onChange={(e) => setFormData({ ...formData, account: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="">Select an account</option>
              {accounts.map((account: any) => (
                <option key={account.id} value={account.id}>
                  {account.name} (${account.balance?.toFixed(2)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-200">
              Category * 
              <span className="text-xs text-muted-foreground ml-2">
                ({categories.length} {formData.type.toLowerCase()} categories available)
              </span>
            </label>
            <select
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="">Select a category</option>
              {categories.map((category: any) => (
                <option key={category.id} value={category.id}>
                  {category.icon} {category.name}
                </option>
              ))}
            </select>
            {categories.length === 0 && (
              <p className="text-sm text-yellow-600 dark:text-yellow-500 mt-1">
                No {formData.type.toLowerCase()} categories available. Please contact admin to add categories.
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-200">Date *</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-200">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              rows={3}
              placeholder="Optional notes..."
            />
          </div>

          <div className="flex gap-3 pt-4 border-t-2 border-gray-200 dark:border-gray-700 mt-6 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-primary to-purple-600 text-white hover:from-primary/90 hover:to-purple-600/90 rounded-lg font-semibold transition-colors disabled:opacity-50 shadow-lg"
            >
              {createMutation.isPending ? 'Adding...' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
