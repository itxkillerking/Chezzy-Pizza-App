// Centralized API service
// All API requests go through here — components never call fetch() directly

const API_BASE = 'https://react-fast-pizza-api.onrender.com/api';

// Get all pizzas from the menu
export async function fetchMenu() {
  const response = await fetch(`${API_BASE}/menu`);

  if (!response.ok) {
    throw new Error('Failed to fetch the menu. Please try again.');
  }

  const { data } = await response.json();
  return data;
}

// Place a new order
export async function createOrder(orderData) {
  const response = await fetch(`${API_BASE}/order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData),
  });

  if (!response.ok) {
    throw new Error('Failed to place order. Please try again.');
  }

  const { data } = await response.json();
  return data;
}
