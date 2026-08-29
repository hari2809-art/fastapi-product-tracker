export default function ConfirmDialog({ product, onConfirm, onCancel, deleting }) {
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="panel" style={{ maxWidth: 360 }}>
        <div className="panel-head">
          <h2>Delete product?</h2>
          <button className="panel-close" onClick={onCancel} aria-label="Close">
            ✕
          </button>
        </div>
        <p style={{ fontSize: 14, color: 'var(--ink-soft)', margin: '0 0 4px' }}>
          <strong style={{ color: 'var(--ink)' }}>{product.name}</strong> will be removed from the
          tracker. This can't be undone.
        </p>
        <div className="panel-actions">
          <button className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button
            className="btn btn-primary"
            style={{ background: 'var(--red)' }}
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
