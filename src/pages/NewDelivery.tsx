
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Package,
  CheckCircle2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import VoiceInput from '../components/VoiceInput';
import { extractOrderDetails, type ExtractedOrder } from '../utils/extraction';
import {
  extractDeliveryDetails,
  extractInvoiceDetails,
} from '../utils/extraction';

import {
  calculateDeliveryComparison,
  type DeliveryComparison,
} from '../utils/calculations';
import { saveDeliveryRecord } from '../utils/storage';

const warningTranslationKeys: Record<string, string> = {
  'Quantity could not be identified.': 'newDelivery.warnings.quantityMissing',
  'Unit could not be identified.': 'newDelivery.warnings.unitMissing',
  'Agreed price could not be identified.':
    'newDelivery.warnings.agreedPriceMissing',
  'Supplier name could not be identified.':
    'newDelivery.warnings.supplierMissing',
  'Product name could not be identified.':
    'newDelivery.warnings.productMissing',
  'Delivered quantity could not be identified.':
    'newDelivery.warnings.deliveredQuantityMissing',
  'Delivery unit could not be identified.':
    'newDelivery.warnings.deliveryUnitMissing',
  'Invoice quantity could not be identified.':
    'newDelivery.warnings.invoiceQuantityMissing',
  'Invoice unit could not be identified.':
    'newDelivery.warnings.invoiceUnitMissing',
  'Invoice price could not be identified.':
    'newDelivery.warnings.invoicePriceMissing',
  'Delivered unit does not match the original order unit.':
    'newDelivery.warnings.deliveredUnitMismatch',
  'Invoice unit does not match the original order unit.':
    'newDelivery.warnings.invoiceUnitMismatch',
  'Delivered quantity exceeds the original order.':
    'newDelivery.warnings.deliveredQuantityTooLarge',
  'Invalid delivery or invoice values.':
    'newDelivery.warnings.invalidValues',
  'Delivered quantity must be a valid number.':
    'newDelivery.warnings.deliveredQuantityNotNumber',
  'Invoiced quantity must be a valid number.':
    'newDelivery.warnings.invoicedQuantityNotNumber',
  'Invoice price must be a valid number.':
    'newDelivery.warnings.invoicePriceNotNumber',
  'Agreed price must be a valid number.':
    'newDelivery.warnings.agreedPriceNotNumber',
  'Delivered quantity must be greater than zero.':
    'newDelivery.warnings.deliveredQuantityPositive',
  'Invoiced quantity must be greater than zero.':
    'newDelivery.warnings.invoicedQuantityPositive',
  'Invoice price must be greater than zero.':
    'newDelivery.warnings.invoicePricePositive',
  'Agreed price must be greater than zero.':
    'newDelivery.warnings.agreedPricePositive',
};

