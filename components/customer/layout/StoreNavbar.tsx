"use client";

import React, { useEffect, useRef, useState } from "react";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { BrandLogo } from "@/components/shared/BrandLogo";
import { useStorefrontStore } from "@/store/storefrontStore";
import type { CategoryFilter } from "@/types/product";

const NAV_LINKS = [
  { label: "Home", href: "/customer" },
  { label: "New Arrivals", href: "/customer/new-arrivals" },
  { label: "Collections", href: "/customer/collections" },
  { label: "Lookbook", href: "/customer/lookbook" },
  { label: "Our Story", href: "/customer/our-story" },
];

export function StoreNavbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const categories = useStorefrontStore((s) => s.categories);
  const appSettings = useStorefrontStore((s) => s.appSettings);
  const customerUser = useStorefrontStore((s) => s.customerUser);
  const searchQuery = useStorefrontStore((s) => s.searchQuery);
  const setSearchQuery = useStorefrontStore((s) => s.setSearchQuery);
  const setActiveCategory = useStorefrontStore((s) => s.setActiveCategory);
  const currency = useStorefrontStore((s) => s.currency);
  const toggleCurrency = useStorefrontStore((s) => s.toggleCurrency);
  const wishlistIds = useStorefrontStore((s) => s.wishlistIds);
  const cart = useStorefrontStore((s) => s.cart);
  const openCart = useStorefrontStore((s) => s.openCart);
  const openWishlist = useStorefrontStore((s) => s.openWishlist);

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleToggleSearch = () => {
    const next = !isSearchOpen;

    setIsSearchOpen(next);

    if (next) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  };

  const handleCloseSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim() && pathname !== "/customer/new-arrivals") {
      router.push("/customer/new-arrivals");
    }
  };

  const handleCategoryRoute = (category: CategoryFilter) => {
    setActiveCategory(category);
    setIsDrawerOpen(false);
    router.push(
      category === "All"
        ? "/customer/new-arrivals"
        : `/customer/new-arrivals?category=${encodeURIComponent(category)}`
    );
  };

  const showChristmasBanner =
    appSettings.christmasThemeEnabled && appSettings.showHolidayBanner;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 backdrop-blur-md border-b border-burgundy/10 ${
          isScrolled
            ? "bg-blush-100/95 shadow-sm"
            : "bg-blush-100/80"
        }`}
      >
        {showChristmasBanner && (
          <div className="bg-burgundy text-blush-100 text-center py-1.5 px-3 text-[10px] sm:text-[11px] tracking-[0.18em] uppercase font-light border-b border-blush-400/20">
            <span className="text-[#E6C88A] mr-1.5">&#10052;</span>
            {appSettings.holidayBannerText}
            <span className="text-[#E6C88A] ml-1.5">&#10052;</span>
          </div>
        )}

        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between transition-all duration-500 ${
            isScrolled ? "py-2 sm:py-2.5" : "py-2.5 sm:py-4"
          }`}
        >
          {/* Left: Mobile/Tablet Menu Button & Desktop Nav Links */}
          <div className="flex items-center space-x-8 flex-1">
            <button
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Open Navigation Menu"
              className="lg:hidden p-2 -ml-2 rounded-full text-burgundy hover:bg-burgundy/5 active:scale-95 transition"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h12M4 17h16"
                />
              </svg>
            </button>

            <nav className="hidden lg:flex items-center space-x-7 text-xs uppercase tracking-[0.18em] font-medium text-burgundy">
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-link ${isActive ? "font-semibold" : ""}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center: Custom Oleeviya Responsive SVG Logo */}
          <Link
            href="/customer"
            className="flex flex-col items-center group shrink-0"
          >
            <BrandLogo variant="navbar" />
          </Link>

          {/* Right: Currency, Search, Wishlist, Bag */}
          <div className="flex items-center justify-end space-x-1 sm:space-x-3 flex-1">
            <button
              onClick={toggleCurrency}
              aria-label="Toggle Currency"
              className="hidden sm:inline-flex text-[10px] uppercase tracking-[0.18em] font-semibold text-burgundy px-2.5 py-1.5 rounded-full bg-blush-50/80 border border-burgundy/15 hover:border-burgundy/40 transition"
            >
              {currency === "USD" ? "USD $" : "LKR Rs"}
            </button>

            <button
              onClick={handleToggleSearch}
              aria-label="Search Products"
              className="p-2 sm:p-2.5 rounded-full text-burgundy hover:bg-burgundy/5 active:scale-95 transition"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
              </svg>
            </button>

            <button
              onClick={openWishlist}
              aria-label="View Saved Wishlist"
              className="relative p-2 sm:p-2.5 rounded-full text-burgundy hover:bg-burgundy/5 active:scale-95 transition"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 20.5s-7.5-4.8-9.3-9.2C1.2 7.7 3.8 4.5 7.3 4.5c2 0 3.7 1 4.7 2.5 1-1.5 2.7-2.5 4.7-2.5 3.5 0 6.1 3.2 4.6 6.8-1.8 4.4-9.3 9.2-9.3 9.2z"
                />
              </svg>
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-blush-400 text-white text-[10px] font-semibold flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <Link
              href={customerUser ? "/customer/orders" : "/customer/account"}
              aria-label={
                customerUser ? "My Orders & Account" : "Account & Order Tracking"
              }
              className="relative p-2 sm:p-2.5 rounded-full text-burgundy hover:bg-burgundy/5 active:scale-95 transition"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="8" r="4" />
                <path
                  strokeLinecap="round"
                  d="M5 20a7 7 0 0114 0"
                />
              </svg>
              {customerUser && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-burgundy" />
              )}
            </Link>

            <button
              onClick={openCart}
              aria-label="Open Shopping Bag"
              className="relative flex items-center space-x-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full bg-burgundy/5 hover:bg-burgundy hover:text-blush-100 text-burgundy active:scale-95 transition duration-300"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 8h12l1 12H5L6 8z"
                />
                <path strokeLinecap="round" d="M9 8V6a3 3 0 016 0v2" />
              </svg>
              <span className="text-xs font-semibold">{totalCartItems}</span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar Overlay */}
        {isSearchOpen && (
          <div className="border-t border-burgundy/10 bg-blush-50/95 backdrop-blur-lg">
            <div className="max-w-3xl mx-auto px-4 py-3 sm:py-4 flex items-center gap-3">
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 text-burgundy/60 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search silk dresses, linen sets, evening gowns..."
                className="w-full bg-transparent text-xs sm:text-sm text-burgundy placeholder-burgundy/45 focus:outline-none"
              />
              <button
                onClick={handleCloseSearch}
                className="text-[11px] sm:text-xs uppercase tracking-widest text-burgundy/70 hover:text-burgundy px-2 py-1"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Responsive Slide-Over Drawer Navigation */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setIsDrawerOpen(false)}
            className="absolute inset-0 bg-burgundy/35 backdrop-blur-sm"
          />
          <div className="relative w-80 max-w-[85vw] h-full bg-blush-100 p-7 sm:p-8 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div className="space-y-7">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-serif text-3xl text-burgundy">
                    Oleeviya
                  </span>
                  <p className="text-[8px] tracking-[0.35em] uppercase text-burgundy/75">
                    CLOTHING
                  </p>
                </div>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-2 rounded-full hover:bg-burgundy/10 text-burgundy"
                  aria-label="Close Navigation Menu"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="flex flex-col space-y-4 font-serif text-2xl text-burgundy">
                <Link
                  href="/customer"
                  onClick={() => setIsDrawerOpen(false)}
                  className="hover:italic transition"
                >
                  Boutique Home
                </Link>
                <button
                  onClick={() => handleCategoryRoute("All")}
                  className="text-left hover:italic transition"
                >
                  New Arrivals
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryRoute(cat.name)}
                    className="text-left hover:italic transition"
                  >
                    {cat.name}
                  </button>
                ))}
                <Link
                  href="/customer/collections"
                  onClick={() => setIsDrawerOpen(false)}
                  className="hover:italic transition"
                >
                  Curated Collections
                </Link>
                <Link
                  href="/customer/lookbook"
                  onClick={() => setIsDrawerOpen(false)}
                  className="hover:italic transition"
                >
                  Editorial Lookbook
                </Link>
                <Link
                  href="/customer/our-story"
                  onClick={() => setIsDrawerOpen(false)}
                  className="hover:italic transition"
                >
                  Our Story
                </Link>
                <Link
                  href="/customer/wishlist"
                  onClick={() => setIsDrawerOpen(false)}
                  className="hover:italic transition"
                >
                  Saved Wishlist ({wishlistIds.length})
                </Link>
                <Link
                  href="/customer/orders"
                  onClick={() => setIsDrawerOpen(false)}
                  className="hover:italic transition"
                >
                  Track My Order
                </Link>
                <Link
                  href="/customer/account"
                  onClick={() => setIsDrawerOpen(false)}
                  className="hover:italic transition"
                >
                  {customerUser
                    ? `Account (${customerUser.name})`
                    : "Account / Sign In"}
                </Link>
                <Link
                  href="/customer/bag"
                  onClick={() => setIsDrawerOpen(false)}
                  className="hover:italic transition"
                >
                  Shopping Bag ({totalCartItems})
                </Link>
              </nav>

              <div className="pt-4 border-t border-burgundy/15">
                <button
                  onClick={toggleCurrency}
                  className="w-full py-2.5 px-4 rounded-xl bg-blush-50 border border-burgundy/15 text-xs font-medium text-burgundy flex items-center justify-between"
                >
                  <span>Display Currency</span>
                  <span className="font-bold">
                    {currency === "USD" ? "USD ($)" : "LKR (Rs)"}
                  </span>
                </button>
              </div>
            </div>

            <div className="border-t border-burgundy/15 pt-5 mt-6">
              <p className="font-serif italic text-lg text-burgundy/85">
                &quot;Find your everyday elegance&quot;
              </p>
              <p className="text-[11px] text-burgundy/60 mt-1.5">
                Complimentary shipping on orders over $150
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
