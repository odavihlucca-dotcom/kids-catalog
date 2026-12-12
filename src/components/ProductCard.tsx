'use client';

import Image from 'next/image';
import { Product } from '@/lib/products';
import { generateWhatsAppLink, generateProductInquiryMessage } from '@/lib/whatsapp';
import { Button } from '@/components/ui/Button';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const whatsappUrl = generateWhatsAppLink(generateProductInquiryMessage(product.name, product.category));

  return (
    <article className="group relative bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-pink-100 hover:border-pink-300 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-400/10 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-pink-50 to-purple-50">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
          >
            <Button variant="whatsapp" size="md" className="w-full">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.369-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.378-.009-.57-.009-.198 0-.42.01-.643.075-.223.074-.482.173-.74.372-.257.198-.57.472-.862.795-.292.323-.47.695-.518.816-.049.134-.067.382-.033.472.05.133.198.258.472.372.31.128.922.438 1.487.848 1.06.773 1.584 1.797 1.873 2.47.168.398.14.49-.043.606-.386.256-1.268 1.028-1.395 1.113-.207.14-.542.257-.857.257-.233 0-.483-.023-.72-.074l-.747-.168c-.293-.067-1.026-.198-1.24-.328-.149-.088-.288-.193-.42-.327l-.308-.328c-.283-.328-.45-.472-.52-.472h-.672v-.228c0-.143.03-.288.06-.418.045-.188.18-.33.33-.448.123-.112.314-.277.57-.52.34-.318 1.152-1.232 1.455-1.39.34-.168.542-.192.85-.192.25 0 .49.033.733.086.282.06.577.173.862.328.149.07.298.138.446.203.137.063.245.05.337-.026.12-.102.24-.298.34-.466.23-.38.28-.455.38-.62.107-.163.04-.33-.03-.503-.06-.158-.18-.33-.34-.466-.15-.12-.35-.22-.586-.298-.22-.067-.488-.09-.744-.09-.306 0-.6.055-.868.168-.28.11-.51.26-.72.466-.198.19-.368.406-.507.648-.223.38-.33.82-.33.915 0 .11.09.22.198.33.12.128.332.266.636.448.314.19.96.662 1.507 1.127.54.46.827.868.95 1.055.128.2.167.47.15.705-.02.288-.12.53-.34.705-.18.16-.37.288-.61.392l-.247.123c-.09.04-.198.05-.307.05-.173 0-.347-.01-.507-.047l-.74-.198c-.283-.07-.547-.14-.787-.22-.25-.08-.48-.19-.67-.317-.34-.22-.61-.51-.79-.8-.16-.28-.207-.48-.19-.68.02-.18.108-.292.245-.386.148-.102.388-.213.71-.283.31-.06.64-.09.97-.09h.74c.13 0 .257-.01.37-.03.197-.03.37-.08.52-.16.28-.14.48-.298.61-.44.138-.14.233-.307.29-.48.06-.17.047-.36-.018-.53-.06-.15-.16-.3-.34-.4-.26-.14-.57-.23-.94-.23-.13 0-.257.01-.37.03-.12.03-.22.08-.3.15-.16.12-.31.27-.44.435-.12.15-.22.31-.29.48-.106.27-.207.55-.307.82-.1.28-.18.56-.22.82-.03.26.01.5.09.71.11.31.28.58.52.82.25.25.53.44.85.57.22.08.44.11.66.11.26 0 .52-.04.78-.12.28-.09.52-.22.71-.37.35-.28.59-.63.76-1.07.16-.41.17-.82.11-1.18-.07-.4-.18-.77-.33-1.11a6.5 6.5 0 0 0-.9-.9c-.35-.23-.7-.42-1.04-.58-.28-.13-.57-.22-.87-.26zM12 2C6.477 2 2 6.477 2 12c0 2.43.88 4.65 2.34 6.32l-.9 2.62c-.18.52.12 1.04.62 1.2.23.07.47.1.72.1.27 0 .52-.04.76-.12l2.62-.9c1.67 1.46 3.89 2.34 6.32 2.34 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
              </svg>
              Comprar no WhatsApp
            </Button>
          </a>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-pink-600 bg-pink-50 px-2 py-1 rounded-full">
            {product.size}
          </span>
        </div>
        <h3 className="font-semibold text-gray-800 text-lg mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-pink-500 font-medium text-sm">{product.price}</p>
      </div>
    </article>
  );
}