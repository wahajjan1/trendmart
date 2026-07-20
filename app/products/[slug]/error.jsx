"use client";

export default function Error({
  error,
  reset,
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6">

      <h2 className="text-3xl font-bold text-red-600">
        Something went wrong!
      </h2>

      <p className="text-slate-600">
        {error?.message}
      </p>

      <button
        onClick={() => reset()}
        className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
      >
        Try Again
      </button>

    </div>
  );
}