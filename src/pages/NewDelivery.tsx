
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import VoiceInput from '../components/VoiceInput';
import { extractOrderDetails, type ExtractedOrder } from '../utils/extraction';

function NewDelivery() {
  const [orderText, setOrderText] = useState('');
  const [extractedOrder, setExtractedOrder] = useState<ExtractedOrder | null>(null);
  const [confirmed, setConfirmed] = useState(false);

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
      onClick={() => setConfirmed(true)}
      className="mt-5 w-full rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white disabled:opacity-40"
    >
      Confirm Order
    </button>

    {confirmed && (
      <p className="mt-3 font-medium text-emerald-700">
        Order details confirmed successfully.
      </p>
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
