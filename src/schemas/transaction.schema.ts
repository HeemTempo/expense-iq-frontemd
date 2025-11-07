import { z } from 'zod'

export const transactionSchema = z.object({
  categoryId: z.number().positive('Category is required'),
  accountId: z.number().positive('Account is required'),
  type: z.enum(['INCOME', 'EXPENSE'], {
    required_error: 'Transaction type is required',
  }),
  amount: z.number().positive('Amount must be greater than 0'),
  description: z.string().min(1, 'Description is required'),
  date: z.string().min(1, 'Date is required'),
  notes: z.string().optional(),
})

export type TransactionFormData = z.infer<typeof transactionSchema>
