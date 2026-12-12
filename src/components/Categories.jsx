export default function Categories({ categories }) {
  return (
    <section id="categorias" className="section categories" aria-labelledby="categories-title">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Nossas Categorias</span>
          <h2 id="categories-title" className="section-title">Encontre por Tamanho</h2>
          <p className="section-subtitle">
            Organizamos tudo por tamanho e gênero para você encontrar rapidinho o que procura
          </p>
        </div>
        
        <div className="categories-grid" role="list">
          {categories.map((category, index) => (
            <article key={category.id} className="category-card" role="listitem">
              <img 
                src={category.image} 
                alt="" 
                className="category-image"
                loading="lazy"
                onError={(e) => {
                  e.target.src = `https://picsum.photos/seed/${category.id}/400/400.jpg`
                }}
              />
              <div className="category-content">
                <h3 className="category-name">{category.name}</h3>
                <p className="category-count">{category.count}</p>
              </div>
              <a href={`#produtos?categoria=${category.id}`} className="visually-hidden">
                Ver produtos {category.name}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
