import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Package,
  ClipboardCheck,
  AlertTriangle,
  Clock3,
  CheckCircle2,
} from 'lucide-react';
function Home() {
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
  <div className="rounded-xl border border-slate-200 bg-white">

    <div className="flex items-center justify-between border-b border-slate-200 p-5">
      <div>
        <h2 className="font-bold text-slate-900">Recent deliveries</h2>
        <p className="mt-1 text-sm text-slate-500">
          Sample activity for the prototype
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

      <div className="flex items-center gap-3 p-5">
        <div className="rounded-full bg-red-50 p-2.5">
          <AlertTriangle className="h-5 w-5 text-red-600" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-semibold text-slate-900">Fortune Sunflower Oil</p>
          <p className="mt-1 text-sm text-slate-500">
            Gupta Distributors · 8 of 10 cartons delivered
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">
          Mismatch
        </span>
      </div>

      <div className="flex items-center gap-3 p-5">
        <div className="rounded-full bg-emerald-50 p-2.5">
          <CheckCircle2 className="h-5 w-5 text-emerald-700" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-semibold text-slate-900">Tata Salt</p>
          <p className="mt-1 text-sm text-slate-500">
            City Wholesale · All quantities matched
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
          Matched
        </span>
      </div>

      <div className="flex items-center gap-3 p-5">
        <div className="rounded-full bg-amber-50 p-2.5">
          <Clock3 className="h-5 w-5 text-amber-700" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-semibold text-slate-900">Amul Butter</p>
          <p className="mt-1 text-sm text-slate-500">
            Sharma Suppliers · Awaiting invoice verification
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
          Pending
        </span>
      </div>

    </div>
  </div>

</section>

  );
}

export default Home;
