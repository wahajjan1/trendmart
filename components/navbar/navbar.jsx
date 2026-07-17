import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
} from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-slate-800 bg-slate-950/95 backdrop-blur-md shadow-[0_10px_40px_rgba(15,23,42,0.18)]">
      <div className="mx-auto flex h-[72px] w-full max-w-[1320px] items-center justify-between px-6 lg:px-8">

        {/* Logo */}
        <h1 className="cursor-pointer select-none text-3xl font-extrabold tracking-tight">
          <span className="text-white">Trend</span>
          <span className="text-emerald-400">Mart</span>
        </h1>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-10 text-[15px] font-medium text-slate-300 lg:flex">
          <li className="cursor-pointer text-emerald-400 font-semibold">
  Home
</li>

          <li className="cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:text-emerald-400">
            Shop
          </li>

          <li className="cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:text-emerald-400">
            Categories
          </li>

          <li className="cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:text-emerald-400">
          Best Seller
          </li>

          <li className="cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:text-emerald-400">
            Contact
          </li>
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-3">

          {/* Desktop Icons */}
          <div className="hidden items-center gap-3 lg:flex">

            <button className="rounded-full bg-slate-800 p-2.5 text-slate-300 transition-all duration-300 hover:bg-emerald-500 hover:text-white">
              <Search size={18} />
            </button>

            <button className="rounded-full bg-slate-800 p-2.5 text-slate-300 transition-all duration-300 hover:bg-emerald-500 hover:text-white">
              <Heart size={18} />
            </button>

            <button className="relative rounded-full bg-slate-800 p-2.5 text-slate-300 transition-all duration-300 hover:bg-emerald-500 hover:text-white">
              <ShoppingCart size={18} />

              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white">
                2
              </span>
            </button>

           <button className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-emerald-600 hover:shadow-lg">
              <User size={17} />
              Sign In
            </button>

          </div>

          {/* Mobile Menu */}
          <button className="rounded-lg p-2 text-slate-200 transition hover:bg-slate-800 lg:hidden">
            <Menu size={28} />
          </button>

        </div>

      </div>
    </nav>
  );
}