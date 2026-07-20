export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero Skeleton */}

      <section className="animate-pulse bg-slate-900 py-24">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="h-5 w-40 rounded bg-slate-700" />

          <div className="mt-8 h-14 w-96 rounded bg-slate-700" />

          <div className="mt-6 h-5 w-full max-w-2xl rounded bg-slate-700" />

          <div className="mt-3 h-5 w-2/3 rounded bg-slate-700" />

        </div>

      </section>

      {/* Contact Cards */}

      <section className="py-20">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 xl:grid-cols-4 lg:px-8">

          {[...Array(4)].map((_, index) => (
            <div
              key={index}
              className="rounded-3xl bg-white p-8 shadow-sm animate-pulse"
            >

              <div className="h-16 w-16 rounded-2xl bg-slate-200" />

              <div className="mt-6 h-6 w-40 rounded bg-slate-200" />

              <div className="mt-4 h-5 w-32 rounded bg-slate-200" />

              <div className="mt-3 h-4 w-full rounded bg-slate-200" />

              <div className="mt-2 h-4 w-3/4 rounded bg-slate-200" />

            </div>
          ))}

        </div>

      </section>

      {/* Form Skeleton */}

      <section className="pb-20">

        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-8">

          <div className="space-y-6">

            <div className="h-10 w-64 rounded bg-slate-200 animate-pulse" />

            <div className="h-5 w-full rounded bg-slate-200 animate-pulse" />

            <div className="h-5 w-5/6 rounded bg-slate-200 animate-pulse" />

          </div>

          <div className="rounded-[32px] bg-white p-8 shadow-sm">

            <div className="space-y-5">

              {[...Array(5)].map((_, index) => (
                <div
                  key={index}
                  className="h-14 rounded-2xl bg-slate-200 animate-pulse"
                />
              ))}

              <div className="h-40 rounded-2xl bg-slate-200 animate-pulse" />

              <div className="h-14 rounded-2xl bg-slate-200 animate-pulse" />

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}