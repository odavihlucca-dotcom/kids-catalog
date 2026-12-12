export default function ProductCard({ product, formatPrice, getDiscountPercent, onClick }) {
  const discount = getDiscountPercent(product.originalPrice, product.price)
  const hasDiscount = product.originalPrice && discount > 0

  const badgeLabels = {
    new: 'Novo',
    sale: 'Promoção',
    hot: 'Mais Vendido'
  }

  const badgeColors = {
    new: 'badge-new',
    sale: 'badge-sale',
    hot: 'badge-hot'
  }

  return (
    <article className="product-card" role="listitem" onClick={onClick} onKeyDown={(e) => e.key === 'Enter' && onClick()} tabIndex={0} aria-label={`Ver detalhes de ${product.name}`}>
      <div className="product-badge">
        {product.badge && (
          <span className={`badge ${badgeColors[product.badge]}`}>
            {badgeLabels[product.badge]}
          </span>
        )}
        {hasDiscount && (
          <span className="badge badge-sale">-{discount}%</span>
        )}
      </div>

      <div className="product-image-wrapper">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://picsum.photos/seed/${product.id}/300/400.jpg`
          }}
        />
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        
        <div className="product-price">
          <span className="price-current">{formatPrice(product.price)}</span>
          {hasDiscount && (
            <span className="price-original">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        <div className="product-actions">
          <button 
            className="btn-add-cart"
            onClick={(e) => {
              e.stopPropagation()
              window.open(`https://wa.me/5562991134488?text=Olá! Tenho interesse no produto: ${encodeURIComponent(product.name)} (${encodeURIComponent(product.category)}) - ${formatPrice(product.price)}`, '_blank')
            }}
            aria-label={`Comprar ${product.name} pelo WhatsApp`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            Comprar no WhatsApp
          </button>
          <button 
            className="btn-quick-view"
            onClick={(e) => { e.stopPropagation(); onClick() }}
            aria-label={`Visualização rápida de ${product.name}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  )
}
