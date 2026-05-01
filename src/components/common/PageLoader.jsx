/**
 * PageLoader.jsx
 * Full-screen loading spinner shown during lazy page loads (Suspense fallback).
 */
export default function PageLoader() {
  return (
    <div className="flex items-center justify-center h-screen bg-dark-900">
      <div className="flex flex-col items-center gap-4">
        {/* Spinner */}
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-2 border-white/5" />
          <div className="absolute inset-0 rounded-full border-2 border-t-primary-500 border-r-transparent border-b-transparent border-l-transparent animate-spin" />
        </div>
        <div className="text-sm text-gray-500 tracking-wide">Loading FinFlow…</div>
      </div>
    </div>
  )
}
