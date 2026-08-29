import { useEffect, useState, useCallback } from 'react'
import ProductTable from './components/ProductTable.jsx'
import ProductFormPanel from './components/ProductFormPanel.jsx'
import ConfirmDialog from './components/ConfirmDialog.jsx'
import { fetchProducts, createProduct, updateProduct, deleteProduct } from './api.js'

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  const [formOpen, setFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [saving, setSaving] = useState(false)

  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async (term = '') => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchProducts(term)
      setProducts(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(
        `Couldn't reach the FastAPI server (${err.message}). Make sure it's running at http://localhost:8000.`
      )
      setProducts([])
    } finally {
      setLoading(false)
    }
  }, [])

  // initial load
  useEffect(() => {
    load()
  }, [load])

  // debounce search
  useEffect(() => {
    const t = setTimeout(() => load(search), 350)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search])

  function openAddForm() {
    setEditingProduct(null)
    setFormOpen(true)
  }

  function openEditForm(product) {
    setEditingProduct(product)
    setFormOpen(true)
  }

  async function handleFormSubmit(values) {
    setSaving(true)
    setError('')
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, values)
      } else {
        await createProduct(values)
      }
      setFormOpen(false)
      setEditingProduct(null)
      await load(search)
    } catch (err) {
      setError(`Save failed: ${err.message}`)
    } finally {
      setSaving(false)
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    setError('')
    try {
      await deleteProduct(deleteTarget.id)
      setDeleteTarget(null)
      await load(search)
    } catch (err) {
      setError(`Delete failed: ${err.message}`)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="app-shell">
      <header className="masthead">
        <div>
          <div className="masthead-title">
            <h1>Stockline</h1>
            <span className="masthead-tag">product tracker</span>
          </div>
          <p className="masthead-sub">
            Frontend only · talks to your FastAPI backend at{' '}
            <span className="mono">localhost:8000</span>
          </p>
        </div>
        <button className="btn btn-primary" onClick={openAddForm}>
          + Add product
        </button>
      </header>

      {error && <div className="banner banner-error">{error}</div>}

      <div className="toolbar">
        <div className="search-field">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            placeholder="Search by name or description…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="btn btn-ghost" onClick={() => load(search)}>
          Refresh
        </button>
      </div>

      <ProductTable
        products={products}
        loading={loading}
        onEdit={openEditForm}
        onDelete={(p) => setDeleteTarget(p)}
      />

      {formOpen && (
        <ProductFormPanel
          initialProduct={editingProduct}
          saving={saving}
          onSubmit={handleFormSubmit}
          onClose={() => {
            setFormOpen(false)
            setEditingProduct(null)
          }}
        />
      )}

      {deleteTarget && (
        <ConfirmDialog
          product={deleteTarget}
          deleting={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  )
}
