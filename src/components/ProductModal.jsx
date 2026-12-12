import { useEffect, useRef } from 'react'

export default function ProductModal({ product, onClose }) {
  const modalRef = useRef(null)
  const previousActiveElement = useRef(null)

  useEffect(() => {
    previousActiveElement.current = document.activeElement
    modalRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        if (!focusableElements || focusableElements.length === 0) return
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]
        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault()
          lastElement.focus()
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault()
          firstElement.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      previousActiveElement.current?.focus()
    }
  }, [onClose])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price)
  }

  const getDiscountPercent = (original, current) => {
    if (!original) return 0
    return Math.round(((original - current) / original) * 100)
  }

  const discount = getDiscountPercent(product.originalPrice, product.price)
  const hasDiscount = product.originalPrice && discount > 0

  const whatsappMessage = `Olá! Tenho interesse no produto: ${product.name} (${product.category}) - ${formatPrice(product.price)}`
  const whatsappUrl = `https://wa.me/5562991134488?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal" ref={modalRef} tabIndex={-1} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <img 
            src={product.image} 
            alt={product.name}
            onError={(e) => {
              e.target.src = `https://picsum.photos/seed/${product.id}/400/500.jpg`
            }}
          />
          <button 
            className="modal-close" 
            onClick={onClose}
            aria-label="Fechar detalhes do produto"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
        
        <div className="modal-body">
          <p className="modal-category">{product.category}</p>
          <h2 id="modal-title" className="modal-title">{product.name}</h2>
          
          <div className="modal-price">
            <span className="price-current">{formatPrice(product.price)}</span>
            {hasDiscount && (
              <>
                <span className="price-original">{formatPrice(product.originalPrice)}</span>
                <span className="badge badge-sale" style={{ fontSize: '0.75rem' }}>-{discount}%</span>
              </>
            )}
          </div>

          <p className="modal-desc">{product.description}</p>

          {product.sizes && product.sizes.length > 0 && (
            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: 'var(--space-sm)', fontSize: '0.9375rem' }}>
                Tamanhos disponíveis:
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
                {product.sizes.map(size => (
                  <button
                    key={size}
                    type="button"
                    style={{
                      padding: 'var(--space-sm) var(--space-md)',
                      border: '2px solid var(--medium-gray)',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--white)',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => { e.target.style.borderColor = 'var(--candy-pink)'; e.target.style.color = 'var(--candy-pink-dark)' }}
                    onMouseLeave={(e) => { e.target.style.borderColor = 'var(--medium-gray)'; e.target.style.color = 'var(--text-dark)' }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.colors && product.colors.length > 0 && (
            <div style={{ marginBottom: 'var(--space-xl)' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: 'var(--space-sm)', fontSize: '0.9375rem' }}>
                Cores disponíveis:
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
                {product.colors.map(color => (
                  <span
                    key={color}
                    style={{
                      padding: 'var(--space-sm) var(--space-md)',
                      background: 'var(--candy-pink-light)',
                      color: 'var(--candy-pink-dark)',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.875rem',
                      fontWeight: 500
                    }}
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="modal-actions">
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
              style={{ flex: 1 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a22.52 22.52 0 0 1-4.95-.7c-.465-.092-.914-.244-1.314-.443-.777-.384-1.52-1.004-1.778-1.762-.28-.808-.296-1.607-.12-2.167.123-.385.416-.873.914-1.338.527-.494 1.225-1.1 1.815-1.593.68-.57 1.14-1.014 1.344-1.212.204-.202.42-.274.748-.274h.003c.328 0 .62.07.82.274.258.254.84.877 1.117 1.406.278.53.552 1.239.537 1.583-.016.362-.11.77-.317 1.073-.206.304-.73.86-1.217 1.425-.487.565-.848 1.01-1.093 1.263-.245.253-.51.494-.79.702a19.19 19.19 0 0 1-1.95 2.275c-.777 1.028-1.248 2.23-1.248 3.392 0 1.182.52 2.257 1.357 3.002.84.747 2.03 1.26 3.43 1.26.73 0 1.42-.098 2.04-.282.62-.184 1.2-.41 1.7-.685.49-.276.94-.59 1.32-.955.38-.365.71-.77.97-1.21.25-.44.39-.91.41-1.39.02-.48-.11-1.06-.46-1.56-.36-.5-.9-1.02-1.6-1.49a15.4 15.4 0 0 0-2.01-1.25c-.47-.18-1.47-.5-2.7-.788-.615-.145-1.195-.25-1.72-.307zm-.007-22.086c-6.627 0-12 5.373-12 12 0 1.787.427 3.5.118 5.124-.356 1.85-.366 3.7-.106 5.475.325 2.2 1.524 4.2 3.768 5.547 2.348 1.4 5.12 1.55 7.32 1.55 2.4 0 4.8-.2 7.05-.6 1.9-.3 3.8-.9 5.4-2.1 3.1-2.4 4.2-5.9 4.2-9.8 0-6.627-5.373-12-12-12z"/>
              </svg>
              Comprar pelo WhatsApp
            </a>
            <button 
              className="btn btn-secondary btn-lg"
              onClick={onClose}
              style={{ flex: 1 }}
            >
              Continuar Comprando
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
