import { apiClient } from '../client'
import { API_ENDPOINTS } from '@/constants'
import type { Account, ApiResponse } from '@/types'

export const accountsApi = {
  getAll: async (): Promise<ApiResponse<Account[]>> => {
    const response = await apiClient.get<ApiResponse<Account[]>>(
      API_ENDPOINTS.ACCOUNTS.BASE
    )
    return response.data
  },

  getById: async (id: number): Promise<ApiResponse<Account>> => {
    const response = await apiClient.get<ApiResponse<Account>>(
      API_ENDPOINTS.ACCOUNTS.BY_ID(id)
    )
    return response.data
  },

  create: async (data: Partial<Account>): Promise<ApiResponse<Account>> => {
    const response = await apiClient.post<ApiResponse<Account>>(
      API_ENDPOINTS.ACCOUNTS.BASE,
      data
    )
    return response.data
  },

  update: async (id: number, data: Partial<Account>): Promise<ApiResponse<Account>> => {
    const response = await apiClient.put<ApiResponse<Account>>(
      API_ENDPOINTS.ACCOUNTS.BY_ID(id),
      data
    )
    return response.data
  },

  delete: async (id: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete<ApiResponse<void>>(
      API_ENDPOINTS.ACCOUNTS.BY_ID(id)
    )
    return response.data
  },
}
