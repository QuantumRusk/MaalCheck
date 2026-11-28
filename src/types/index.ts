
export interface Product {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
}

export interface Order {
  id: string;
  supplierName: string;
  products: Product[];
  createdAt: string;
}

export interface Delivery {
  id: string;
  orderId: string;
  products: Product[];
  invoiceNumber?: string;
  invoiceTotal: number;
  receivedAt: string;
}

export interface ProductComparison {
  productName: string;
  orderedQuantity: number;
  deliveredQuantity: number;
  invoicedQuantity: number;
  agreedPrice: number;
  invoicedPrice: number;
  expectedAmount: number;
  invoicedAmount: number;
  discrepancy: number;
  hasMismatch: boolean;
}

export interface DeliveryComparison {
  orderId: string;
  supplierName: string;
  products: ProductComparison[];
  totalExpectedAmount: number;
  totalInvoicedAmount: number;
  potentialOvercharge: number;
  hasMismatch: boolean;
}
