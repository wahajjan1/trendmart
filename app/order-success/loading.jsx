export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">

      <div className="w-full max-w-2xl animate-pulse rounded-[32px] border border-slate-200 bg-white p-10 shadow-lg">

        {/* Icon */}

        <div className="mx-auto h-28 w-28 rounded-full bg-slate-200" />

        {/* Heading */}

        <div className="mx-auto mt-8 h-10 w-72 rounded bg-slate-200" />

        {/* Description */}

        <div className="mx-auto mt-6 h-4 w-full rounded bg-slate-200" />
        <div className="mx-auto mt-3 h-4 w-11/12 rounded bg-slate-200" />
        <div className="mx-auto mt-3 h-4 w-9/12 rounded bg-slate-200" />

        {/* Order Card */}

        <div className="mt-10 rounded-3xl bg-slate-100 p-8">

          <div className="grid gap-6 md:grid-cols-3">

            <div className="space-y-3">

              <div className="h-4 rounded bg-slate-200" />
              <div className="h-7 rounded bg-slate-200" />

            </div>

            <div className="space-y-3">

              <div className="h-4 rounded bg-slate-200" />
              <div className="h-7 rounded bg-slate-200" />

            </div>

            <div className="space-y-3">

              <div className="h-4 rounded bg-slate-200" />
              <div className="h-7 rounded bg-slate-200" />

            </div>

          </div>

        </div>

        {/* Buttons */}

        <div className="mt-10 grid gap-4 sm:grid-cols-2">

          <div className="h-14 rounded-2xl bg-slate-200" />

          <div className="h-14 rounded-2xl bg-slate-200" />

        </div>

      </div>

    </main>
  );
}