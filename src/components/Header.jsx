import { useState, useEffect } from 'react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#categorias', label: 'Categorias' },
    { href: '#produtos', label: 'Produtos' },
    { href: '#sobre', label: 'Sobre' },
    { href: '#contato', label: 'Contato' }
  ]

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`} role="banner">
      <div className="container header-content">
        <a href="/" className="logo" aria-label="Kids Fashion - Início">
          <span className="logo-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </span>
          <span>Kids Fashion</span>
        </a>

        <nav className={`nav ${menuOpen ? 'open' : ''}`} role="navigation" aria-label="Navegação principal">
          <ul className="nav-list">
            {navLinks.map(link => (
              <li key={link.href}>
                <a href={link.href} className="nav-link">{link.label}</a>
              </li>
            ))}
          </ul>
          <a href="https://wa.me/5562991134488" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a22.52 22.52 0 0 1-4.95-.7c-.465-.092-.914-.244-1.314-.443-.777-.384-1.52-1.004-1.778-1.762-.28-.808-.296-1.607-.12-2.167.123-.385.416-.873.914-1.338.527-.494 1.225-1.1 1.815-1.593.68-.57 1.14-1.014 1.344-1.212.204-.202.42-.274.748-.274h.003c.328 0 .62.07.82.274.258.254.84.877 1.117 1.406.278.53.552 1.239.537 1.583-.016.362-.11.77-.317 1.073-.206.304-.73.86-1.217 1.425-.487.565-.848 1.01-1.093 1.263-.245.253-.51.494-.79.702a19.19 19.19 0 0 1-1.95 2.275c-.777 1.028-1.248 2.23-1.248 3.392 0 1.182.52 2.257 1.357 3.002.84.747 2.03 1.26 3.43 1.26.73 0 1.42-.098 2.04-.282.62-.184 1.2-.41 1.7-.685.49-.276.94-.59 1.32-.955.38-.365.71-.77.97-1.21.25-.44.39-.91.41-1.39.02-.48-.11-1.06-.46-1.56-.36-.5-.9-1.02-1.6-1.49a15.4 15.4 0 0 0-2.01-1.25c-.47-.18-1.47-.5-2.7-.788-.615-.145-1.195-.25-1.72-.307zm-.007-22.086c-6.627 0-12 5.373-12 12 0 1.787.427 3.5.118 5.124-.356 1.85-.366 3.7-.106 5.475.325 2.2 1.524 4.2 3.768 5.547 2.348 1.4 5.12 1.55 7.32 1.55 2.4 0 4.8-.2 7.05-.6 1.9-.3 3.8-.9 5.4-2.1 3.1-2.4 4.2-5.9 4.2-9.8 0-6.627-5.373-12-12-12z"/>
            </svg>
            WhatsApp
          </a>
        </nav>

        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {menuOpen ? (
              <path d="M6 18L18 6M6 6l12 12"/>
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18"/>
            )}
          </svg>
        </button>
      </div>
    </header>
  )
}
