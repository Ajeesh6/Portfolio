export default function LoadingSpinner() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-[#080B16]"
      role="status"
      aria-label="Loading page"
    >
      <div className="relative h-11 w-11">
        <div className="absolute inset-0 rounded-full border-2 border-white/10" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#7C3AED] border-r-[#3B82F6]" />
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
}
