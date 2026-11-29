
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  CheckCircle2,
  GitCompareArrows,
  PlusCircle,
  Package,
} from 'lucide-react';
import {
  getSavedDeliveries,
  type SavedDeliveryRecord,
} from '../utils/storage';

function Comparison() {
  const { t } = useTranslation();
  const [deliveries, setDeliveries] = useState<SavedDeliveryRecord[]>([]);

  useEffect(() => {
    setDeliveries(getSavedDeliveries());
  }, []);

  const formatCurrency = (amount: number) =>
    `₹${amount.toLocaleString('en-IN')}`;

  const discrepancyCount = deliveries.filter(
    (delivery) => delivery.hasDiscrepancy
  ).length;

  const matchingCount = deliveries.length - discrepancyCount;

  const flaggedDeliveries = deliveries.filter(
    (delivery) => delivery.hasDiscrepancy
  );

  return (
    <section className="mx-auto max-w-4xl space-y-8">

      {/* Page heading */}
      <div>
        <p className="text-sm font-semibold tracking-wide text-emerald-700">
          {t('comparison.eyebrow')}
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          {t('comparison.title')}
        </h1>

        <p className="mt-2 text-slate-600">
          {t('comparison.description')}
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <Package className="h-6 w-6 text-blue-700" />
          <p className="mt-4 text-3xl font-bold text-slate-900">
            {deliveries.length}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {t('comparison.totalComparisons')}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <AlertTriangle className="h-6 w-6 text-red-600" />
          <p className="mt-4 text-3xl font-bold text-slate-900">
            {discrepancyCount}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {t('home.potentialDiscrepancies')}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <CheckCircle2 className="h-6 w-6 text-emerald-700" />
          <p className="mt-4 text-3xl font-bold text-slate-900">
            {matchingCount}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {t('home.matchingDeliveries')}
          </p>
        </div>

      </div>

      {/* Discrepancy list */}
      <div className="rounded-xl border border-slate-200 bg-white">

        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div>
            <h2 className="font-bold text-slate-900">
              {t('comparison.requiresAttention')}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {t('comparison.discrepancyDescription')}
            </p>
          </div>

          <GitCompareArrows className="h-6 w-6 text-emerald-700" />
        </div>

        {/* No saved deliveries */}
        {deliveries.length === 0 ? (

          <div className="px-5 py-12 text-center">
            <Package className="mx-auto h-10 w-10 text-slate-400" />

            <h3 className="mt-4 font-bold text-slate-900">
              {t('comparison.emptyTitle')}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
              {t('comparison.emptyDescription')}
            </p>

            <Link
              to="/new-delivery"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900"
            >
              <PlusCircle className="h-5 w-5" />
              {t('comparison.checkNewDelivery')}
            </Link>
          </div>

        ) : flaggedDeliveries.length === 0 ? (

          /* All deliveries match */
          <div className="px-5 py-12 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />

            <h3 className="mt-4 font-bold text-slate-900">
              {t('comparison.allMatchingTitle')}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
              {t('comparison.allMatchingDescription', { count: matchingCount })}
            </p>
          </div>

        ) : (

          /* Show only deliveries with discrepancies */
          <div className="divide-y divide-slate-100">

            {flaggedDeliveries.map((delivery) => (

              <article
                key={delivery.id}
                className="p-5 sm:p-6"
              >

                {/* Product and supplier */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">

                  <div className="min-w-0">
                    <h3 className="truncate font-bold text-slate-900">
                      {delivery.productName}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {delivery.supplierName}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {new Date(delivery.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>

                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">
                    <AlertTriangle className="h-4 w-4" />
                    {t('comparison.discrepancyFound')}
                  </span>

                </div>

                {/* Quantity comparison */}
                <div className="mt-5 grid grid-cols-3 gap-2">

                  <div className="rounded-lg bg-blue-50 p-3">
                    <p className="text-xs text-blue-800">
                      {t('comparison.ordered')}
                    </p>
                    <p className="mt-1 text-xl font-bold text-blue-950">
                      {delivery.orderedQuantity}
                    </p>
                    <p className="text-xs text-blue-800">
                      {delivery.unit}
                    </p>
                  </div>

                  <div className="rounded-lg bg-emerald-50 p-3">
                    <p className="text-xs text-emerald-800">
                      {t('comparison.delivered')}
                    </p>
                    <p className="mt-1 text-xl font-bold text-emerald-950">
                      {delivery.deliveredQuantity}
                    </p>
                    <p className="text-xs text-emerald-800">
                      {delivery.unit}
                    </p>
                  </div>

                  <div className="rounded-lg bg-amber-50 p-3">
                    <p className="text-xs text-amber-800">
                      {t('comparison.invoiced')}
                    </p>
                    <p className="mt-1 text-xl font-bold text-amber-950">
                      {delivery.invoicedQuantity}
                    </p>
                    <p className="text-xs text-amber-800">
                      {delivery.unit}
                    </p>
                  </div>

                </div>

                {/* Financial comparison */}
                <div className="mt-4 space-y-3 rounded-lg bg-slate-50 p-4 text-sm">

                  <div className="flex justify-between gap-3">
                    <span className="text-slate-600">
                      Agreed price per unit
                    </span>
                    <strong>
                      {formatCurrency(delivery.agreedPrice)}
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-slate-600">
                      Invoiced price per unit
                    </span>
                    <strong>
                      {formatCurrency(delivery.invoicedPrice)}
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-slate-600">
                      Expected value of goods received
                    </span>
                    <strong>
                      {formatCurrency(delivery.expectedValue)}
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-slate-600">
                      Total invoice value
                    </span>
                    <strong>
                      {formatCurrency(delivery.invoiceTotal)}
                    </strong>
                  </div>

                </div>

                {/* Discrepancy result */}
                <div className="mt-4 rounded-lg border border-red-100 bg-red-50 p-4">

                  <p className="text-sm font-semibold text-red-800">
                    Potential billing discrepancy
                  </p>

                  <p className="mt-1 text-2xl font-bold text-red-800">
                    {formatCurrency(Math.abs(delivery.discrepancy))}
                  </p>

                  <p className="mt-1 text-xs text-red-700">
                    {delivery.discrepancy > 0
                      ? t('comparison.invoiceExceeds')
                      : t('comparison.invoiceBelow')}
                  </p>

                </div>

              </article>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}

export default Comparison;
