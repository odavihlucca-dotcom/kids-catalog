import Link from 'next/link';
import Image from 'next/image';
import { generateWhatsAppLink, generateGeneralInquiryMessage } from '@/lib/whatsapp';
import { Button } from '@/components/ui/Button';

export function Footer() {
  const whatsappUrl = generateWhatsAppLink(generateGeneralInquiryMessage());
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-pink-50 via-white to-purple-50 border-t border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4" aria-label="Ir para a página inicial">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gradient-to-br from-pink-400 to-purple-500">
                <Image
                  src="/images/logo/logo.jpg"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-bold text-2xl bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Kids Fashion
              </span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Roupas infantis com estilo, conforto e qualidade.
              Vestimos seus pequenos com muito carinho.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="whatsapp" className="w-full sm:w-auto">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.466-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.369-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.378-.009-.57-.009-.198 0-.42.01-.643.075-.223.074-.482.173-.74.372-.257.198-.57.472-.862.795-.292.323-.47.695-.518.816-.049.134-.067.382-.033.472.05.133.198.258.472.372.31.128.922.438 1.487.848 1.06.773 1.584 1.797 1.873 2.47.168.398.14.49-.043.606-.386.256-1.268 1.028-1.395 1.113-.207.14-.542.257-.857.257-.233 0-.483-.023-.72-.074l-.747-.168c-.293-.067-1.026-.198-1.24-.328-.149-.088-.288-.193-.42-.327l-.308-.328c-.283-.328-.45-.472-.52-.472h-.672v-.228c0-.143.03-.288.06-.418.045-.188.18-.33.33-.448.123-.112.314-.277.57-.52.34-.318 1.152-1.232 1.455-1.39.34-.168.542-.192.85-.192.25 0 .49.033.733.086.282.06.577.173.862.328.149.07.298.138.446.203.137.063.245.05.337-.026.12-.102.24-.298.34-.466.23-.38.28-.455.38-.62.107-.163.04-.33-.03-.503-.06-.158-.18-.33-.34-.466-.15-.12-.35-.22-.586-.298-.22-.067-.488-.09-.744-.09-.306 0-.6.055-.868.168-.28.11-.51.26-.72.466-.198.19-.368.406-.507.648-.223.38-.33.82-.33.915 0 .11.09.22.198.33.12.128.332.266.636.448.314.19.96.662 1.507 1.127.54.46.827.868.95 1.055.128.2.167.47.15.705-.02.288-.12.53-.34.705-.18.16-.37.288-.61.392l-.247.123c-.09.04-.198.05-.307.05-.173 0-.347-.01-.507-.047l-.74-.198c-.283-.07-.547-.14-.787-.22-.25-.08-.48-.19-.67-.317-.34-.22-.61-.51-.79-.8-.16-.28-.207-.48-.19-.68.02-.18.108-.292.245-.386.148-.102.388-.213.71-.283.31-.06.64-.09.97-.09h.74c.13 0 .257-.01.37-.03.197-.03.37-.08.52-.16.28-.14.48-.298.61-.44.138-.14.233-.307.29-.48.06-.17.047-.36-.018-.53-.06-.15-.16-.3-.34-.4-.26-.14-.57-.23-.94-.23-.13 0-.257.01-.37.03-.12.03-.22.08-.3.15-.16.12-.31.27-.44.435-.12.15-.22.31-.29.48-.106.27-.207.55-.307.82-.1.28-.18.56-.22.82-.03.26.01.5.09.71.11.31.28.58.52.82.25.25.53.44.85.57.22.08.44.11.66.11.26 0 .52-.04.78-.12.28-.09.52-.22.71-.37.35-.28.59-.63.76-1.07.16-.41.17-.82.11-1.18-.07-.4-.18-.77-.33-1.11a6.5 6.5 0 0 0-.9-.9c-.35-.23-.7-.42-1.04-.58-.28-.13-.57-.22-.87-.26zM12 2C6.477 2 2 6.477 2 12c0 2.43.88 4.65 2.34 6.32l-.9 2.62c-.18.52.12 1.04.62 1.2.23.07.47.1.72.1.27 0 .52-.04.76-.12l2.62-.9c1.67 1.46 3.89 2.34 6.32 2.34 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
                Fale Conosco
              </Button>
            </a>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Categorias</h4>
            <ul className="space-y-2">
              <li><Link href="/categoria/tamanho-1" className="text-gray-600 hover:text-pink-600 text-sm transition-colors">Tamanho 1</Link></li>
              <li><Link href="/categoria/tamanho-2" className="text-gray-600 hover:text-pink-600 text-sm transition-colors">Tamanho 2</Link></li>
              <li><Link href="/categoria/tamanho-3" className="text-gray-600 hover:text-pink-600 text-sm transition-colors">Tamanho 3</Link></li>
              <li><Link href="/categoria/tamanho-4" className="text-gray-600 hover:text-pink-600 text-sm transition-colors">Tamanho 4</Link></li>
              <li><Link href="/categoria/tamanho-12" className="text-gray-600 hover:text-pink-600 text-sm transition-colors">Tamanho 12</Link></li>
              <li><Link href="/categoria/masculinas-1" className="text-gray-600 hover:text-pink-600 text-sm transition-colors">Masculino Tamanho 1</Link></li>
              <li><Link href="/categoria/masculinas-2" className="text-gray-600 hover:text-pink-600 text-sm transition-colors">Masculino Tamanho 2</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li><Link href="/sobre" className="text-gray-600 hover:text-pink-600 text-sm transition-colors">Sobre Nós</Link></li>
              <li><Link href="/contato" className="text-gray-600 hover:text-pink-600 text-sm transition-colors">Contato</Link></li>
              <li><Link href="/categorias" className="text-gray-600 hover:text-pink-600 text-sm transition-colors">Todas as Categorias</Link></li>
              <li><Link href="#faq" className="text-gray-600 hover:text-pink-600 text-sm transition-colors">Perguntas Frequentes</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Contato</h4>
            <address className="not-italic text-gray-600 text-sm space-y-2">
              <p>WhatsApp: <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:underline font-medium">(62) 99113-4488</a></p>
              <p>Atendimento: Seg-Sex 9h-18h</p>
              <p>Entrega para todo o Brasil</p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-pink-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Kids Fashion. Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-sm">
              Feito com carinho para vestir seus pequenos
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}