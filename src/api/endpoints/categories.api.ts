import { apiClient } from '../client'
import { API_ENDPOINTS } from '@/constants'
import type { Category, ApiResponse } from '@/types'

export const categoriesApi = {
  getAll: async (): Promise<ApiResponse<Category[]>> => {
    const response = await apiClient.get<ApiResponse<Category[]>>(
      API_ENDPOINTS.CATEGORIES.BASE
    )
    return response.data
  },

  getById: async (id: number): Promise<ApiResponse<Category>> => {
    const response = await apiClient.get<ApiResponse<Category>>(
      API_ENDPOINTS.CATEGORIES.BY_ID(id)
    )
    return response.data
  },

  create: async (data: Partial<Category>): Promise<ApiResponse<Category>> => {
    const response = await apiClient.post<ApiResponse<Category>>(
      API_ENDPOINTS.CATEGORIES.BASE,
      data
    )
    return response.data
  },

  update: async (id: number, data: Partial<Category>): Promise<ApiResponse<Category>> => {
    const response = await apiClient.put<ApiResponse<Category>>(
      API_ENDPOINTS.CATEGORIES.BY_ID(id),
      data
    )
    return response.data
  },

  delete: async (id: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete<ApiResponse<void>>(
      API_ENDPOINTS.CATEGORIES.BY_ID(id)
    )
    return response.data
  },
}
