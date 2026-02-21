/**
 * Formats a number as Indian Rupee (INR) currency.
 * Used for AI Estimates and Repair Costs[cite: 13].
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0, // Keeps the UI clean as seen in your wireframes
  }).format(amount);
};

/**
 * Formats date strings into a readable format for the surveyor.
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};