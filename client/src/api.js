export async function fetchOrders(status) {
  const params = status && status !== 'ALL' ? `?status=${encodeURIComponent(status)}` : '';
  const res = await fetch(`/api/orders${params}`);
  if (!res.ok) {
    throw new Error('Failed to fetch orders');
  }
  return res.json();
}

export async function fetchOrderById(id) {
  const res = await fetch(`/api/orders/${id}`);
  if (!res.ok) {
    throw new Error('Failed to fetch order');
  }
  return res.json();
}
