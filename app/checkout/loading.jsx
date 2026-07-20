export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-50">

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">

        <div className="animate-pulse space-y-8">

          {/* Header */}

          <div className="h-56 rounded-3xl bg-slate-200" />

          {/* Content */}

          <div className="grid gap-10 lg:grid-cols-[1fr_400px]">

            {/* Left */}

            <div className="space-y-8">

              <div className="h-96 rounded-3xl bg-slate-200" />

              <div className="h-96 rounded-3xl bg-slate-200" />

              <div className="h-72 rounded-3xl bg-slate-200" />

              <div className="h-96 rounded-3xl bg-slate-200" />

            </div>

            {/* Right */}

            <div className="h-[520px] rounded-3xl bg-slate-200" />

          </div>

        </div>

      </section>

    </main>
  );
}