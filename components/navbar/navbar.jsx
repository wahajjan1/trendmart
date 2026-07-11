export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-slate-700 bg-slate-900 shadow-lg">
   <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <h1 className="cursor-pointer text-3xl font-bold tracking-wide text-emerald-400">
          TrendMart
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-8 text-base font-medium text-slate-200 md:flex">
          <li className="cursor-pointer transition-all duration-300 hover:text-emerald-400">
            Home
          </li>

          <li className="cursor-pointer transition-all duration-300 hover:text-emerald-400">
            Products
          </li>

          <li className="cursor-pointer transition-all duration-300 hover:text-emerald-400">
            About
          </li>

          <li className="cursor-pointer transition-all duration-300 hover:text-emerald-400">
            Contact
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="text-3xl text-slate-200 md:hidden">
          ☰
        </button>
      </div>
    </nav>
  );
}