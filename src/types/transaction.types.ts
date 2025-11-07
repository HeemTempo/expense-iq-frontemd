export type TransactionType = 'INCOME' | 'EXPENSE'

export interface Transaction {
  id: number
  userId: number
  categoryId: number
  accountId: number
  type: TransactionType
  amount: number
  description: string
  date: string
  notes?: string
  receiptUrl?: string
  createdAt: string
  updatedAt: string
  category?: Category
  account?: Account
}

export interface Category {
  id: number
  userId: number
  name: string
  type: TransactionType
  icon: string
  color: string
  isDefault: boolean
  createdAt: string
  updatedAt: string
}

export interface Account {
  id: number
  userId: number
  name: string
  type: AccountType
  balance: number
  currency: string
  creditLimit?: number
  isDefault: boolean
  createdAt: string
  updatedAt: string
}

export type AccountType = 'CASH' | 'BANK' | 'CREDIT_CARD' | 'SAVINGS' | 'INVESTMENT'

export interface TransactionRequest {
  categoryId: number
  accountId: number
  type: TransactionType
  amount: number
  description: string
  date: string
  notes?: string
}

export interface TransactionFilters {
  type?: TransactionType
  categoryId?: number
  accountId?: number
  startDate?: string
  endDate?: string
  minAmount?: number
  maxAmount?: number
  search?: string
  page?: number
  size?: number
  sort?: string
}

export interface TransactionSummary {
  income: number
  expense: number
  balance: number
}
