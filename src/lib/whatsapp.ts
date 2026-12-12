export const WHATSAPP_NUMBER = '5562991134488';

export const generateWhatsAppLink = (message: string): string => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
};

export const generateProductInquiryMessage = (productName: string, category: string): string => {
  return `Olá! Gostaria de saber mais sobre o produto "${productName}" da categoria ${category}. Poderia me passar informações sobre preço, disponibilidade e tamanhos?`;
};

export const generateGeneralInquiryMessage = (): string => {
  return 'Olá! Gostaria de conhecer mais sobre os produtos da loja. Podem me enviar o catálogo completo?';
};