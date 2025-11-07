import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { transactionsApi } from '@/api'
import type { TransactionRequest, TransactionFilters } from '@/types'

const QUERY_KEYS = {
  transactions: 'transactions',
  transaction: (id: number) => ['transaction', id],
  summary: 'transaction-summary',
  recent: 'recent-transactions',
}

export const useTransactions = (filters?: TransactionFilters) => {
  return useQuery({
    queryKey: [QUERY_KEYS.transactions, filters],
    queryFn: () => transactionsApi.getAll(filters),
  })
}

export const useTransaction = (id: number) => {
  return useQuery({
    queryKey: QUERY_KEYS.transaction(id),
    queryFn: () => transactionsApi.getById(id),
    enabled: !!id,
  })
}

export const useTransactionSummary = (startDate?: string, endDate?: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.summary, startDate, endDate],
    queryFn: () => transactionsApi.getSummary(startDate, endDate),
  })
}

export const useRecentTransactions = (limit = 10) => {
  return useQuery({
    queryKey: [QUERY_KEYS.recent, limit],
    queryFn: () => transactionsApi.getRecent(limit),
  })
}

export const useCreateTransaction = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: TransactionRequest) => transactionsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.transactions] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.summary] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.recent] })
      toast.success('Transaction created successfully')
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to create transaction')
    },
  })
}

export const useUpdateTransaction = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: TransactionRequest }) =>
      transactionsApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.transactions] })
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.transaction(variables.id) })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.summary] })
      toast.success('Transaction updated successfully')
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to update transaction')
    },
  })
}

export const useDeleteTransaction = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => transactionsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.transactions] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.summary] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.recent] })
      toast.success('Transaction deleted successfully')
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to delete transaction')
    },
  })
}
