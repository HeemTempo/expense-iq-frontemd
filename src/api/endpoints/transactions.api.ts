import { apiClient } from '../client'
import { API_ENDPOINTS } from '@/constants'
import type { 
  Transaction, 
  TransactionRequest, 
  TransactionFilters,
  TransactionSummary,
  ApiResponse,
  PaginatedResponse 
} from '@/types'

export const transactionsApi = {
  getAll: async (filters?: TransactionFilters): Promise<ApiResponse<PaginatedResponse<Transaction>>> => {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Transaction>>>(
      API_ENDPOINTS.TRANSACTIONS.BASE,
      { params: filters }
    )
    return response.data
  },

  getById: async (id: number): Promise<ApiResponse<Transaction>> => {
    const response = await apiClient.get<ApiResponse<Transaction>>(
      API_ENDPOINTS.TRANSACTIONS.BY_ID(id)
    )
    return response.data
  },

  create: async (data: TransactionRequest): Promise<ApiResponse<Transaction>> => {
    const response = await apiClient.post<ApiResponse<Transaction>>(
      API_ENDPOINTS.TRANSACTIONS.BASE,
      data
    )
    return response.data
  },

  update: async (id: number, data: TransactionRequest): Promise<ApiResponse<Transaction>> => {
    const response = await apiClient.put<ApiResponse<Transaction>>(
      API_ENDPOINTS.TRANSACTIONS.BY_ID(id),
      data
    )
    return response.data
  },

  delete: async (id: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete<ApiResponse<void>>(
      API_ENDPOINTS.TRANSACTIONS.BY_ID(id)
    )
    return response.data
  },

  getSummary: async (startDate?: string, endDate?: string): Promise<ApiResponse<TransactionSummary>> => {
    const response = await apiClient.get<ApiResponse<TransactionSummary>>(
      API_ENDPOINTS.TRANSACTIONS.SUMMARY,
      { params: { startDate, endDate } }
    )
    return response.data
  },

  getRecent: async (limit = 10): Promise<ApiResponse<Transaction[]>> => {
    const response = await apiClient.get<ApiResponse<Transaction[]>>(
      API_ENDPOINTS.TRANSACTIONS.RECENT,
      { params: { limit } }
    )
    return response.data
  },
}
