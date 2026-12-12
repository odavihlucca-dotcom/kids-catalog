export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    'Navegação': [
      { label: 'Início', href: '/' },
      { label: 'Categorias', href: '#categorias' },
      { label: 'Produtos', href: '#produtos' },
      { label: 'Sobre Nós', href: '#sobre' }
    ],
    'Ajuda': [
      { label: 'Como Comprar', href: 'https://wa.me/5562991134488?text=Como faço para comprar?' },
      { label: 'Trocas e Devoluções', href: 'https://wa.me/5562991134488?text=Quero saber sobre trocas e devoluções' },
      { label: 'Frete e Entrega', href: 'https://wa.me/5562991134488?text=Quero saber sobre frete e entrega' },
      { label: 'Perguntas Frequentes', href: 'https://wa.me/5562991134488?text=Tenho uma dúvida' }
    ],
    'Contato': [
      { label: 'WhatsApp', href: 'https://wa.me/5562991134488' },
      { label: 'Instagram', href: 'https://instagram.com' },
      { label: 'E-mail', href: 'mailto:contato@kidsfashion.com.br' }
    ]
  }

  const contactInfo = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      text: 'Goiânia - GO',
      label: 'Localização'
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      ),
      text: '(62) 99113-4488',
      label: 'WhatsApp'
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      text: 'contato@kidsfashion.com.br',
      label: 'E-mail'
    }
  ]

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="/" className="logo" aria-label="Kids Fashion - Início">
              <span className="logo-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </span>
              <span>Kids Fashion</span>
            </a>
            <p>
              Roupas infantis com amor, qualidade e estilo. Vestimos os pequenos com carinho desde 2020.
            </p>
            <div className="social-links" role="list" aria-label="Redes sociais">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram" role="listitem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook" role="listitem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="https://wa.me/5562991134488" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="WhatsApp" role="listitem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a22.52 22.52 0 0 1-4.95-.7c-.465-.092-.914-.244-1.314-.443-.777-.384-1.52-1.004-1.778-1.762-.28-.808-.296-1.607-.12-2.167.123-.385.416-.873.914-1.338.527-.494 1.225-1.1 1.815-1.593.68-.57 1.14-1.014 1.344-1.212.204-.202.42-.274.748-.274h.003c.328 0 .62.07.82.274.258.254.84.877 1.117 1.406.278.53.552 1.239.537 1.583-.016.362-.11.77-.317 1.073-.206.304-.73.86-1.217 1.425-.487.565-.848 1.01-1.093 1.263-.245.253-.51.494-.79.702a19.19 19.19 0 0 1-1.95 2.275c-.777 1.028-1.248 2.23-1.248 3.392 0 1.182.52 2.257 1.357 3.002.84.747 2.03 1.26 3.43 1.26.73 0 1.42-.098 2.04-.282.62-.184 1.2-.41 1.7-.685.49-.276.94-.59 1.32-.955.38-.365.71-.77.97-1.21.25-.44.39-.91.41-1.39.02-.48-.11-1.06-.46-1.56-.36-.5-.9-1.02-1.6-1.49a15.4 15.4 0 0 0-2.01-1.25c-.47-.18-1.47-.5-2.7-.788-.615-.145-1.195-.25-1.72-.307zm-.007-22.086c-6.627 0-12 5.373-12 12 0 1.787.427 3.5.118 5.124-.356 1.85-.366 3.7-.106 5.475.325 2.2 1.524 4.2 3.768 5.547 2.348 1.4 5.12 1.55 7.32 1.55 2.4 0 4.8-.2 7.05-.6 1.9-.3 3.8-.9 5.4-2.1 3.1-2.4 4.2-5.9 4.2-9.8 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>

          <nav aria-label="Links de navegação">
            <h3 className="footer-title">Navegação</h3>
            <ul className="footer-links">
              {footerLinks['Navegação'].map(link => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Links de ajuda">
            <h3 className="footer-title">Ajuda</h3>
            <ul className="footer-links">
              {footerLinks['Ajuda'].map(link => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="footer-title">Contato</h3>
            <div className="footer-contact">
              {contactInfo.map((item, index) => (
                <div key={index} className="footer-contact-item">
                  <span aria-hidden="true">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Kids Fashion. Todos os direitos reservados.</p>
          <p>Feito com carinho para vestir os pequenos</p>
        </div>
      </div>
    </footer>
  )
}
