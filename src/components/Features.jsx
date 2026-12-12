export default function Features() {
  const features = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
          <line x1="12" y1="22.08" x2="12" y2="12"/>
        </svg>
      ),
      title: 'Entrega Rápida',
      desc: 'Enviamos para todo o Brasil com rastreamento. Frete grátis acima de R$ 299.',
      iconClass: 'feature-icon-1'
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      title: 'Qualidade Garantida',
      desc: 'Tecidos selecionados, costura reforçada e acabamento impecável. Durabilidade testada.',
      iconClass: 'feature-icon-2'
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6"/>
          <polyline points="8 6 2 12 8 18"/>
        </svg>
      ),
      title: 'Troca Fácil',
      desc: 'Não serviu? Troca grátis em até 30 dias. Processo simples pelo WhatsApp.',
      iconClass: 'feature-icon-3'
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      title: 'Atendimento Humanizado',
      desc: 'Equipe pronta para ajudar no WhatsApp. Resposta rápida, sem robôs.',
      iconClass: 'feature-icon-4'
    }
  ]

  return (
    <section id="sobre" className="section features" aria-labelledby="features-title">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Por que nos escolher</span>
          <h2 id="features-title" className="section-title">Experiência Kids Fashion</h2>
          <p className="section-subtitle">
            Cuidamos de cada detalhe para que sua compra seja tranquila e especial
          </p>
        </div>
        
        <div className="features-grid" role="list">
          {features.map((feature, index) => (
            <article key={index} className="feature-card" role="listitem">
              <div className={`feature-icon ${feature.iconClass}`} aria-hidden="true">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
