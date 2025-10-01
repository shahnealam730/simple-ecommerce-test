
import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import { fetchProducts } from '../services/api.js'
import { useCart } from '../context/CartContext.jsx'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchProducts()
        setProducts(data)
      } catch (e) {
        setError('Failed to load products. Please try again.')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  if (loading) return <div>Loading...</div>
  if (error) return <div className="flash error">{error}</div>

  return (
    <div className="grid">
      {products.map(p => (
        <ProductCard key={p.id} product={p} onAdd={addToCart} />
      ))}
    </div>
  )
}
