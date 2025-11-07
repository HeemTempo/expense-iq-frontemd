import { useState } from 'react'
import { Target, Plus, TrendingUp, Trash2 } from 'lucide-react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { goalsApi } from '@/api'
import AddGoalModal from '@/components/modals/AddGoalModal'

export default function GoalsPage() {
  const [showAddModal, setShowAddModal] = useState(false)
  const queryClient = useQueryClient()
  
  // Fetch goals from backend
  const { data: goalsData, isLoading } = useQuery({
    queryKey: ['goals'],
    queryFn: () => goalsApi.getAll(),
  })

  const goals = goalsData?.data || []

  const getPercentage = (current: number, target: number) => (current / target) * 100

  const deleteMutation = useMutation({
    mutationFn: goalsApi.delete,
    onSuccess: () => {
      toast.success('Goal deleted successfully!')
      queryClient.invalidateQueries({ queryKey: ['goals'] })
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to delete goal')
    },
  })

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this goal?')) {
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
          <h1 className="text-3xl font-bold">Financial Goals</h1>
          <p className="text-muted-foreground mt-2">
            Track your savings goals and watch your progress
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-5 w-5" />
          New Goal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {goals.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-card rounded-xl border border-dashed border-border">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No goals yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first goal and start tracking your progress
            </p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Create Your First Goal
            </button>
          </div>
        ) : (
          goals.map((goal: any) => {
          const currentAmount = goal.current || goal.currentAmount || 0
          const targetAmount = goal.target || goal.targetAmount || 1
          const percentage = getPercentage(currentAmount, targetAmount)
          const remaining = targetAmount - currentAmount
          const daysLeft = goal.deadline ? Math.ceil((new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : 0

          return (
            <div
              key={goal.id}
              className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-all relative group"
            >
              {/* Delete button */}
              <button
                onClick={() => handleDelete(goal.id)}
                className="absolute top-4 right-4 p-2 bg-red-100 text-red-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-200 z-10"
                title="Delete goal"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <div className="flex items-start justify-between mb-4 pr-10">
                <div className="flex items-center gap-3">
                  <div className={`${goal.color} p-3 rounded-xl text-white`}>
                    <Target className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{goal.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'}
                    </p>
                  </div>
                </div>
                <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                  percentage >= 100 ? 'bg-green-100 text-green-700' : 
                  percentage >= 75 ? 'bg-blue-100 text-blue-700' : 
                  'bg-orange-100 text-orange-700'
                }`}>
                  {percentage.toFixed(0)}%
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-muted-foreground">Current</p>
                    <p className="text-2xl font-bold">${(goal.current || goal.currentAmount || 0).toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Target</p>
                    <p className="text-lg font-bold">${(goal.target || goal.targetAmount || 0).toLocaleString()}</p>
                  </div>
                </div>

                <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full transition-all rounded-full ${goal.color || 'bg-blue-500'}`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  ></div>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    ${remaining.toLocaleString()} to go
                  </span>
                  <span className="text-muted-foreground">
                    {goal.deadline ? `Due: ${new Date(goal.deadline).toLocaleDateString()}` : 'No deadline'}
                  </span>
                </div>
              </div>

              <button className="w-full mt-4 py-2 bg-secondary hover:bg-secondary/80 rounded-lg font-medium transition-colors">
                Add Contribution
              </button>
            </div>
          )
        })
        )}
      </div>

      {goals.length > 0 && (
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">Goals Overview</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Total Goals</p>
              <p className="text-2xl font-bold text-blue-600">{goals.length}</p>
            </div>
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Total Saved</p>
              <p className="text-2xl font-bold text-green-600">
                ${goals.reduce((sum: number, g: any) => sum + (g.current || g.currentAmount || 0), 0).toLocaleString()}
              </p>
            </div>
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Target Amount</p>
              <p className="text-2xl font-bold text-purple-600">
                ${goals.reduce((sum: number, g: any) => sum + (g.target || g.targetAmount || 0), 0).toLocaleString()}
              </p>
            </div>
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Remaining</p>
              <p className="text-2xl font-bold text-orange-600">
                ${goals.reduce((sum: number, g: any) => sum + ((g.target || g.targetAmount || 0) - (g.current || g.currentAmount || 0)), 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      )}

      <AddGoalModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  )
}
