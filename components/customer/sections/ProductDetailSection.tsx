"use client";

import React, { useEffect, useMemo, useState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { ChevronLeft, ChevronRight, Heart, Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";

import { SHIPPING_THRESHOLD_USD } from "@/data/products";
import {
  getFirstAvailableSize,
  getProductSizes,
  getProductStockMap,
  getStockStatus,
  getTotalStock,
} from "@/lib/stock";
import {
  formatProductPrice,
  formatRawAmount,
  useStorefrontStore,
} from "@/store/storefrontStore";
import type { PaymentMethod, ProductSize } from "@/types/product";
import { PaymentMethodSelector } from "../checkout/PaymentMethodSelector";
import { ProductCard } from "../products/ProductCard";

interface ProductDetailSectionProps {
  productId: number;
}

export function ProductDetailSection({ productId }: ProductDetailSectionProps) {
  const router = useRouter();

  const products = useStorefrontStore((s) => s.products);
  const product = products.find((p) => p.id === productId);

  const currency = useStorefrontStore((s) => s.currency);
  const wishlistIds = useStorefrontStore((s) => s.wishlistIds);
  const customerUser = useStorefrontStore((s) => s.customerUser);
  const toggleWishlist = useStorefrontStore((s) => s.toggleWishlist);
  const addToCart = useStorefrontStore((s) => s.addToCart);
  const openCart = useStorefrontStore((s) => s.openCart);
  const placeDirectOrder = useStorefrontStore((s) => s.placeDirectOrder);
  const showToast = useStorefrontStore((s) => s.showToast);

  const [selectedSize, setSelectedSize] = useState<ProductSize>("S");
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isOrderPanelOpen, setIsOrderPanelOpen] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("Cash on Delivery");
  const [bankSlipImage, setBankSlipImage] = useState("");

  useEffect(() => {
    setActiveImageIndex(0);
    const fallback = product ? getProductSizes(product)[0] : "S";

    setSelectedSize(
      (product && getFirstAvailableSize(product)) ?? fallback ?? "S"
    );
    setQuantity(1);
    setIsOrderPanelOpen(false);
  }, [productId, product]);

  useEffect(() => {
    if (customerUser) {
      setCustomerName((prev) => prev || customerUser.name);
      setCustomerEmail((prev) => prev || customerUser.email);
      setPhone((prev) => prev || customerUser.phone);
      setShippingAddress((prev) => prev || customerUser.address);
    }
  }, [customerUser]);

  const galleryList = useMemo(() => {
    if (!product) return [];

    const extraImages =
      product.galleryImages && product.galleryImages.length > 0
        ? product.galleryImages
        : product.image2 && product.image2 !== product.image1
          ? [product.image2]
          : [];

    return [product.image1, ...extraImages]
      .map((img) => img.trim())
      .filter(Boolean)
      .slice(0, 5);
  }, [product]);

  const descriptionImages = useMemo(() => {
    if (!product?.descriptionImages) return [];

    return product.descriptionImages.map((img) => img.trim()).filter(Boolean);
  }, [product]);

  const youMayAlsoLike = useMemo(() => {
    if (!product) return [];

    const sameCategory = products.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const otherCategories = products.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );

    return [...sameCategory, ...otherCategories].slice(0, 4);
  }, [product, products]);

  if (!product) {
    return (
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-28 bg-blush-50 min-h-[70vh]">
        <div className="max-w-xl mx-auto px-4 text-center space-y-4">
          <h1 className="font-serif text-4xl text-burgundy">
            Piece Not Found
          </h1>
          <p className="text-sm text-burgundy/75">
            This silhouette may no longer be in our current capsule.
          </p>
          <Link
            href="/customer/new-arrivals"
            className="inline-block px-7 py-3 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-[0.2em] font-medium"
          >
            Back to New Arrivals
          </Link>
        </div>
      </section>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);
  const itemSizes = getProductSizes(product);
  const stockMap = getProductStockMap(product);
  const totalStock = getTotalStock(product);
  const stockStatus = getStockStatus(totalStock);
  const activeSize = itemSizes.includes(selectedSize)
    ? selectedSize
    : (itemSizes[0] ?? selectedSize);
  const selectedSizeStock = stockMap[activeSize] ?? 0;
  const isSelectedSizeOut = selectedSizeStock <= 0;
  const isCompletelyOut = totalStock <= 0;
  const safeQuantity =
    selectedSizeStock > 0 ? Math.min(quantity, selectedSizeStock) : 1;
  const safeIndex =
    activeImageIndex < galleryList.length ? activeImageIndex : 0;
  const activeImage = galleryList[safeIndex] ?? product.image1;
  const orderTotalUSD = product.price * safeQuantity;

  const handlePrevImage = () => {
    setActiveImageIndex((prev) =>
      prev === 0 ? galleryList.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) =>
      prev === galleryList.length - 1 ? 0 : prev + 1
    );
  };

  const handleAddToBag = () => {
    if (isSelectedSizeOut || isCompletelyOut) {
      showToast("This size is currently out of stock");

      return;
    }

    for (let i = 0; i < safeQuantity; i += 1) {
      addToCart(product.id, activeSize);
    }

    openCart();
  };

  const handleDirectOrderSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSelectedSizeOut || isCompletelyOut) {
      showToast("This size is currently out of stock");

      return;
    }

    if (paymentMethod === "Online Bank Transfer" && !bankSlipImage) {
      showToast("Please upload your bank transfer slip before placing the order");

      return;
    }

    const newOrder = placeDirectOrder({
      customerName,
      customerEmail,
      phone,
      shippingAddress,
      paymentMethod,
      bankSlipImage,
      items: [{ ...product, size: activeSize, qty: safeQuantity }],
    });

    if (newOrder) {
      router.push(`/customer/orders?orderId=${encodeURIComponent(newOrder.id)}`);
    }
  };

  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 bg-blush-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-16 sm:space-y-24">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-burgundy/65">
          <Link href="/customer" className="hover:text-burgundy">
            Home
          </Link>
          <span>/</span>
          <Link href="/customer/new-arrivals" className="hover:text-burgundy">
            New Arrivals
          </Link>
          <span>/</span>
          <span className="text-burgundy truncate">{product.name}</span>
        </div>

        {/* Main Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Multi-Image Gallery (1 Main + Up to 4 Additional Photos) */}
          <div className="lg:col-span-6 space-y-3 sm:space-y-4">
            <div className="relative overflow-hidden rounded-3xl aspect-[3/4] bg-blush-200 shadow-lg group">
              <img
                src={activeImage}
                onError={(e) => {
                  e.currentTarget.src = `https://placehold.co/800x1060/EAD0C8/59121C?text=${encodeURIComponent(
                    product.name
                  )}`;
                }}
                alt={`${product.name} photo ${safeIndex + 1}`}
                className="w-full h-full object-cover transition-transform duration-500"
              />

              {galleryList.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous product photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-blush-50/85 backdrop-blur-md text-burgundy flex items-center justify-center shadow-md hover:bg-burgundy hover:text-blush-100 transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next product photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-blush-50/85 backdrop-blur-md text-burgundy flex items-center justify-center shadow-md hover:bg-burgundy hover:text-blush-100 transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-3.5 right-3.5 px-3 py-1 rounded-full bg-blush-50/90 backdrop-blur-md text-[11px] font-medium text-burgundy shadow-sm">
                    {safeIndex + 1} / {galleryList.length}
                  </span>
                </>
              )}
            </div>

            {/* Thumbnail Strip (Main + 4 Gallery Images) */}
            {galleryList.length > 1 && (
              <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
                {galleryList.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative overflow-hidden rounded-xl sm:rounded-2xl aspect-[3/4] border-2 transition ${
                      safeIndex === idx
                        ? "border-burgundy shadow-sm"
                        : "border-transparent opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/300x400/EAD0C8/59121C?text=Photo";
                      }}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    {idx === 0 && (
                      <span className="absolute bottom-1 left-1 right-1 text-center rounded bg-burgundy/80 text-blush-100 text-[8px] uppercase tracking-wider py-0.5">
                        Main
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info, Place Order & Actions */}
          <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-28">
            <div>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-blush-400 font-semibold">
                {product.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl text-burgundy mt-1">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <p className="font-serif text-2xl sm:text-3xl text-burgundy/90">
                  {formatProductPrice(product, currency)}
                </p>
                <span
                  className={`px-3 py-1 rounded-full text-[11px] uppercase tracking-wider font-semibold border ${
                    isCompletelyOut
                      ? "bg-red-50 text-red-800 border-red-200"
                      : stockStatus === "low_stock"
                        ? "bg-amber-50 text-amber-800 border-amber-200"
                        : "bg-emerald-50 text-emerald-800 border-emerald-200"
                  }`}
                >
                  {isCompletelyOut
                    ? "Out of Stock"
                    : stockStatus === "low_stock"
                      ? `Low Stock • Only ${totalStock} left`
                      : `In Stock • ${totalStock} available`}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-burgundy/80 leading-relaxed font-light">
              {product.description}
            </p>

            <div className="p-4 rounded-2xl bg-blush-100/70 border border-burgundy/10 text-xs text-burgundy/80 space-y-1">
              <p>
                <strong className="font-medium text-burgundy">
                  Fabric Composition:
                </strong>{" "}
                {product.fabric}
              </p>
              <p>
                <strong className="font-medium text-burgundy">
                  Complimentary Care:
                </strong>{" "}
                Wrapped in signature blush silk tissue with gift ribbon.
              </p>
            </div>

            {/* Size & Quantity Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <div className="sm:col-span-8 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest font-medium text-burgundy">
                    Select Size
                  </span>
                  <span
                    className={`text-[11px] font-medium ${
                      isSelectedSizeOut ? "text-red-700" : "text-burgundy/70"
                    }`}
                  >
                    {isSelectedSizeOut
                      ? `Size ${activeSize}: Out of stock`
                      : `Size ${activeSize}: ${selectedSizeStock} in stock`}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {itemSizes.map((size) => {
                    const sizeQty = stockMap[size] ?? 0;
                    const sizeOut = sizeQty <= 0;

                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={sizeOut}
                        onClick={() => {
                          setSelectedSize(size);
                          setQuantity(1);
                        }}
                        className={`px-3.5 py-2 sm:py-1.5 min-w-[54px] rounded-xl sm:rounded-2xl text-xs font-semibold border transition flex flex-col items-center leading-tight ${
                          sizeOut
                            ? "bg-burgundy/5 border-burgundy/10 text-burgundy/35 cursor-not-allowed"
                            : activeSize === size
                              ? "bg-burgundy text-blush-100 border-burgundy"
                              : "border-burgundy/25 text-burgundy hover:border-burgundy"
                        }`}
                      >
                        <span className={sizeOut ? "line-through" : ""}>
                          {size}
                        </span>
                        <span className="text-[9px] font-normal opacity-75">
                          {sizeOut ? "Out" : `${sizeQty}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sm:col-span-4 space-y-2.5">
                <span className="text-xs uppercase tracking-widest font-medium text-burgundy block">
                  Quantity
                </span>
                <div className="inline-flex w-full sm:w-auto items-center justify-between border border-burgundy/25 rounded-full px-3 h-11 sm:h-12 bg-blush-100/40">
                  <button
                    type="button"
                    disabled={isSelectedSizeOut || safeQuantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-1 text-burgundy hover:opacity-70 disabled:opacity-40"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-sm font-semibold text-burgundy">
                    {isSelectedSizeOut ? 0 : safeQuantity}
                  </span>
                  <button
                    type="button"
                    disabled={
                      isSelectedSizeOut || safeQuantity >= selectedSizeStock
                    }
                    onClick={() =>
                      setQuantity((q) =>
                        Math.min(selectedSizeStock, q + 1)
                      )
                    }
                    aria-label="Increase quantity"
                    className="p-1 text-burgundy hover:opacity-70 disabled:opacity-40"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  disabled={isCompletelyOut || isSelectedSizeOut}
                  onClick={() => setIsOrderPanelOpen((prev) => !prev)}
                  className="btn-liquid-dark flex-1 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-medium shadow-lg shadow-burgundy/15 disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {isCompletelyOut || isSelectedSizeOut
                      ? "Out of Stock"
                      : isOrderPanelOpen
                        ? "Hide Order Form"
                        : `Place Order Now • ${formatRawAmount(orderTotalUSD, currency)}`}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={isCompletelyOut || isSelectedSizeOut}
                  onClick={handleAddToBag}
                  className="px-6 py-4 rounded-full border border-burgundy text-xs uppercase tracking-[0.2em] font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 disabled:opacity-40 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="w-full py-3 rounded-full border border-burgundy/20 text-xs uppercase tracking-[0.2em] font-medium text-burgundy hover:bg-blush-100 transition flex items-center justify-center gap-2"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? "fill-burgundy text-burgundy" : ""
                  }`}
                />
                <span>
                  {isWishlisted ? "Saved in Wishlist" : "Save to Wishlist"}
                </span>
              </button>
            </div>

            {/* Direct Place Order Form */}
            {isOrderPanelOpen && (
              <form
                onSubmit={handleDirectOrderSubmit}
                className="p-5 sm:p-6 rounded-3xl bg-blush-100 border border-burgundy/15 space-y-4 shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-burgundy/10 pb-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-blush-400 font-semibold">
                      Express Boutique Checkout
                    </span>
                    <h2 className="font-serif text-2xl text-burgundy">
                      Place Your Order
                    </h2>
                  </div>
                  <div className="text-right text-xs text-burgundy/75">
                    <p className="font-semibold text-burgundy">
                      Size {activeSize} &bull; Qty {safeQuantity}
                    </p>
                    <p>{formatRawAmount(orderTotalUSD, currency)}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Amaya Perera"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                      Email (For Tracking)
                    </label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 77 482 1903"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                    Delivery Address
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="42 Ward Place, Cinnamon Gardens, Colombo 07"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                  />
                </div>

                <PaymentMethodSelector
                  paymentMethod={paymentMethod}
                  onPaymentMethodChange={setPaymentMethod}
                  bankSlipImage={bankSlipImage}
                  onBankSlipChange={setBankSlipImage}
                />

                <div className="pt-2 space-y-1.5 border-t border-burgundy/10 text-xs text-burgundy/75">
                  <div className="flex items-center justify-between">
                    <span>Express Shipping</span>
                    <span className="font-medium text-burgundy">
                      {orderTotalUSD >= SHIPPING_THRESHOLD_USD
                        ? "Complimentary"
                        : "Standard Rate"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm pt-1">
                    <span className="uppercase tracking-widest text-xs text-burgundy">
                      Total Payable
                    </span>
                    <span className="font-serif text-2xl font-semibold text-burgundy">
                      {formatRawAmount(orderTotalUSD, currency)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-liquid-dark w-full py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-semibold shadow-md"
                >
                  Confirm &amp; Place Order
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Product Description & Optional Description Images */}
        <div className="pt-10 border-t border-burgundy/10 space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-[10px] uppercase tracking-[0.26em] text-blush-400 font-semibold">
              Atelier Notes &amp; Details
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-burgundy">
              Craftsmanship &amp; Silhouette
            </h2>
            <p className="text-sm sm:text-base text-burgundy/80 leading-relaxed font-light">
              {product.description} Tailored in small batches from{" "}
              <strong className="font-medium text-burgundy">
                {product.fabric}
              </strong>
              , designed to drape effortlessly from sunlit gatherings to
              evening soirées.
            </p>
          </div>

          {descriptionImages.length > 0 && (
            <div
              className={`grid gap-5 ${
                descriptionImages.length === 1
                  ? "grid-cols-1 max-w-2xl"
                  : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {descriptionImages.map((imgUrl, idx) => (
                <div
                  key={`${imgUrl}-${idx}`}
                  className="overflow-hidden rounded-3xl aspect-[4/3] bg-blush-200/70 border border-burgundy/10 shadow-sm"
                >
                  <img
                    src={imgUrl}
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/900x675/EAD0C8/59121C?text=Detail+View";
                    }}
                    alt={`${product.name} editorial detail ${idx + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* You May Also Like Section */}
        {youMayAlsoLike.length > 0 && (
          <div className="pt-10 border-t border-burgundy/10 space-y-8">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-blush-400 font-semibold">
                  Curated For You
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-burgundy mt-1">
                  You May Also Like
                </h2>
              </div>
              <Link
                href="/customer/new-arrivals"
                className="text-xs uppercase tracking-widest text-burgundy/75 hover:text-burgundy underline"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-7">
              {youMayAlsoLike.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
