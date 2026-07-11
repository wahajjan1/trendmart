import Navbar from "@/components/navbar/navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-100 pt-16">
        <div className="flex h-[90vh] items-center justify-center">
          <h1 className="text-5xl font-bold text-slate-800">
            Welcome to TrendMart
          </h1>
        </div>
      </main>
    </>
  );
}