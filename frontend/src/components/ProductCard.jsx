
export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <div className="card-body">
        <div style={{ fontWeight: 600 }}>{product.name}</div>
        <div style={{ color: '#555' }}>{product.description}</div>
        <div className="row">
          <div className="price">₹{product.price}</div>
          <button className="btn" onClick={() => onAdd(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}
