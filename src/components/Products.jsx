import { useState, useMemo, useCallback } from 'react'
import ProductCard from './ProductCard'

export default function Products({ products, featuredProducts, onProductClick }) {
  const [activeFilter, setActiveFilter] = useState('todos')
  const [sortBy, setSortBy] = useState('destaque')
  const [displayCount, setDisplayCount] = useState(8)
  const [viewMode, setViewMode] = useState('grid')

  const categories = useMemo(() => {
    const cats = [...new Set(products.map(p => p.category))]
    return ['todos', ...cats]
  }, [products])

  const filteredProducts = useMemo(() => {
    let result = activeFilter === 'todos' ? products : products.filter(p => p.category === activeFilter)
    
    switch (sortBy) {
      case 'menor-preco':
        result = [...result].sort((a, b) => a.price - b.price)
        break
      case 'maior-preco':
        result = [...result].sort((a, b) => b.price - a.price)
        break
      case 'novidades':
        result = [...result].sort((a, b) => b.id - a.id)
        break
      case 'promocao':
        result = result.filter(p => p.originalPrice).sort((a, b) => 
          (b.originalPrice - b.price) / b.originalPrice - (a.originalPrice - a.price) / a.originalPrice
        )
        break
      default:
        result = featuredProducts
    }
    return result
  }, [products, activeFilter, sortBy, featuredProducts])

  const displayedProducts = filteredProducts.slice(0, displayCount)
  const hasMore = displayCount < filteredProducts.length

  const handleLoadMore = useCallback(() => {
    setDisplayCount(prev => prev + 8)
  }, [])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price)
  }

  const getDiscountPercent = (original, current) => {
    if (!original) return 0
    return Math.round(((original - current) / original) * 100)
  }

  return (
    <section id="produtos" className="section products" aria-labelledby="products-title">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Catálogo</span>
          <h2 id="products-title" className="section-title">Nossos Produtos</h2>
          <p className="section-subtitle">
            {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="products-toolbar" role="search" aria-label="Filtros e ordenação de produtos">
          <div className="products-filter" role="group" aria-label="Filtrar por categoria">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => { setActiveFilter(cat); setDisplayCount(8); }}
                aria-pressed={activeFilter === cat}
              >
                {cat === 'todos' ? 'Todos' : cat}
              </button>
            ))}
          </div>

          <div className="products-sort">
            <label htmlFor="sort-select" className="visually-hidden">Ordenar por</label>
            <select 
              id="sort-select"
              value={sortBy} 
              onChange={(e) => { setSortBy(e.target.value); setDisplayCount(8); }}
              aria-label="Ordenar produtos"
            >
              <option value="destaque">Destaques</option>
              <option value="novidades">Novidades</option>
              <option value="menor-preco">Menor Preço</option>
              <option value="maior-preco">Maior Preço</option>
              <option value="promocao">Maior Desconto</option>
            </select>
          </div>
        </div>

        <div className="products-grid" role="list">
          {displayedProducts.length === 0 ? (
            <div className="no-products" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--candy-pink)', margin: '0 auto 1rem' }}>
                <circle cx="11" cy="11" r="8"/>
                <path d="M21 21l-4.35-4.35"/>
              </svg>
              <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-medium)' }}>Nenhum produto encontrado</h3>
              <p style={{ color: 'var(--text-light)' }}>Tente alterar os filtros ou a busca</p>
            </div>
          ) : (
            displayedProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                formatPrice={formatPrice}
                getDiscountPercent={getDiscountPercent}
                onClick={() => onProductClick(product)}
              />
            ))
          )}
        </div>

        {hasMore && (
          <div className="load-more">
            <button 
              className="btn btn-secondary btn-lg"
              onClick={handleLoadMore}
              aria-label={`Carregar mais ${8} produtos`}
            >
              Carregar mais produtos
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14M19 12H5"/>
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