function NewDelivery() {
  const { t } = useTranslation();
  const [orderText, setOrderText] = useState('');
  const [extractedOrder, setExtractedOrder] = useState<ExtractedOrder | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [deliveryText, setDeliveryText] = useState('');
  const [invoiceText, setInvoiceText] = useState('');
  const [deliveryReviewed, setDeliveryReviewed] = useState(false);
  const [comparison, setComparison] = useState<DeliveryComparison | null>(null);
  const [comparisonWarnings, setComparisonWarnings] = useState<string[]>([]);
  const [disputeMessage, setDisputeMessage] = useState('');
  const [recordSaved, setRecordSaved] = useState(false);
  const sampleOrder =
    'Order 10 carton Fortune sunflower oil from Gupta Distributors at 1450 rupees each.';

  return (
    <section className="mx-auto max-w-3xl space-y-8">

      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-700"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('common.backToDashboard')}
        </Link>

        <div className="mt-6">
          <p className="text-sm font-semibold text-emerald-700">
            {t('newDelivery.stepOne')}
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            {t('newDelivery.title')}
          </h1>

          <p className="mt-2 text-base leading-7 text-slate-600">
            {t('newDelivery.description')}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-lg bg-emerald-50 p-3">
            <Package className="h-6 w-6 text-emerald-700" />
          </div>

          <div>
            <h2 className="font-bold text-slate-900">
              {t('newDelivery.orderDetails')}
            </h2>
            <p className="text-sm text-slate-500">
              {t('newDelivery.orderInstructions')}
            </p>
          </div>
        </div>

        <VoiceInput
          label={t('newDelivery.orderQuestion')}
          value={orderText}
          onChange={setOrderText}
          placeholder={t('newDelivery.orderPlaceholder')}
          sampleText={sampleOrder}
        />

        <div className="mt-6 rounded-lg bg-blue-50 p-4 text-sm leading-6 text-blue-900">
          <p className="font-semibold">{t('newDelivery.mentionHeading')}</p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>{t('newDelivery.productName')}</li>
            <li>{t('newDelivery.supplierName')}</li>
            <li>{t('newDelivery.quantityAndUnit')}</li>
            <li>{t('newDelivery.agreedPricePerUnit')}</li>
          </ul>
        </div>

        <div className="mt-6">
          <button
            type="button"
            disabled={!orderText.trim()}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-40"
            onClick={() => {
  const result = extractOrderDetails(orderText);
  setExtractedOrder(result);
  setConfirmed(false);
}}
          >
            {t('newDelivery.reviewOrder')}
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
        {extractedOrder && (
  <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
    <h2 className="text-xl font-bold text-slate-900">
      {t('newDelivery.reviewExtracted')}
    </h2>

    <div className="mt-4 space-y-3 text-sm text-slate-700">
      <p>
        {t('common.supplier')}:{' '}
        <strong>
          {extractedOrder.supplierName || t('common.notIdentified')}
        </strong>
      </p>

      {extractedOrder.products.map((product) => (
        <div key={product.id} className="space-y-2">
          <p>
            {t('common.product')}:{' '}
            <strong>{product.name || t('common.notIdentified')}</strong>
          </p>
          <p>
            {t('common.quantity')}:{' '}
            <strong>
              {product.quantity} {product.unit}
            </strong>
          </p>
          <p>
            {t('common.agreedPrice')}:{' '}
            <strong>
              ₹{product.pricePerUnit.toLocaleString('en-IN')}
            </strong>
          </p>
        </div>
      ))}

      <p>
        {t('newDelivery.totalOrderValue')}:{' '}
        <strong>
          ₹{extractedOrder.totalAmount.toLocaleString('en-IN')}
        </strong>
      </p>
    </div>

    {extractedOrder.warnings.length > 0 && (
      <div className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
        <strong>{t('common.pleaseCheck')}:</strong>
        <ul className="mt-2 list-disc pl-5">
          {extractedOrder.warnings.map((warning) => (
            <li key={warning}>{warning}</li>
          ))}
        </ul>
      </div>
    )}

    <button
      type="button"
      disabled={extractedOrder.warnings.length > 0}
      onClick={() => {setRecordSaved(false);setConfirmed(true)}}
              className="mt-5 w-full rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white disabled:opacity-40"
    >
      {t('newDelivery.confirmOrder')}
    </button>

    {confirmed && (
      <p className="mt-3 font-medium text-emerald-700">
        {t('newDelivery.orderConfirmed')}
      </p>
    )}

{confirmed && (
  <div className="mt-8 space-y-6 border-t border-slate-200 pt-6">

    <div>
      <p className="text-sm font-semibold text-emerald-700">
        {t('newDelivery.stepTwo')}
      </p>
      <h2 className="mt-2 text-2xl font-bold text-slate-900">
        {t('newDelivery.recordDeliveryInvoice')}
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        {t('newDelivery.deliveryInvoiceInstructions')}
      </p>
    </div>

    <div className="rounded-xl bg-emerald-50 p-4">
      <p className="font-semibold text-emerald-900">
        {t('newDelivery.confirmedOrder')}
      </p>
      <p className="mt-2 text-sm text-emerald-800">
        {extractedOrder.supplierName} · {extractedOrder.products[0].name}
      </p>
      <p className="mt-1 text-sm text-emerald-800">
        {t('newDelivery.orderedSummary', {
          quantity: extractedOrder.products[0].quantity,
          unit: extractedOrder.products[0].unit,
          price: extractedOrder.products[0].pricePerUnit.toLocaleString('en-IN'),
        })}
      </p>
    </div>

    <VoiceInput
      label={t('newDelivery.deliveryQuestion')}
      value={deliveryText}
      onChange={(value) => {
        setDeliveryText(value);
        setDeliveryReviewed(false);
      }}
      placeholder={t('newDelivery.deliveryPlaceholder')}
      sampleText="Only 8 cartons of Fortune Sunflower Oil arrived."
    />

    <VoiceInput
      label={t('newDelivery.invoiceQuestion')}
      value={invoiceText}
      onChange={(value) => {
        setInvoiceText(value);
        setDeliveryReviewed(false);
      }}
      placeholder={t('newDelivery.invoicePlaceholder')}
      sampleText="Invoice says 10 cartons of Fortune Sunflower Oil at 1480 rupees each."
    />

    <button
      type="button"
      disabled={!deliveryText.trim() || !invoiceText.trim()}
      onClick={() => {
  const delivery = extractDeliveryDetails(deliveryText);
  const invoice = extractInvoiceDetails(invoiceText);

  const warnings = [
    ...delivery.warnings,
    ...invoice.warnings,
  ];

  const order = extractedOrder!.products[0];

  if (delivery.unit && delivery.unit !== order.unit) {
  warnings.push('Delivered unit does not match the original order unit.');
}

if (invoice.unit && invoice.unit !== order.unit) {
  warnings.push('Invoice unit does not match the original order unit.');
}

  if (
    delivery.quantity > order.quantity
  ) {
    warnings.push('Delivered quantity exceeds the original order.');
  }

  setComparisonWarnings(warnings);

  if (warnings.length > 0) {
    setComparison(null);
    setDeliveryReviewed(false);
    return;
  }

  let result: DeliveryComparison;

try {
  result = calculateDeliveryComparison(
    delivery.quantity,
    invoice.quantity,
    invoice.pricePerUnit,
    order.pricePerUnit
  );
} catch (error) {
  setComparisonWarnings([
    error instanceof Error
      ? error.message
      : 'Invalid delivery or invoice values.',
  ]);

  setComparison(null);
  setDeliveryReviewed(false);
  return;
}

setComparison(result);

  setComparison(result);

const orderProduct = extractedOrder!.products[0];

const message = t('newDelivery.supplierMessage', {
  supplierName: extractedOrder!.supplierName,
  productName: orderProduct.name,
  orderedQuantity: orderProduct.quantity,
  orderedUnit: orderProduct.unit,
  deliveredQuantity: delivery.quantity,
  deliveredUnit: delivery.unit,
  invoiceQuantity: invoice.quantity,
  invoiceUnit: invoice.unit,
  agreedPrice: orderProduct.pricePerUnit.toLocaleString('en-IN'),
  invoicePrice: invoice.pricePerUnit.toLocaleString('en-IN'),
  difference: Math.abs(result.difference).toLocaleString('en-IN'),
});

setDisputeMessage(result.hasDiscrepancy ? message : '');
setDeliveryReviewed(true);
}}
      className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {t('newDelivery.reviewDeliveryInvoice')}
      <ArrowRight className="h-5 w-5" />
    </button>

    
{comparisonWarnings.length > 0 && (
  <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
    <h3 className="font-bold text-amber-900">
      {t('newDelivery.warningsTitle')}
    </h3>
    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-800">
      {comparisonWarnings.map((warning) => (
        <li key={warning}>
          {t(warningTranslationKeys[warning] ?? warning)}
        </li>
      ))}
    </ul>
  </div>
)}

{deliveryReviewed && comparison && (
  <div className="mt-6 space-y-5 rounded-xl border border-slate-200 bg-white p-5">

    <h2 className="text-xl font-bold text-slate-900">
      {t('newDelivery.comparisonTitle')}
    </h2>

    <div className="grid gap-3 sm:grid-cols-3">
      <div className="rounded-lg bg-blue-50 p-4">
        <p className="text-sm text-blue-800">{t('common.ordered')}</p>
        <p className="mt-1 text-xl font-bold text-blue-950">
          {extractedOrder!.products[0].quantity}
        </p>
        <p className="text-xs text-blue-800">{extractedOrder!.products[0].unit}</p>
      </div>

      <div className="rounded-lg bg-emerald-50 p-4">
        <p className="text-sm text-emerald-800">{t('common.delivered')}</p>
        <p className="mt-1 text-xl font-bold text-emerald-950">
          {extractDeliveryDetails(deliveryText).quantity}
        </p>
        <p className="text-xs text-emerald-800">{extractDeliveryDetails(deliveryText).unit}</p>
      </div>

      <div className="rounded-lg bg-amber-50 p-4">
        <p className="text-sm text-amber-800">{t('common.invoiced')}</p>
        <p className="mt-1 text-xl font-bold text-amber-950">
          {extractInvoiceDetails(invoiceText).quantity}
        </p>
        <p className="text-xs text-amber-800">{extractInvoiceDetails(invoiceText).unit}</p>
      </div>
    </div>

    <div className="space-y-3 rounded-lg bg-slate-50 p-4 text-sm">
      <div className="flex justify-between gap-3">
        <span className="text-slate-600">{t('common.invoiceTotal')}</span>
        <strong>₹{comparison.invoiceTotal.toLocaleString('en-IN')}</strong>
      </div>

      <div className="flex justify-between gap-3">
        <span className="text-slate-600">{t('common.expectedValue')}</span>
        <strong>₹{comparison.expectedValue.toLocaleString('en-IN')}</strong>
      </div>

      <div className="flex justify-between gap-3 border-t border-slate-200 pt-3">
        <span className="font-semibold text-slate-900">
          {t('common.difference')}
        </span>
        <strong>₹{Math.abs(comparison.difference).toLocaleString('en-IN')}</strong>
      </div>
    </div>

    {comparison.hasDiscrepancy ? (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-6 w-6 text-red-700" />
          <h3 className="text-lg font-bold text-red-900">
            {t('common.potentialDiscrepancy')}
          </h3>
        </div>

        <p className="mt-3 text-3xl font-bold text-red-800">
          ₹{Math.abs(comparison.difference).toLocaleString('en-IN')}
        </p>

        <p className="mt-1 text-sm text-red-800">
          {comparison.difference > 0
            ? t('common.invoiceExceeds')
            : t('common.invoiceBelow')}
        </p>

        <div className="mt-5 space-y-2 border-t border-red-200 pt-4 text-sm text-red-900">
          <p>
            {t('newDelivery.quantityDifferenceAtInvoiceRate')}:{' '}
            <strong>₹{comparison.quantityDifferenceCost.toLocaleString('en-IN')}</strong>
          </p>
          <p>
            {t('newDelivery.priceDifferenceOnDeliveredUnits')}:{' '}
            <strong>₹{comparison.priceDifferenceCost.toLocaleString('en-IN')}</strong>
          </p>
        </div>
      </div>
    ) : (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
        <h3 className="font-bold text-emerald-900">
          {t('common.allValuesMatch')}
        </h3>
        <p className="mt-1 text-sm text-emerald-800">
          {t('newDelivery.noBillingDiscrepancy')}
        </p>
      </div>
    )}

  </div>
)}

{deliveryReviewed && comparison?.hasDiscrepancy && (
  <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">

    <h2 className="text-xl font-bold text-emerald-900">
      {t('newDelivery.contactSupplier')}
    </h2>

    <p className="mt-2 text-sm text-emerald-800">
      {t('newDelivery.preparedMessage')}
    </p>

    <textarea
      aria-label={t('newDelivery.supplierMessageLabel')}
      value={disputeMessage}
      onChange={(e) => setDisputeMessage(e.target.value)}
      rows={10}
      className="mt-4 w-full rounded-xl border border-slate-300 bg-white p-4 text-sm leading-6 text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
    />

    <div className="mt-4 grid gap-3 sm:grid-cols-2">

      <button
        type="button"
        onClick={() => navigator.clipboard.writeText(disputeMessage)}
        className="rounded-xl border border-emerald-700 bg-white px-5 py-3 font-semibold text-emerald-800 hover:bg-emerald-50"
      >
        {t('newDelivery.copyMessage')}
      </button>

      <button
        type="button"
        onClick={() => {
          const url = `https://wa.me/?text=${encodeURIComponent(disputeMessage)}`;
          window.open(url, '_blank', 'noopener,noreferrer');
        }}
        className="rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900"
      >
        {t('newDelivery.openWhatsApp')}
      </button>

    </div>

    <p className="mt-3 text-xs text-emerald-800">
      {t('newDelivery.reviewBeforeSending')}
    </p>

  </div>
)}


{deliveryReviewed && comparison && (
  <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">

    <h3 className="text-lg font-bold text-slate-900">
      {t('newDelivery.saveTitle')}
    </h3>

    <p className="mt-1 text-sm text-slate-600">
      {t('newDelivery.saveDescription')}
    </p>

    <button
      type="button"
      disabled={recordSaved}
      onClick={() => {
        if (!extractedOrder) return;

        const order = extractedOrder.products[0];
        const delivery = extractDeliveryDetails(deliveryText);
        const invoice = extractInvoiceDetails(invoiceText);

        const record = {
          id: crypto.randomUUID(),
          supplierName: extractedOrder.supplierName,
          productName: order.name,

          orderedQuantity: order.quantity,
          deliveredQuantity: delivery.quantity,
          invoicedQuantity: invoice.quantity,

          unit: order.unit,

          agreedPrice: order.pricePerUnit,
          invoicedPrice: invoice.pricePerUnit,

          invoiceTotal: comparison.invoiceTotal,
          expectedValue: comparison.expectedValue,
          discrepancy: comparison.difference,

          hasDiscrepancy: comparison.hasDiscrepancy,
          createdAt: new Date().toISOString(),
        };

        try {
          saveDeliveryRecord(record);
          setRecordSaved(true);
        } catch (error) {
          console.error('Could not save delivery:', error);
          alert(t('newDelivery.saveFailure'));
        }
      }}
      className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {recordSaved
        ? t('newDelivery.savedButton')
        : t('newDelivery.saveButton')}
    </button>

    {recordSaved && (
      <p className="mt-3 text-sm font-medium text-emerald-700">
        <CheckCircle2 className="mr-1 inline h-4 w-4" />
        {t('newDelivery.saveSuccess')}
      </p>
    )}

  </div>
)}


  </div>
)}

  </div>
)}
      </div>

      <p className="text-center text-sm text-slate-500">
        {t('newDelivery.reviewNote')}
      </p>

    </section>
  );
}

export default NewDelivery;
