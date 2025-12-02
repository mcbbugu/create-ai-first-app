'use client'

import { useState } from 'react'
import { apiGet } from '@/api'

// ============ TYPES ============

interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

// ============ API ============

async function fetchProductsAPI(): Promise<Product[]> {
  return apiGet<Product[]>('/products')
}

async function fetchProductAPI(id: number): Promise<Product> {
  return apiGet<Product>(`/products/${id}`)
}

// ============ LOGIC ============

function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchProductsAPI()
      setProducts(data.slice(0, 6))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  return { products, loading, error, loadProducts }
}

function useProduct(id: number) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadProduct = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchProductAPI(id)
      setProduct(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load product')
    } finally {
      setLoading(false)
    }
  }

  return { product, loading, error, loadProduct }
}

// ============ UI ============

export function ProductList() {
  const { products, loading, error, loadProducts } = useProducts()

  const handleLoad = () => {
    loadProducts()
  }

  if (error) {
    return (
      <div style={{ padding: '1rem', background: '#fee', borderRadius: '4px' }}>
        <p style={{ color: '#c00' }}>错误: {error}</p>
        <button onClick={handleLoad} style={{ marginTop: '0.5rem' }}>
          重试
        </button>
      </div>
    )
  }

  return (
    <div>
      {!loading && products.length === 0 && (
        <button onClick={handleLoad} style={{ marginBottom: '1rem' }}>
          加载商品列表
        </button>
      )}

      {loading && <div style={{ textAlign: 'center' }}>加载中...</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
        {products.map((product) => (
          <div key={product.id} className="card" style={{ padding: '1rem' }}>
            <div style={{ height: '150px', overflow: 'hidden', marginBottom: '0.5rem', background: '#f5f5f5', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '60px', height: '60px', background: '#ddd', borderRadius: '4px' }} />
            </div>
            <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {product.title}
            </h4>
            <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0070f3', marginBottom: '0.5rem' }}>
              ${product.price}
            </p>
            <div style={{ fontSize: '0.875rem', color: '#666', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>⭐ {product.rating.rate}</span>
              <span>({product.rating.count})</span>
            </div>
            <p style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.5rem' }}>
              {product.category}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ProductDetail({ productId }: { productId: number }) {
  const { product, loading, error, loadProduct } = useProduct(productId)

  if (!product && !loading && !error) {
    return (
      <button onClick={loadProduct}>
        查看商品详情
      </button>
    )
  }

  if (loading) {
    return <div>加载中...</div>
  }

  if (error) {
    return (
      <div style={{ color: '#c00' }}>
        错误: {error}
        <button onClick={loadProduct} style={{ marginLeft: '1rem' }}>
          重试
        </button>
      </div>
    )
  }

  if (!product) return null

  return (
    <div className="card">
      <h3>{product.title}</h3>
      <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0070f3', margin: '1rem 0' }}>
        ${product.price}
      </p>
      <div style={{ marginBottom: '1rem' }}>
        <span style={{ fontSize: '0.875rem', background: '#f0f0f0', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
          {product.category}
        </span>
      </div>
      <p style={{ lineHeight: '1.6', marginBottom: '1rem' }}>
        {product.description}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span>⭐ {product.rating.rate}</span>
        <span style={{ color: '#666' }}>({product.rating.count} 评价)</span>
      </div>
    </div>
  )
}

