function quantityClass(qty) {
  if (qty <= 0) return 'qty-out'
  if (qty <= 5) return 'qty-low'
  return 'qty-ok'
}

function quantityLabel(qty) {
  if (qty <= 0) return 'Out of stock'
  if (qty <= 5) return `${qty} left`
  return `${qty} in stock`
}

export default function ProductTable({ products, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="ledger">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {[...Array(4)].map((_, i) => (
              <tr key={i} className="skeleton-row">
                {[...Array(6)].map((__, j) => (
                  <td key={j}>
                    <div className="skeleton-bar" style={{ width: j === 2 ? '90%' : '60%' }} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="ledger">
        <div className="empty-state">
          <h3>No products yet</h3>
          <p>Add your first product, or check the FastAPI server is running.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="ledger">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td className="cell-id mono">#{p.id}</td>
              <td className="cell-name">{p.name}</td>
              <td className="cell-desc">{p.description || '—'}</td>
              <td className="cell-price mono">${Number(p.price).toFixed(2)}</td>
              <td>
                <span className={`qty-badge ${quantityClass(p.quantity)}`}>
                  {quantityLabel(p.quantity)}
                </span>
              </td>
              <td>
                <div className="row-actions">
                  <button className="icon-btn" onClick={() => onEdit(p)} aria-label={`Edit ${p.name}`} title="Edit">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
                    </svg>
                  </button>
                  <button
                    className="icon-btn danger"
                    onClick={() => onDelete(p)}
                    aria-label={`Delete ${p.name}`}
                    title="Delete"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 6h18" />
                      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
