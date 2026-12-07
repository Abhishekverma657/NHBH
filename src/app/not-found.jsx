import Link from 'next/link';

export const metadata = {
  title: '404 — Page Not Found',
};

export default function NotFound() {
  return (
    <section className="min-h-[65vh] flex items-center justify-center px-4 py-16 bg-slate-50">
      <div className="max-w-lg w-full bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 text-center shadow-lg">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-rose-50 text-[var(--nhbh-accent)] mb-3">
          ERROR 404
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Page Not Found</h1>
        <p className="text-sm text-slate-600 mb-6">
          The page you requested could not be found. Return to NHBH Home or explore our Heart &amp; Brain specialities.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl text-sm font-bold text-white"
            style={{ background: 'var(--nhbh-accent)' }}
          >
            Back to Home
          </Link>
          <Link
            href="/specialities"
            className="px-5 py-2.5 rounded-xl text-sm font-bold text-white"
            style={{ background: 'var(--nhbh-primary)' }}
          >
            Specialities
          </Link>
        </div>
      </div>
    </section>
  );
}
