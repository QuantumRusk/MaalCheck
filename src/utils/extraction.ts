
import type { Product } from '../types';

export interface ExtractedOrder {
  supplierName: string;
  products: Product[];
  totalAmount: number;
  warnings: string[];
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

// English and commonly spoken Hindi/Hinglish number words.
const NUMBER_WORDS: Record<string, number> = {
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
  fourty: 40,
  fifty: 50,
  sixty: 60,
  seventy: 70,
  eighty: 80,
  ninety: 90,

  // Hindi / Hinglish
  ek: 1,
  aik: 1,
  do: 2,
  teen: 3,
  tin: 3,
  char: 4,
  chaar: 4,
  paanch: 5,
  panch: 5,
  paanchh: 5,
  cheh: 6,
  chhe: 6,
  chhah: 6,
  saat: 7,
  sat: 7,
  aath: 8,
  ath: 8,
  aat: 8,
  nau: 9,
  no: 9,
  das: 10,
  dus: 10,
  gyarah: 11,
  gyaarah: 11,
  barah: 12,
  bara: 12,
  terah: 13,
  tehrah: 13,
  chaudah: 14,
  chaudha: 14,
  pandrah: 15,
  pandra: 15,
  solah: 16,
  satrah: 17,
  atharah: 18,
  athra: 18,
  unnis: 19,
  unnees: 19,
  bees: 20,
  bis: 20,
  tees: 30,
  tis: 30,
  chaalis: 40,
  chalis: 40,
  pachaas: 50,
  pachas: 50,
  saath: 60,
  sattar: 70,
  assi: 80,
  nabbe: 90,
  navve: 90,

  // Common Hindi compound number variations
  ikkis: 21,
  ikkīs: 21,
  bais: 22,
  teis: 23,
  chaubis: 24,
  pachis: 25,
  chhabis: 26,
  sattais: 27,
  athais: 28,
  untis: 29,
  ikattis: 31,
  battis: 32,
  taintis: 33,
  chauntis: 34,
  paintis: 35,
  chhattis: 36,
  saintis: 37,
  adtis: 38,
  untalis: 39,
  iktalis: 41,
  bayalis: 42,
  taintalis: 43,
  chawalis: 44,
  paintalis: 45,
  chiyalis: 46,
  saintalis: 47,
  adtalis: 48,
  unchaas: 49,
  ikyavan: 51,
  bavan: 52,
  tirpan: 53,
  chauvan: 54,
  pachpan: 55,
  chhappan: 56,
  sattavan: 57,
  athavan: 58,
  unsath: 59,
  iksath: 61,
  basath: 62,
  tirsath: 63,
  chaunsath: 64,
  painsath: 65,
  chhiyasath: 66,
  sadsath: 67,
  adsath: 68,
  unhattar: 69,
  ikahattar: 71,
  bahattar: 72,
  tihattar: 73,
  chauhattar: 74,
  pachhattar: 75,
  chhihattar: 76,
  satahattar: 77,
  athahattar: 78,
  unasi: 79,
  ikyasi: 81,
  bayasi: 82,
  tirasi: 83,
  chaurasi: 84,
  pachasi: 85,
  chhiyasi: 86,
  satasi: 87,
  athasi: 88,
  navasi: 89,
  ikyanve: 91,
  baanve: 92,
  tiranve: 93,
  chauranve: 94,
  pachanve: 95,
  chhiyanve: 96,
  sattanve: 97,
  athanve: 98,
  ninyanve: 99,
};

// Normalize common unit variations into canonical names.
const UNIT_ALIASES: Record<string, string> = {
  carton: 'carton',
  cartons: 'carton',
  ctn: 'carton',
  ctns: 'carton',

  peti: 'carton',
  peties: 'carton',
  petti: 'carton',
  pettiyan: 'carton',

  packet: 'packet',
  packets: 'packet',
  pkt: 'packet',
  pkts: 'packet',

  pack: 'pack',
  packs: 'pack',

  box: 'box',
  boxes: 'box',
  bx: 'box',

  piece: 'piece',
  pieces: 'piece',
  pc: 'piece',
  pcs: 'piece',

  unit: 'unit',
  units: 'unit',

  bottle: 'bottle',
  bottles: 'bottle',
  btl: 'bottle',
  btls: 'bottle',

  bag: 'bag',
  bags: 'bag',
  bori: 'bag',
  bora: 'bag',
  boris: 'bag',

  kg: 'kg',
  kilo: 'kg',
  kilos: 'kg',
  kilogram: 'kg',
  kilograms: 'kg',
  kilogramme: 'kg',
  kilogrammes: 'kg',

  gram: 'gram',
  grams: 'gram',
  gm: 'gram',
  gms: 'gram',
  g: 'gram',

  litre: 'litre',
  litres: 'litre',
  liter: 'litre',
  liters: 'litre',
  ltr: 'litre',
  l: 'litre',

  millilitre: 'millilitre',
  millilitres: 'millilitre',
  milliliter: 'millilitre',
  milliliters: 'millilitre',
  ml: 'millilitre',
  mls: 'millilitre',

  dozen: 'dozen',
  dozens: 'dozen',
  dz: 'dozen',

  bundle: 'bundle',
  bundles: 'bundle',
  bunch: 'bundle',
  bunches: 'bundle',

  strip: 'strip',
  strips: 'strip',
  str: 'strip',
  strs: 'strip',
};

const UNIT_PATTERN = Object.keys(UNIT_ALIASES)
  .sort((a, b) => b.length - a.length)
  .map((unit) => unit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  .join('|');

const NUMBER_PATTERN = [
  '\\d+(?:\\.\\d+)?',
  ...Object.keys(NUMBER_WORDS)
    .sort((a, b) => b.length - a.length)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
].join('|');

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[₹,]/g, '')
    .replace(/\brs\.?\s*/g, ' rupees ')
    .replace(/[–—-]/g, ' ')
    .replace(/[^\w\s.]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseNumber(value: string): number {
  const cleaned = value.toLowerCase().trim();

  if (/^\d+(\.\d+)?$/.test(cleaned)) {
    return Number(cleaned);
  }

  const words = cleaned.split(/\s+/);

  if (words.length === 1) {
    return NUMBER_WORDS[words[0]] ?? NaN;
  }

  // Supports combinations such as "twenty five".
  // Also supports combinations such as "bees paanch".
  const values = words.map((word) => NUMBER_WORDS[word]);

  if (values.some((value) => value === undefined)) {
    return NaN;
  }

  const total = values.reduce((sum, value) => sum + value, 0);

  return total > 0 && total <= 99 ? total : NaN;
}

function extractQuantityAndUnit(text: string) {
  const regex = new RegExp(
    `\\b(${NUMBER_PATTERN}(?:\\s+(?:${NUMBER_PATTERN})){0,1})\\s*(${UNIT_PATTERN})\\b`,
    'i'
  );

  const match = text.match(regex);

  if (!match) {
    return {
      match: null,
      quantity: 0,
      unit: '',
    };
  }

  const quantity = parseNumber(match[1]);
  const rawUnit = match[2].toLowerCase();

  return {
    match,
    quantity: Number.isFinite(quantity) ? quantity : 0,
    unit: UNIT_ALIASES[rawUnit] ?? rawUnit,
  };
}

function extractPrice(text: string): number {
  const regex = new RegExp(
    `\\b(?:at|price|rate|rupees)\\s*(${NUMBER_PATTERN}(?:\\s+(?:${NUMBER_PATTERN})){0,1})`,
    'i'
  );

  const match = text.match(regex);

  if (!match) return 0;

  const price = parseNumber(match[1]);

  return Number.isFinite(price) ? price : 0;
}

export function extractOrderDetails(
  input: string
): ExtractedOrder {
  const text = normalizeText(input);
  const warnings: string[] = [];

  const supplierMatch = text.match(
    /(?:from|supplier|vendor)\s+([a-z][a-z\s&]*?)(?=\s+(?:at|for|with|ordering|order|\d|rupees)|$)/i
  );

  const supplierName = supplierMatch
    ? supplierMatch[1].trim()
    : '';

  const quantityResult = extractQuantityAndUnit(text);
  const quantity = quantityResult.quantity;
  const unit = quantityResult.unit;

  const price = extractPrice(text);

  let productName = text;

  if (supplierMatch) {
    productName = productName.replace(supplierMatch[0], '');
  }

  if (quantityResult.match) {
    productName = productName.replace(quantityResult.match[0], '');
  }

  productName = productName
    .replace(/\b(?:at|price|rate|rupees|rs|each|per|please|the|order|ordering|of|for)\b/g, '')
    .replace(/\d+(?:\.\d+)?/g, '')
    .replace(/\s+/g, ' ')
    .replace(/^[\s.,-]+|[\s.,-]+$/g, '')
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

export function extractDeliveryDetails(
  input: string
): ExtractedDelivery {
  const text = normalizeText(input);
  const result = extractQuantityAndUnit(text);
  const warnings: string[] = [];

  if (!result.quantity) {
    warnings.push('Delivered quantity could not be identified.');
  }

  if (!result.unit) {
    warnings.push('Delivery unit could not be identified.');
  }

  return {
    quantity: result.quantity,
    unit: result.unit,
    warnings,
  };
}

export function extractInvoiceDetails(
  input: string
): ExtractedInvoice {
  const text = normalizeText(input);
  const result = extractQuantityAndUnit(text);
  const pricePerUnit = extractPrice(text);
  const warnings: string[] = [];

  if (!result.quantity) {
    warnings.push('Invoice quantity could not be identified.');
  }

  if (!result.unit) {
    warnings.push('Invoice unit could not be identified.');
  }

  if (!pricePerUnit) {
    warnings.push('Invoice price could not be identified.');
  }

  return {
    quantity: result.quantity,
    unit: result.unit,
    pricePerUnit,
    warnings,
  };
}
