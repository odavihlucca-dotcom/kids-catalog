import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Products from './components/Products'
import Features from './components/Features'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import ProductModal from './components/ProductModal'
import { productsData } from './data/products'
import { categoriesData } from './data/categories'

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [featuredProducts] = useState(productsData.slice(0, 8))

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories categories={categoriesData} />
        <Products 
          products={productsData} 
          featuredProducts={featuredProducts}
          onProductClick={setSelectedProduct}
        />
        <Features />
      </main>
      <Footer />
      <WhatsAppFloat />
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </>
  )
}

export default App
