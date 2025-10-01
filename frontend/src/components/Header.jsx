
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Header() {
  const { totalQty } = useCart()
  return (
    <div className="header">
      <Link to="/" className="brand">Simple E-commerce</Link>
      <Link to="/cart" className="btn">Cart ({totalQty})</Link>
    </div>
  )
}
