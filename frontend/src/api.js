// Talks to your FastAPI backend.
// Expected endpoints (build these in FastAPI as you learn):
//
//   GET    /products              -> list all products
//   GET    /products?search=term  -> list products filtered by name/description
//   POST   /products              -> create a product, body: {name, description, price, quantity}
//   PUT    /products/{id}         -> update a product, body: {name, description, price, quantity}
//   DELETE /products/{id}         -> delete a product
//
// Product shape returned by the API:
//   { id: number|string, name: string, description: string, price: number, quantity: number }

const BASE_URL = 'http://localhost:8000'

async function handle(res) {
  if (!res.ok) {
    let detail = res.statusText
    try {
      const body = await res.json()
      detail = body.detail || detail
    } catch {
      // response had no JSON body
    }
    throw new Error(detail || `Request failed with status ${res.status}`)
  }
  if (res.status === 204) return null
  return res.json()
}

export async function fetchProducts(search = '') {
  const url = search
    ? `${BASE_URL}/products?search=${encodeURIComponent(search)}`
    : `${BASE_URL}/products`
  const res = await fetch(url)
  return handle(res)
}

export async function createProduct(product) {
  const res = await fetch(`${BASE_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  })
  return handle(res)
}

export async function updateProduct(id, product) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  })
  return handle(res)
}

export async function deleteProduct(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'DELETE'
  })
  return handle(res)
}
