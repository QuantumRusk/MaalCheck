
export interface DeliveryComparison {
  invoiceTotal: number;
  expectedValue: number;
  difference: number;
  missingQuantity: number;
  missingQuantityCost: number;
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
  const invoiceTotal = invoiceQuantity * invoicePrice;

  const expectedValue = deliveredQuantity * agreedPrice;

  const difference = invoiceTotal - expectedValue;

  const missingQuantity = Math.max(
    invoiceQuantity - deliveredQuantity,
    0
  );

  const missingQuantityCost = missingQuantity * invoicePrice;

  const priceDifference = invoicePrice - agreedPrice;

  const priceDifferenceCost =
    deliveredQuantity * priceDifference;

  return {
    invoiceTotal,
    expectedValue,
    difference,
    missingQuantity,
    missingQuantityCost,
    priceDifference,
    priceDifferenceCost,
    hasDiscrepancy: difference !== 0,
  };
}
