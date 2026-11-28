
import type { Product } from '../types';

export interface ExtractedOrder {
  supplierName: string;
  products: Product[];
  totalAmount: number;
  warnings: string[];
}

// Convert common Indian number formats into numbers.
function parseNumber(value: string): number {
  const cleaned = value
    .toLowerCase()
    .replace(/,/g, '')
    .replace(/rupees|rs\.?|₹/g, '')
    .trim();

  const words: Record<string, number> = {
    zero: 0,
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
    eleven: 11,
    twelve: 12,
    thirteen: 13,
    fourteen: 14,
    fifteen: 15,
    sixteen: 16,
    seventeen: 17,
    eighteen: 18,
    nineteen: 19,
    twenty: 20,
    thirty: 30,
    forty: 40,
    fifty: 50,
    sixty: 60,
    seventy: 70,
    eighty: 80,
    ninety: 90,
  };

  if (/^\d+(\.\d+)?$/.test(cleaned)) {
    return Number(cleaned);
  }

  return cleaned.split(/\s+/).reduce((sum, word) => {
    return sum + (words[word] ?? 0);
  }, 0);
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[₹,]/g, '')
    .replace(/\brs\.?\b/g, ' rupees ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractOrderDetails(
  input: string
): ExtractedOrder {
  const text = normalizeText(input);
  const warnings: string[] = [];

  // Find supplier.
  const supplierMatch = text.match(
    /(?:from|supplier|vendor)\s+([a-z][a-z\s&]*?)(?=\s+(?:at|for|with|ordering|order|\d)|$)/i
  );

  const supplierName = supplierMatch
    ? supplierMatch[1].trim()
    : '';

  // Find quantity.
  const quantityMatch = text.match(
    /(?:order\s+)?(\d+(?:\.\d+)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty)\s*(cartons?|carton|peti|peties|boxes|box|bori|bags?|kg|kilograms?|pieces?|pcs|units?)/i
  );

  const quantity = quantityMatch
    ? parseNumber(quantityMatch[1])
    : 0;

  const unit = quantityMatch
    ? quantityMatch[2].toLowerCase()
    : '';

  // Find price.
  const priceMatch = text.match(
    /(?:at|price|rate)\s+(?:rupees\s*)?(\d+(?:\.\d+)?)/i
  );

  const price = priceMatch
    ? parseNumber(priceMatch[1])
    : 0;

  // Extract product name by removing known order details.
  let productName = text;

  if (supplierMatch) {
    productName = productName.replace(supplierMatch[0], '');
  }

  if (quantityMatch) {
    productName = productName.replace(quantityMatch[0], '');
  }

  if (priceMatch) {
    productName = productName.replace(priceMatch[0], '');
  }

  productName = productName
    .replace(/\b(order|from|at|each|per|rupees|please|the)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!quantity) warnings.push('Quantity could not be identified.');
  if (!unit) warnings.push('Unit could not be identified.');
  if (!price) warnings.push('Agreed price could not be identified.');
  if (!supplierName) warnings.push('Supplier name could not be identified.');
  if (!productName) warnings.push('Product name could not be identified.');

  const product: Product = {
    id: crypto.randomUUID(),
    name: productName,
    quantity,
    unit,
    pricePerUnit: price,
  };

  return {
    supplierName,
    products: [product],
    totalAmount: quantity * price,
    warnings,
  };
}

export interface ExtractedDelivery {
  quantity: number;
  unit: string;
  warnings: string[];
}

export interface ExtractedInvoice {
  quantity: number;
  unit: string;
  pricePerUnit: number;
  warnings: string[];
}

export function extractDeliveryDetails(
  input: string
): ExtractedDelivery {
  const text = normalizeText(input);

  const quantityMatch = text.match(
    /(\d+(?:\.\d+)?)\s*(cartons?|peti(?:es)?|boxes?|bori|bags?|kg|kilograms?|pieces?|pcs|units?)/i
  );

  const quantity = quantityMatch
    ? parseNumber(quantityMatch[1])
    : 0;

  const unit = quantityMatch
    ? quantityMatch[2].toLowerCase()
    : '';

  const warnings: string[] = [];

  if (!quantity) warnings.push('Delivered quantity could not be identified.');
  if (!unit) warnings.push('Delivery unit could not be identified.');

  return { quantity, unit, warnings };
}

export function extractInvoiceDetails(
  input: string
): ExtractedInvoice {
  const text = normalizeText(input);

  const quantityMatch = text.match(
    /(\d+(?:\.\d+)?)\s*(cartons?|peti(?:es)?|boxes?|bori|bags?|kg|kilograms?|pieces?|pcs|units?)/i
  );

  const priceMatch = text.match(
    /\b(?:at|price|rate)\s*(?:rupees?\s*)?(\d+(?:\.\d+)?)/i
  );

  const quantity = quantityMatch
    ? parseNumber(quantityMatch[1])
    : 0;

  const unit = quantityMatch
    ? quantityMatch[2].toLowerCase()
    : '';

  const pricePerUnit = priceMatch
    ? parseNumber(priceMatch[1])
    : 0;

  const warnings: string[] = [];

  if (!quantity) warnings.push('Invoice quantity could not be identified.');
  if (!unit) warnings.push('Invoice unit could not be identified.');
  if (!pricePerUnit) warnings.push('Invoice price could not be identified.');

  return { quantity, unit, pricePerUnit, warnings };
}
