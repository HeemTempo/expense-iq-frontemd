/**
 * Validate email format
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate password strength
 */
export const isValidPassword = (password: string): boolean => {
  return password.length >= 6
}

/**
 * Validate amount (positive number)
 */
export const isValidAmount = (amount: number): boolean => {
  return amount > 0 && !isNaN(amount)
}

/**
 * Validate date is not in future
 */
export const isNotFutureDate = (date: Date): boolean => {
  return date <= new Date()
}

/**
 * Validate phone number (basic)
 */
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10
}
