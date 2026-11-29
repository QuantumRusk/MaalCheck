
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  Package,
} from 'lucide-react';
import {
  getSavedDeliveries,
  type SavedDeliveryRecord,
} from '../utils/storage';

function History() {
  const { t } = useTranslation();
  const [deliveries, setDeliveries] = useState<SavedDeliveryRecord[]>([]);

  useEffect(() => {
    setDeliveries(getSavedDeliveries());
  }, []);

  const formatCurrency = (amount: number) =>
    `₹${amount.toLocaleString('en-IN')}`;

  const formatDate = (date: string) =>
    new Date(date).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  return (
    <section className="mx-auto max-w-4xl space-y-8">

      {/* Page heading */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-700"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('common.backToDashboard')}
        </Link>

        <div className="mt-6">
          <p className="text-sm font-semibold tracking-wide text-emerald-700">
            {t('history.eyebrow')}
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {t('history.title')}
          </h1>

          <p className="mt-2 text-slate-600">
            {t('history.description')}
          </p>
        </div>
      </div>

      {/* Record count */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-emerald-50 p-3">
            <Package className="h-6 w-6 text-emerald-700" />
          </div>

          <div>
            <p className="text-2xl font-bold text-slate-900">
              {deliveries.length}
            </p>
            <p className="text-sm text-slate-600">
              {t('history.savedDeliveries')}
            </p>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {deliveries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <Package className="mx-auto h-10 w-10 text-slate-400" />

          <h2 className="mt-4 text-lg font-bold text-slate-900">
            {t('history.emptyTitle')}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            {t('history.emptyDescription')}
          </p>

          <Link
            to="/new-delivery"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900"
          >
            {t('history.checkNewDelivery')}
          </Link>
        </div>
      ) : (
        /* Saved records */
        <div className="space-y-4">
          {deliveries.map((delivery) => (
            <article
              key={delivery.id}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {delivery.productName}
                  </h2>

                  <p className="mt-1 text-sm text-slate-600">
                    {t('history.supplierLine', {
                      supplierName: delivery.supplierName,
                    })}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {formatDate(delivery.createdAt)}
                  </p>
                </div>

                {delivery.hasDiscrepancy ? (
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    {t('history.discrepancyFound')}
                  </span>
                ) : (
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {t('history.valuesMatched')}
                  </span>
                )}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">
                    {t('history.ordered')}
                  </p>
                  <p className="mt-1 font-semibold text-slate-900">
                    {delivery.orderedQuantity} {delivery.unit}
                  </p>
                </div>

                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">
                    {t('history.delivered')}
                  </p>
                  <p className="mt-1 font-semibold text-slate-900">
                    {delivery.deliveredQuantity} {delivery.unit}
                  </p>
                </div>

                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">
                    {t('history.invoiced')}
                  </p>
                  <p className="mt-1 font-semibold text-slate-900">
                    {delivery.invoicedQuantity} {delivery.unit}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-slate-500">
                    {t('history.agreedPricePerUnit')}
                  </p>
                  <p className="mt-1 font-medium text-slate-800">
                    {formatCurrency(delivery.agreedPrice)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    {t('history.invoicedPricePerUnit')}
                  </p>
                  <p className="mt-1 font-medium text-slate-800">
                    {formatCurrency(delivery.invoicedPrice)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    {t('history.expectedValue')}
                  </p>
                  <p className="mt-1 font-medium text-slate-800">
                    {formatCurrency(delivery.expectedValue)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    {t('history.totalInvoiceValue')}
                  </p>
                  <p className="mt-1 font-medium text-slate-800">
                    {formatCurrency(delivery.invoiceTotal)}
                  </p>
                </div>
              </div>

              {delivery.hasDiscrepancy && (
                <div className="mt-5 rounded-lg border border-red-100 bg-red-50 p-4">
                  <p className="text-sm font-medium text-red-800">
                    Potential billing discrepancy
                  </p>

                  <p className="mt-1 text-xl font-bold text-red-800">
                    {formatCurrency(Math.abs(delivery.discrepancy))}
                  </p>

                  <p className="mt-1 text-xs text-red-700">
                    {delivery.discrepancy > 0
                      ? t('history.invoiceExceeds')
                      : t('history.invoiceBelow')}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

    </section>
  );
}

export default History;
