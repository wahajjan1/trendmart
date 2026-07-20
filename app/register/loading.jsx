export default function Loading() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">

      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-16">

        <div className="grid w-full animate-pulse overflow-hidden rounded-[36px] bg-white shadow-lg lg:grid-cols-2">

          {/* Left Side */}

          <div className="hidden bg-slate-300 p-12 lg:block" />

          {/* Right Side */}

          <div className="p-10">

            <div className="mx-auto h-10 w-44 rounded bg-slate-200" />

            <div className="mx-auto mt-8 h-10 w-72 rounded bg-slate-200" />

            <div className="mx-auto mt-4 h-4 w-80 rounded bg-slate-200" />

            <div className="mt-10 space-y-6">

              {/* Full Name */}

              <div className="space-y-2">
                <div className="h-4 w-28 rounded bg-slate-200" />
                <div className="h-14 rounded-2xl bg-slate-200" />
              </div>

              {/* Email */}

              <div className="space-y-2">
                <div className="h-4 w-28 rounded bg-slate-200" />
                <div className="h-14 rounded-2xl bg-slate-200" />
              </div>

              {/* Phone */}

              <div className="space-y-2">
                <div className="h-4 w-28 rounded bg-slate-200" />
                <div className="h-14 rounded-2xl bg-slate-200" />
              </div>

              {/* Password */}

              <div className="space-y-2">
                <div className="h-4 w-28 rounded bg-slate-200" />
                <div className="h-14 rounded-2xl bg-slate-200" />
              </div>

              {/* Confirm Password */}

              <div className="space-y-2">
                <div className="h-4 w-40 rounded bg-slate-200" />
                <div className="h-14 rounded-2xl bg-slate-200" />
              </div>

              {/* Button */}

              <div className="h-14 rounded-2xl bg-slate-200" />

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}