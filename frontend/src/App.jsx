
import { Routes, Route } from 'react-router-dom'
import ProductList from './pages/ProductList.jsx'
import Cart from './pages/Cart.jsx'
import Header from './components/Header.jsx'
import { CartProvider } from './context/CartContext.jsx'

export default function App() {
  return (
    <CartProvider>
      <div className="container">
        <Header />
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </div>
    </CartProvider>
  )
}
