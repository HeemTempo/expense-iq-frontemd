import { apiClient } from '../client'
import type { ApiResponse } from '@/types'

export const goalsApi = {
  getAll: async (): Promise<ApiResponse<any[]>> => {
    const response = await apiClient.get('/goals')
    return response.data
  },

  create: async (data: any): Promise<ApiResponse<any>> => {
    const response = await apiClient.post('/goals', data)
    return response.data
  },

  update: async (id: number, data: any): Promise<ApiResponse<any>> => {
    const response = await apiClient.put(`/goals/${id}`, data)
    return response.data
  },

  delete: async (id: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete(`/goals/${id}`)
    return response.data
  },
}
