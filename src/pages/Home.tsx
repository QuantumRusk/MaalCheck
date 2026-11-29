import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Package,
  ClipboardCheck,
  AlertTriangle,
  Clock3,
  CheckCircle2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  getSavedDeliveries,
  type SavedDeliveryRecord,
} from '../utils/storage';
function Home() {
  const [deliveries, setDeliveries] = useState<SavedDeliveryRecord[]>([]);

useEffect(() => {
  setDeliveries(getSavedDeliveries());
}, []);

const totalDeliveries = deliveries.length;

const discrepancyCount = deliveries.filter(
  (delivery) => delivery.hasDiscrepancy
).length;

const matchingCount = totalDeliveries - discrepancyCount;

const recentDeliveries = deliveries.slice(0, 3);
  return (
    
<section className="mx-auto max-w-screen-2xl space-y-8">

  {/* Welcome section */}
  <div>
    <p className="text-sm font-semibold tracking-wide text-emerald-700">
      YOUR SHOP OVERVIEW
    </p>

    <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
      Check every delivery.
    </h1>

    <p className="mt-2 max-w-2xl text-base text-slate-600">
      Keep track of what you ordered, what arrived and what you were billed.
    </p>
  </div>

  {/* Main action */}
  <div className="flex flex-col justify-between gap-5 rounded-2xl bg-emerald-800 p-6 text-white sm:flex-row sm:items-center sm:p-8">
    <div>
      <p className="text-sm font-medium text-emerald-100">
        READY FOR A NEW DELIVERY?
      </p>

      <h2 className="mt-2 text-2xl font-bold">
        Verify your supplier's delivery
      </h2>

      <p className="mt-2 max-w-lg text-sm leading-6 text-emerald-100">
        Compare your order, delivered goods and invoice before approving payment.
      </p>
    </div>

    <Link
      to="/new-delivery"
      className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-emerald-800 transition hover:bg-emerald-50"
    >
      <span>Check New Delivery</span>
      <ArrowRight className="h-5 w-5" />
    </Link>
  </div>

  {/* Summary cards */}
  <div>
    <h2 className="mb-4 text-lg font-bold text-slate-900">
      Your activity
    </h2>

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <div className="rounded-lg bg-blue-50 p-3">
            <Package className="h-6 w-6 text-blue-700" />
          </div>
          <span className="text-xs font-medium text-slate-400">DEMO DATA</span>
        </div>

        <p className="mt-4 text-3xl font-bold text-slate-900">12</p>
        <p className="mt-1 text-sm text-slate-600">Deliveries checked</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <div className="rounded-lg bg-red-50 p-3">
            <AlertTriangle className="h-6 w-6 text-red-700" />
          </div>
          <span className="text-xs font-medium text-slate-400">DEMO DATA</span>
        </div>

        <p className="mt-4 text-3xl font-bold text-slate-900">3</p>
        <p className="mt-1 text-sm text-slate-600">Potential discrepancies</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:col-span-2 lg:col-span-1">
        <div className="flex items-center justify-between">
          <div className="rounded-lg bg-emerald-50 p-3">
            <ClipboardCheck className="h-6 w-6 text-emerald-700" />
          </div>
          <span className="text-xs font-medium text-slate-400">DEMO DATA</span>
        </div>

        <p className="mt-4 text-3xl font-bold text-slate-900">9</p>
        <p className="mt-1 text-sm text-slate-600">Matching deliveries</p>
      </div>

    </div>
  </div>

  {/* Recent activity */}
  {/* Recent activity */}
<div className="rounded-xl border border-slate-200 bg-white">

  <div className="flex items-center justify-between border-b border-slate-200 p-5">
    <div>
      <h2 className="font-bold text-slate-900">Recent deliveries</h2>
      <p className="mt-1 text-sm text-slate-500">
        Your latest saved delivery records
      </p>
    </div>

    <Link
      to="/history"
      className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
    >
      View history
      <ArrowRight className="h-4 w-4" />
    </Link>
  </div>

  <div className="divide-y divide-slate-100">

    {recentDeliveries.length === 0 ? (
      <div className="px-5 py-10 text-center">
        <Package className="mx-auto h-8 w-8 text-slate-400" />
        <p className="mt-3 font-semibold text-slate-800">
          No deliveries yet
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Your saved deliveries will appear here.
        </p>
      </div>
    ) : (
      recentDeliveries.map((delivery) => (
        <div
          key={delivery.id}
          className="flex items-center gap-3 p-5"
        >
          <div
            className={`rounded-full p-2.5 ${
              delivery.hasDiscrepancy ? 'bg-red-50' : 'bg-emerald-50'
            }`}
          >
            {delivery.hasDiscrepancy ? (
              <AlertTriangle className="h-5 w-5 text-red-600" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-emerald-700" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-slate-900">
              {delivery.productName}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              {delivery.supplierName} · {delivery.deliveredQuantity} of{' '}
              {delivery.orderedQuantity} {delivery.unit} delivered
            </p>
          </div>

          <span
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
              delivery.hasDiscrepancy
                ? 'bg-red-50 text-red-700'
                : 'bg-emerald-50 text-emerald-700'
            }`}
          >
            {delivery.hasDiscrepancy ? 'Mismatch' : 'Matched'}
          </span>
        </div>
      ))
    )}

  </div>
</div>

</section>

  );
}

export default Home;
