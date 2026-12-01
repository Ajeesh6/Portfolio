import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080B16] px-6 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#7C3AED]/15 blur-[120px]"
      />

      <div className="relative z-10 max-w-md rounded-2xl border border-white/10 bg-[#101629]/80 p-8 shadow-2xl backdrop-blur-md sm:p-10">
        <h1 className="bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] bg-clip-text text-7xl font-extrabold tracking-tight text-transparent sm:text-8xl">
          404
        </h1>
        <p className="mt-4 text-lg font-semibold text-white">Page Not Found</p>
        <p className="mt-2 text-sm text-slate-400">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
