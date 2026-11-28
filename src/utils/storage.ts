
export interface SavedDeliveryRecord {
  id: string;
  supplierName: string;
  productName: string;

  orderedQuantity: number;
  deliveredQuantity: number;
  invoicedQuantity: number;

  unit: string;

  agreedPrice: number;
  invoicedPrice: number;

  invoiceTotal: number;
  expectedValue: number;
  discrepancy: number;

  hasDiscrepancy: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'maalcheck_deliveries';

export function getSavedDeliveries(): SavedDeliveryRecord[] {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (!storedData) return [];

    const parsedData = JSON.parse(storedData);

    return Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    console.error('Could not load delivery history:', error);
    return [];
  }
}

export function saveDeliveryRecord(
  record: SavedDeliveryRecord
): void {
  const existingRecords = getSavedDeliveries();

  const updatedRecords = [
    record,
    ...existingRecords.filter((item) => item.id !== record.id),
  ];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedRecords)
  );
}

export function deleteDeliveryRecord(id: string): void {
  const updatedRecords = getSavedDeliveries().filter(
    (record) => record.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedRecords)
  );
}

export function clearDeliveryHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}
