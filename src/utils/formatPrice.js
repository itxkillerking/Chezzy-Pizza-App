// Format a number as USD currency
export function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}
