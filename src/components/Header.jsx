import React from "react";
import { FaSearch, FaRegUser, FaRegHeart, FaShoppingBag } from "react-icons/fa";
import logo from "../assets/Logo.png";

const navItems = [
  "CLOTHING",
  "ACCESSORIES",
  "HOME DECOR",
  "ARTS & CRAFTS",
  "BESTSELLERS",
  "OFFERS",
];

function Header() {
  return (
    <header className="w-full bg-white">
      <div className="mx-auto flex w-full flex-col gap-4 px-4 py-3 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-center gap-3 lg:justify-start">
            <img src={logo} alt="DG Logo" className="h-14 w-auto object-contain sm:h-16 lg:h-20" />
            <div className="text-center lg:text-left">
              <h1 className="text-2xl font-bold tracking-wide text-[#4b1d67] sm:text-3xl lg:text-4xl">
                DG HERITAGE
              </h1>
              <p className="text-xs text-gray-600 sm:text-sm">100% Natural Products</p>
            </div>
          </div>

          <div className="relative w-full lg:max-w-[620px]">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full rounded-md border border-gray-300 bg-white py-3 pl-4 pr-16 text-sm outline-none focus:border-[#4b1d67]"
            />
            <button className="absolute right-0 top-0 flex h-full items-center justify-center rounded-r-md bg-[#4b1d67] px-5 text-white">
              <FaSearch />
            </button>
          </div>

          <div className="flex items-center justify-center gap-4 text-[#4b1d67] lg:justify-end">
            <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-100">
              <FaRegUser size={18} />
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-100">
              <FaRegHeart size={18} />
            </button>

            <div className="flex items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white">
              <FaShoppingBag size={18} />
              <span>0</span>
              <span>₹0.00</span>
            </div>
          </div>
        </div>

        <nav className="flex items-center gap-4 overflow-x-auto border-y border-[#d9c98a] py-3">
          <div className="flex shrink-0 items-center gap-2 whitespace-nowrap pr-4 font-semibold text-[#a68a2c]">
            <span>☰</span>
            <span>Top Categories</span>
          </div>

          <div className="flex items-center gap-6 whitespace-nowrap">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm font-medium tracking-wide text-[#a68a2c] transition hover:text-[#4b1d67]"
              >
                {item}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;