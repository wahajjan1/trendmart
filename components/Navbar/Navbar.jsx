"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
} from "lucide-react";

import useCart from "@/context/useCart";

export default function Navbar() {
  const pathname = usePathname();
   const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

useEffect(() => {
  document.body.style.overflow = menuOpen ? "hidden" : "auto";

  return () => {
    document.body.style.overflow = "auto";
  };
}, [menuOpen]);

 

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-700/80 bg-slate-950/90 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.10)]">

      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}

        <Link
          href="/"
          className="select-none text-3xl font-extrabold tracking-tight lg:text-[34px]"
        >
          <span className="text-white">Trend</span>
          <span className="text-emerald-500">Mart</span>
        </Link>

        {/* Desktop Navigation */}

        <ul className="hidden items-center gap-12 text-base font-medium lg:flex">

          {/* Home */}

          <li>
            <Link
              href="/"
              className={`relative font-semibold transition-colors duration-300 ${
                pathname === "/"
                  ? "text-emerald-400 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-emerald-500"
                  : "text-slate-300 hover:text-emerald-400"
              }`}
            >
              Home
            </Link>
          </li>

          {/* Shop */}

          <li>
            <Link
              href="/shop"
              className={`relative font-semibold transition-colors duration-300 ${
                pathname === "/shop"
                  ? "text-emerald-400 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-emerald-500"
                  : "text-slate-300 hover:text-emerald-400"
              }`}
            >
              Shop
            </Link>
          </li>

          {/* Categories */}

          <li>
            <Link
              href="/#featured-categories"
              scroll={true}
              className="text-slate-300 transition-all duration-300 hover:text-emerald-400"
            >
              Categories
            </Link>
          </li>

          {/* Best Seller */}

          <li>
            <Link
              href="/#best-sellers"
              scroll={true}
              className="text-slate-300 transition-all duration-300 hover:text-emerald-400"
            >
              Best Seller
            </Link>
          </li>

          {/* Contact */}

          <li>
  <Link
    href="/contact"
    className={`relative font-semibold transition-colors duration-300 ${
      pathname === "/contact"
        ? "text-emerald-400 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-emerald-500"
        : "text-slate-300 hover:text-emerald-400"
    }`}
  >
    Contact
  </Link>
</li>

        </ul>

        {/* Right Side */}

        <div className="flex items-center gap-3">

          <div className="hidden items-center gap-3 lg:flex">

            {/* Search */}

            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition-all duration-300 hover:bg-emerald-500 hover:text-white hover:shadow-[0_8px_25px_rgba(16,185,129,0.25)]">

              <Search size={18} />

            </button>

            {/* Wishlist */}

            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition-all duration-300 hover:bg-emerald-500 hover:text-white hover:shadow-[0_8px_25px_rgba(16,185,129,0.25)]">

              <Heart size={18} />

            </button>

            {/* Cart */}

            <Link
              href="/cart"
              className={`relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 ${
                pathname === "/cart"
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-emerald-500 hover:text-white hover:shadow-[0_8px_25px_rgba(16,185,129,0.25)]"
              }`}
            >
              <ShoppingCart size={18} />

              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                  {totalItems}
                </span>
              )}

            </Link>

            {/* Login */}

            <Link
              href="/login"
              className={`flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold transition-all duration-300 ${
                pathname === "/login"
                  ? "bg-emerald-600 text-white"
                  : "bg-emerald-500 text-white hover:bg-emerald-600 hover:shadow-[0_10px_30px_rgba(16,185,129,0.30)]"
              }`}
            >

              <User size={17} />

              Sign In

            </Link>

          </div>

          {/* Mobile Menu */}

  <button
  onClick={() => setMenuOpen(!menuOpen)}
  className="rounded-lg p-2 text-slate-200 transition hover:bg-slate-800 lg:hidden"
>

  <Menu size={28} />

</button>

        </div>

      </div>

      {menuOpen && (

<div
className="fixed inset-0 z-[999] bg-black/50 backdrop-blur-sm lg:hidden"
onClick={() => setMenuOpen(false)}
>

<div
className="absolute right-0 top-0 flex h-full w-80 max-w-[85%] flex-col bg-slate-950 shadow-2xl"
onClick={(e)=>e.stopPropagation()}
>

<div className="flex items-center justify-between border-b border-slate-800 p-6">

<h2 className="text-3xl font-black">

<span className="text-white">

Trend

</span>

<span className="text-emerald-500">

Mart

</span>

</h2>

<button

onClick={()=>setMenuOpen(false)}

className="rounded-lg p-2 text-white hover:bg-slate-800"

>

<X size={28}/>

</button>

</div>

<div className="flex flex-col p-6">

<Link
href="/"
onClick={()=>setMenuOpen(false)}
className="mb-6 text-lg font-semibold text-slate-300 hover:text-emerald-400"
>

Home

</Link>

<Link
href="/shop"
onClick={()=>setMenuOpen(false)}
className="mb-6 text-lg font-semibold text-slate-300 hover:text-emerald-400"
>

Shop

</Link>

<Link
href="/#featured-categories"
onClick={()=>setMenuOpen(false)}
className="mb-6 text-lg font-semibold text-slate-300 hover:text-emerald-400"
>

Categories

</Link>

<Link
href="/#best-sellers"
onClick={()=>setMenuOpen(false)}
className="mb-6 text-lg font-semibold text-slate-300 hover:text-emerald-400"
>

Best Seller

</Link>

<Link
href="/contact"
onClick={()=>setMenuOpen(false)}
className="mb-6 text-lg font-semibold text-slate-300 hover:text-emerald-400"
>

Contact

</Link>

</div>

<div className="mt-auto border-t border-slate-800 p-6">

<Link

href="/cart"

onClick={()=>setMenuOpen(false)}

className="mb-4 flex items-center justify-between rounded-xl bg-slate-800 px-5 py-4 text-white"

>

<div className="flex items-center gap-3">

<ShoppingCart size={20}/>

Cart

</div>

{totalItems>0&&(

<span className="rounded-full bg-red-500 px-2 py-1 text-xs">

{totalItems}

</span>

)}

</Link>

<Link

href="/login"

onClick={()=>setMenuOpen(false)}

className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-4 font-semibold text-white hover:bg-emerald-600"

>

<User size={18}/>

Sign In

</Link>

</div>

</div>

</div>

)}

    </nav>
  );
}