
import { useState } from 'react';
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

function NewDelivery() {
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
          Back to dashboard
        </Link>

        <div className="mt-6">
          <p className="text-sm font-semibold text-emerald-700">
            STEP 1 OF 3
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Record your order
          </h1>

          <p className="mt-2 text-base leading-7 text-slate-600">
            Tell MaalCheck what you ordered from your supplier.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-lg bg-emerald-50 p-3">
            <Package className="h-6 w-6 text-emerald-700" />
          </div>

          <div>
            <h2 className="font-bold text-slate-900">Order details</h2>
            <p className="text-sm text-slate-500">
              Use your voice to describe the order.
            </p>
          </div>
        </div>

        <VoiceInput
          label="What did you order?"
          value={orderText}
          onChange={setOrderText}
          placeholder="Example: Order 10 carton Fortune oil from Gupta Distributors at 1450 rupees each..."
          sampleText={sampleOrder}
        />

        <div className="mt-6 rounded-lg bg-blue-50 p-4 text-sm leading-6 text-blue-900">
          <p className="font-semibold">What should you mention?</p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>Product name</li>
            <li>Supplier name</li>
            <li>Quantity and unit</li>
            <li>Agreed price per unit</li>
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
            Review order details
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
        {extractedOrder && (
  <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
    <h2 className="text-xl font-bold text-slate-900">
      Review extracted details
    </h2>

    <div className="mt-4 space-y-3 text-sm text-slate-700">
      <p>Supplier: <strong>{extractedOrder.supplierName || 'Not identified'}</strong></p>

      {extractedOrder.products.map((product) => (
        <div key={product.id} className="space-y-2">
          <p>Product: <strong>{product.name || 'Not identified'}</strong></p>
          <p>Quantity: <strong>{product.quantity} {product.unit}</strong></p>
          <p>Agreed price: <strong>₹{product.pricePerUnit.toLocaleString('en-IN')}</strong></p>
        </div>
      ))}

      <p>Total order value: <strong>₹{extractedOrder.totalAmount.toLocaleString('en-IN')}</strong></p>
    </div>

    {extractedOrder.warnings.length > 0 && (
      <div className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
        <strong>Please check:</strong>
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
      Confirm Order
    </button>

    {confirmed && (
      <p className="mt-3 font-medium text-emerald-700">
        Order details confirmed successfully.
      </p>
    )}

{confirmed && (
  <div className="mt-8 space-y-6 border-t border-slate-200 pt-6">

    <div>
      <p className="text-sm font-semibold text-emerald-700">
        STEP 2 OF 3
      </p>
      <h2 className="mt-2 text-2xl font-bold text-slate-900">
        Record delivery and invoice
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Tell us what the supplier actually delivered and what is written on the invoice.
      </p>
    </div>

    <div className="rounded-xl bg-emerald-50 p-4">
      <p className="font-semibold text-emerald-900">Your confirmed order</p>
      <p className="mt-2 text-sm text-emerald-800">
        {extractedOrder.supplierName} · {extractedOrder.products[0].name}
      </p>
      <p className="mt-1 text-sm text-emerald-800">
        Ordered: {extractedOrder.products[0].quantity} {extractedOrder.products[0].unit} at ₹{extractedOrder.products[0].pricePerUnit.toLocaleString('en-IN')} each
      </p>
    </div>

    <VoiceInput
      label="1. What was actually delivered?"
      value={deliveryText}
      onChange={(value) => {
        setDeliveryText(value);
        setDeliveryReviewed(false);
      }}
      placeholder="Example: Only 8 cartons arrived."
      sampleText="Only 8 cartons of Fortune Sunflower Oil arrived."
    />

    <VoiceInput
      label="2. What does the invoice say?"
      value={invoiceText}
      onChange={(value) => {
        setInvoiceText(value);
        setDeliveryReviewed(false);
      }}
      placeholder="Example: Invoice says 10 cartons at 1480 rupees each."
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

const message = `Namaste ${extractedOrder!.supplierName},

Aaj ki delivery aur invoice check karte waqt kuch differences mile hain.

Product: ${orderProduct.name}

Order kiya tha: ${orderProduct.quantity} ${orderProduct.unit}
Actual delivery: ${delivery.quantity} ${delivery.unit}
Invoice mein quantity: ${invoice.quantity} ${invoice.unit}

Agreed rate: ₹${orderProduct.pricePerUnit} per unit
Invoice rate: ₹${invoice.pricePerUnit} per unit

Potential billing difference: ₹${Math.abs(result.difference).toLocaleString('en-IN')}

Kripya ek baar delivery aur invoice details verify kar dijiye. Ho sakta hai koi entry mistake hui ho.

Dhanyavaad.`;

setDisputeMessage(result.hasDiscrepancy ? message : '');
setDeliveryReviewed(true);
}}
      className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-40"
    >
      Review delivery and invoice
      <ArrowRight className="h-5 w-5" />
    </button>

    
{comparisonWarnings.length > 0 && (
  <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
    <h3 className="font-bold text-amber-900">Please check the details</h3>
    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-800">
      {comparisonWarnings.map((warning) => (
        <li key={warning}>{warning}</li>
      ))}
    </ul>
  </div>
)}

{deliveryReviewed && comparison && (
  <div className="mt-6 space-y-5 rounded-xl border border-slate-200 bg-white p-5">

    <h2 className="text-xl font-bold text-slate-900">
      Delivery comparison
    </h2>

    <div className="grid gap-3 sm:grid-cols-3">
      <div className="rounded-lg bg-blue-50 p-4">
        <p className="text-sm text-blue-800">Ordered</p>
        <p className="mt-1 text-xl font-bold text-blue-950">
          {extractedOrder!.products[0].quantity}
        </p>
        <p className="text-xs text-blue-800">{extractedOrder!.products[0].unit}</p>
      </div>

      <div className="rounded-lg bg-emerald-50 p-4">
        <p className="text-sm text-emerald-800">Delivered</p>
        <p className="mt-1 text-xl font-bold text-emerald-950">
          {extractDeliveryDetails(deliveryText).quantity}
        </p>
        <p className="text-xs text-emerald-800">{extractDeliveryDetails(deliveryText).unit}</p>
      </div>

      <div className="rounded-lg bg-amber-50 p-4">
        <p className="text-sm text-amber-800">Invoiced</p>
        <p className="mt-1 text-xl font-bold text-amber-950">
          {extractInvoiceDetails(invoiceText).quantity}
        </p>
        <p className="text-xs text-amber-800">{extractInvoiceDetails(invoiceText).unit}</p>
      </div>
    </div>

    <div className="space-y-3 rounded-lg bg-slate-50 p-4 text-sm">
      <div className="flex justify-between gap-3">
        <span className="text-slate-600">Invoice total</span>
        <strong>₹{comparison.invoiceTotal.toLocaleString('en-IN')}</strong>
      </div>

      <div className="flex justify-between gap-3">
        <span className="text-slate-600">Expected value of delivered goods</span>
        <strong>₹{comparison.expectedValue.toLocaleString('en-IN')}</strong>
      </div>

      <div className="flex justify-between gap-3 border-t border-slate-200 pt-3">
        <span className="font-semibold text-slate-900">Difference</span>
        <strong>₹{Math.abs(comparison.difference).toLocaleString('en-IN')}</strong>
      </div>
    </div>

    {comparison.hasDiscrepancy ? (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-6 w-6 text-red-700" />
          <h3 className="text-lg font-bold text-red-900">
            Potential billing discrepancy
          </h3>
        </div>

        <p className="mt-3 text-3xl font-bold text-red-800">
          ₹{Math.abs(comparison.difference).toLocaleString('en-IN')}
        </p>

        <p className="mt-1 text-sm text-red-800">
          {comparison.difference > 0
            ? 'The invoice value exceeds the expected value of the goods received.'
            : 'The invoice value is below the expected value of the goods received.'}
        </p>

        <div className="mt-5 space-y-2 border-t border-red-200 pt-4 text-sm text-red-900">
          <p>
            Quantity difference at invoice rate: <strong>₹{comparison.quantityDifferenceCost.toLocaleString('en-IN')}</strong>
          </p>
          <p>
            Price difference on delivered units: <strong>₹{comparison.priceDifferenceCost.toLocaleString('en-IN')}</strong>
          </p>
        </div>
      </div>
    ) : (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
        <h3 className="font-bold text-emerald-900">
          All values match
        </h3>
        <p className="mt-1 text-sm text-emerald-800">
          No billing discrepancy was identified in this comparison.
        </p>
      </div>
    )}

  </div>
)}

{deliveryReviewed && comparison?.hasDiscrepancy && (
  <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">

    <h2 className="text-xl font-bold text-emerald-900">
      Contact your supplier
    </h2>

    <p className="mt-2 text-sm text-emerald-800">
      MaalCheck has prepared a polite message. Review and edit it before sending.
    </p>

    <textarea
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
        Copy message
      </button>

      <button
        type="button"
        onClick={() => {
          const url = `https://wa.me/?text=${encodeURIComponent(disputeMessage)}`;
          window.open(url, '_blank', 'noopener,noreferrer');
        }}
        className="rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900"
      >
        Open WhatsApp
      </button>

    </div>

    <p className="mt-3 text-xs text-emerald-800">
      Review the message carefully before sending it to your supplier.
    </p>

  </div>
)}


{deliveryReviewed && comparison && (
  <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">

    <h3 className="text-lg font-bold text-slate-900">
      Save this delivery
    </h3>

    <p className="mt-1 text-sm text-slate-600">
      Save the verified order, delivery and invoice details to your history.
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
          alert('Unable to save this delivery. Please try again.');
        }
      }}
      className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {recordSaved ? 'Delivery Saved' : 'Save Delivery Record'}
    </button>

    {recordSaved && (
      <p className="mt-3 text-sm font-medium text-emerald-700">
        <CheckCircle2 className="mr-1 inline h-4 w-4" />
        Delivery successfully saved to your history.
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
        Your order details will be reviewed before they are saved.
      </p>

    </section>
  );
}

export default NewDelivery;
