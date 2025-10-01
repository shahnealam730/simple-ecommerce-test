
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

export const fetchProducts = async () => {
  const res = await axios.get(`${API_BASE}/api/products`)
  return res.data.products
}

export const placeOrder = async (payload) => {
  const res = await axios.post(`${API_BASE}/api/orders`, payload)
  return res.data
}
