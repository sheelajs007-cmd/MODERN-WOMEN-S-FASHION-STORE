/**
 * Single configuration constant for ÉLORA WhatsApp business ordering.
 * Format: country code + number, digits only (no '+', spaces, or dashes).
 * Example for India (+91 98765 43210): '919876543210'
 */
export const YOUR_WHATSAPP_NUMBER = '919876543210';

export const WHATSAPP_MESSAGES = {
  general:
    'Hello ÉLORA! I would like to place an order or get styling assistance from your collection.',
  sareeEdit:
    'Hi, I would like to order the Stonework & Party Saree - Heritage Silk Saree from your website.',
  westernEdit:
    'Hello ÉLORA! I am interested in the Western Edit: Luxury Flowing Gowns. Could you share available sizes, pricing, and ordering details?',
  chat:
    'Hello ÉLORA! I have a question about your collection and would love quick assistance.',
  sareeAssistance:
    'Hi, I would like personal assistance choosing a saree from your Sarees collection.',
  topsAssistance:
    'Hi, I would like personal assistance choosing a top from your Tops collection.',
} as const;

export function buildWhatsAppUrl(message: string = WHATSAPP_MESSAGES.general): string {
  return `https://wa.me/${YOUR_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildCategoryWhatsAppUrl(
  categoryName: string,
  editLabel: string,
  collectionCode: string
): string {
  const message = `Hi, I would like to order from the ${categoryName} collection (${editLabel} • Ref: ${collectionCode}) from your website.`;
  return buildWhatsAppUrl(message);
}

export function buildSareeModelWhatsAppUrl(params: {
  subcategoryName: string;
  itemName: string;
}): string {
  const message = `Hi, I would like to order the ${params.subcategoryName} - ${params.itemName} from your website.`;
  return buildWhatsAppUrl(message);
}

export function buildTopModelWhatsAppUrl(params: {
  subcategoryName: string;
  itemName: string;
}): string {
  const message = `Hi, I would like to order the ${params.subcategoryName} - ${params.itemName} from your website.`;
  return buildWhatsAppUrl(message);
}
