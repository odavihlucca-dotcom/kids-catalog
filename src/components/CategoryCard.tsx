'use client';

import Image from 'next/image';
import { Category } from '@/lib/products';
import Link from 'next/link';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categoria/${category.slug}`}
      className="group relative block bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-pink-100 hover:border-pink-300 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-400/10 hover:-translate-y-1"
    >
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-pink-50 to-purple-50">
        <Image
          src={category.image}
          alt={category.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pink-500/60 via-purple-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white font-bold text-xl mb-1">{category.name}</h3>
          <p className="text-pink-100 text-sm">{category.productCount} produtos</p>
        </div>
      </div>

      <div className="p-4 bg-white/50 backdrop-blur-sm border-t border-pink-100">
        <p className="text-gray-600 text-sm line-clamp-2">{category.description}</p>
      </div>
    </Link>
  );
}