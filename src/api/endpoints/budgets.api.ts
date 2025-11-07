import { apiClient } from '../client'
import type { ApiResponse } from '@/types'

export const budgetsApi = {
  getAll: async (): Promise<ApiResponse<any[]>> => {
    const response = await apiClient.get('/budgets')
    return response.data
  },

  create: async (data: any): Promise<ApiResponse<any>> => {
    const response = await apiClient.post('/budgets', data)
    return response.data
  },

  update: async (id: number, data: any): Promise<ApiResponse<any>> => {
    const response = await apiClient.put(`/budgets/${id}`, data)
    return response.data
  },

  delete: async (id: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete(`/budgets/${id}`)
    return response.data
  },
}
