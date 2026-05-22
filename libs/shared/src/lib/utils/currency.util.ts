/**
 * Formats a number to Indian currency format (₹1,23,456.00)
 * Indian numbering: last 3 digits grouped, then groups of 2
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
