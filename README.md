# Kids Fashion - Catálogo Online

Catálogo moderno de roupas infantis com cores candy, pronto para deploy no Netlify gratuito.

## 🚀 Deploy no Netlify (Gratuito)

### Opção 1: Drag & Drop (Mais simples)
1. Acesse [netlify.com](https://netlify.com) e faça login
2. Arraste a pasta `dist` para a área de deploy
3. Seu site estará online em segundos!

### Opção 2: Git Integration (Recomendado)
1. Faça push deste repositório para GitHub/GitLab/Bitbucket
2. No Netlify: "Add new site" > "Import from existing project"
3. Conecte seu repositório
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy automático a cada push!

### Opção 3: Netlify CLI
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 📁 Estrutura do Projeto

```
kids-catalog/
├── public/
│   ├── images/
│   │   ├── hero/          # Imagens do carrossel hero
│   │   ├── categories/    # Imagens das categorias (6)
│   │   └── products/      # Imagens dos produtos (40 placeholders)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx         # Cabeçalho com navegação + WhatsApp
│   │   ├── Hero.jsx           # Carrossel hero com 3 slides
│   │   ├── Categories.jsx     # Grid de 6 categorias
│   │   ├── Products.jsx       # Lista filtrável de produtos
│   │   ├── ProductCard.jsx    # Card individual do produto
│   │   ├── ProductModal.jsx   # Modal de detalhes + compra WhatsApp
│   │   ├── Features.jsx       # 4 diferenciais da loja
│   │   ├── Footer.jsx         # Rodapé completo
│   │   └── WhatsAppFloat.jsx  # Botão flutuante WhatsApp
│   ├── data/
│   │   ├── categories.js      # 6 categorias (tamanhos 1-4 + masculino)
│   │   └── products.js        # 40 produtos com preços, descrições
│   ├── styles/
│   │   └── main.css           # Design system completo (candy colors)
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
├── netlify.toml               # Configuração Netlify (headers, redirects)
└── README.md
```

## ✨ Funcionalidades

- **🎨 Design Candy Colors**: Paleta rosa, azul, menta, lavanda, pêssego, amarelo
- **📱 100% Responsivo**: Mobile-first, funciona em qualquer dispositivo
- **🛍️ Catálogo Completo**: 40 produtos organizados em 6 categorias
- **🔍 Filtros e Ordenação**: Por categoria, preço, novidades, promoções
- **💬 Compra via WhatsApp**: Botão em cada produto + flutuante + header
- **🖼️ Modal de Detalhes**: Tamanhos, cores, descrição completa
- **⚡ Performance**: Vite + CSS otimizado, lazy loading images
- **♿ Acessível**: ARIA labels, foco visível, navegação por teclado
- **🔒 Seguro**: Headers de segurança no netlify.toml

## 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview
```

## 📸 Substituir Imagens Placeholder

As imagens em `public/images/` são placeholders SVG. Para usar suas fotos reais:

1. **Hero** (3 imagens): `public/images/hero/hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`
2. **Categorias** (6 imagens): `public/images/categories/tamanho-1.jpg`, etc.
3. **Produtos** (40 imagens): `public/images/products/t1-1.jpg`, `t1-2.jpg`, etc.

**Dica**: Use imagens 3:4 (ex: 600x800px) para produtos, quadradas para categorias.

## 📞 WhatsApp Configurado

Número: **55 62 99113-4488**

O botão WhatsApp abre conversa pré-preenchida com o produto selecionado.

## 🎨 Personalização de Cores

Edite as variáveis CSS em `src/styles/main.css`:
```css
:root {
  --candy-pink: #ffb3d9;
  --candy-blue: #a8d0ff;
  --candy-mint: #a8ffd0;
  --candy-lavender: #d0a8ff;
  --candy-peach: #ffd0a8;
  --candy-yellow: #fff0a8;
}
```

## 📄 Licença

MIT - Use livremente para seu negócio!
