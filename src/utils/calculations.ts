
export interface DeliveryComparison {
  invoiceTotal: number;
  expectedValue: number;
  difference: number;
  quantityDifference: number;
  quantityDifferenceCost: number;
  priceDifference: number;
  priceDifferenceCost: number;
  hasDiscrepancy: boolean;
}

export function calculateDeliveryComparison(
  deliveredQuantity: number,
  invoiceQuantity: number,
  invoicePrice: number,
  agreedPrice: number
): DeliveryComparison {
  const inputs = [
  { name: 'Delivered quantity', value: deliveredQuantity },
  { name: 'Invoiced quantity', value: invoiceQuantity },
  { name: 'Invoice price', value: invoicePrice },
  { name: 'Agreed price', value: agreedPrice },
];

for (const input of inputs) {
  if (!Number.isFinite(input.value)) {
    throw new Error(`${input.name} must be a valid number.`);
  }

  if (input.value <= 0) {
    throw new Error(`${input.name} must be greater than zero.`);
  }
}
  const invoiceTotal = invoiceQuantity * invoicePrice;

  const expectedValue = deliveredQuantity * agreedPrice;

  const difference = invoiceTotal - expectedValue;

  const quantityDifference = invoiceQuantity - deliveredQuantity;

const quantityDifferenceCost =
  quantityDifference * invoicePrice;

const priceDifference = invoicePrice - agreedPrice;

const priceDifferenceCost =
  deliveredQuantity * priceDifference;

  return {
    invoiceTotal,
    expectedValue,
    difference,
    quantityDifference,
    quantityDifferenceCost ,
    priceDifference,
    priceDifferenceCost,
    hasDiscrepancy: difference !== 0,
  };
}
