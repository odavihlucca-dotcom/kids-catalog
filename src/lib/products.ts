export interface Product {
  id: string;
  name: string;
  category: string;
  size: string;
  images: string[];
  price?: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: 'tamanho-1',
    name: 'Tamanho 1',
    slug: 'tamanho-1',
    description: 'Roupas para bebês tamanho 1',
    image: '/images/products/tamanho-1/1.jpg',
    productCount: 6,
  },
  {
    id: 'tamanho-2',
    name: 'Tamanho 2',
    slug: 'tamanho-2',
    description: 'Roupas para bebês tamanho 2',
    image: '/images/products/tamanho-2/1.jpg',
    productCount: 6,
  },
  {
    id: 'tamanho-3',
    name: 'Tamanho 3',
    slug: 'tamanho-3',
    description: 'Roupas para bebês tamanho 3',
    image: '/images/products/tamanho-3/1.jpg',
    productCount: 6,
  },
  {
    id: 'tamanho-4',
    name: 'Tamanho 4',
    slug: 'tamanho-4',
    description: 'Roupas para bebês tamanho 4',
    image: '/images/products/tamanho-4/1.jpg',
    productCount: 6,
  },
  {
    id: 'tamanho-12',
    name: 'Tamanho 12',
    slug: 'tamanho-12',
    description: 'Roupas infantis tamanho 12',
    image: '/images/products/tamanho-12/1.jpg',
    productCount: 6,
  },
  {
    id: 'masculinas-1',
    name: 'Masculino Tamanho 1',
    slug: 'masculinas-1',
    description: 'Roupas masculinas tamanho 1',
    image: '/images/products/masculinas-1/1.jpg',
    productCount: 6,
  },
  {
    id: 'masculinas-2',
    name: 'Masculino Tamanho 2',
    slug: 'masculinas-2',
    description: 'Roupas masculinas tamanho 2',
    image: '/images/products/masculinas-2/1.jpg',
    productCount: 6,
  },
];

const generateProducts = (categoryId: string, count: number): Product[] => {
  const category = categories.find(c => c.id === categoryId);
  if (!category) return [];

  return Array.from({ length: count }, (_, i) => ({
    id: `${categoryId}-${i + 1}`,
    name: `${category.name} - Peça ${i + 1}`,
    category: categoryId,
    size: category.name.replace('Tamanho ', '').replace('Masculino ', ''),
    images: Array.from({ length: 1 }, (_, j) =>
      `/images/products/${categoryId}/${i + 1}.jpg`
    ),
    price: 'Consulte via WhatsApp',
    description: `Linda peça ${category.name.toLowerCase()}, confortável e estilosa para seu pequeno.`,
  }));
};

export const allProducts: Product[] = categories.flatMap(cat => generateProducts(cat.id, cat.productCount));

export const getProductsByCategory = (categoryId: string): Product[] =>
  allProducts.filter(p => p.category === categoryId);

export const getProductById = (id: string): Product | undefined =>
  allProducts.find(p => p.id === id);

export const getCategoryBySlug = (slug: string): Category | undefined =>
  categories.find(c => c.slug === slug);