import { useState } from 'react'

const emptyForm = { name: '', description: '', price: '', quantity: '' }

export default function ProductFormPanel({ initialProduct, onSubmit, onClose, saving }) {
  const isEdit = Boolean(initialProduct)
  const [form, setForm] = useState(
    initialProduct
      ? {
          name: initialProduct.name ?? '',
          description: initialProduct.description ?? '',
          price: initialProduct.price ?? '',
          quantity: initialProduct.quantity ?? ''
        }
      : emptyForm
  )
  const [errors, setErrors] = useState({})

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (form.price === '' || Number(form.price) < 0) next.price = 'Enter a valid price'
    if (form.quantity === '' || Number(form.quantity) < 0 || !Number.isInteger(Number(form.quantity)))
      next.quantity = 'Enter a whole number'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      quantity: Number(form.quantity)
    })
  }

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="panel">
        <div className="panel-head">
          <h2>{isEdit ? 'Edit product' : 'Add product'}</h2>
          <button className="panel-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="e.g. Wireless Mouse"
              autoFocus
            />
            {errors.name && <div className="field-error">{errors.name}</div>}
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              rows={3}
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
              placeholder="Short description"
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="price">Price</label>
              <input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={form.price}
                onChange={(e) => update('price', e.target.value)}
                placeholder="0.00"
              />
              {errors.price && <div className="field-error">{errors.price}</div>}
            </div>
            <div className="field">
              <label htmlFor="quantity">Quantity</label>
              <input
                id="quantity"
                type="number"
                step="1"
                min="0"
                value={form.quantity}
                onChange={(e) => update('quantity', e.target.value)}
                placeholder="0"
              />
              {errors.quantity && <div className="field-error">{errors.quantity}</div>}
            </div>
          </div>

          <div className="panel-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Add product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
