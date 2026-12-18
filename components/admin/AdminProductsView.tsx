"use client";

import React, { useState } from "react";

import Link from "next/link";

import { ExternalLink, ImagePlus, Pencil, Plus, Search, Trash2, Upload, X } from "lucide-react";

import { LKR_EXCHANGE_RATE } from "@/data/products";
import { readFileAsOptimizedDataUrl } from "@/lib/imageUpload";
import {
  DEFAULT_PRODUCT_SIZES,
  DEFAULT_SIZE_STOCK,
  PRESET_SIZES,
  getProductSizes,
  getProductStockMap,
  getStockStatus,
  getTotalStock,
} from "@/lib/stock";
import { useStorefrontStore } from "@/store/storefrontStore";

import type { Product, ProductSize, SizeStock } from "@/types/product";

const GALLERY_SLOT_COUNT = 4;

const DEFAULT_MAIN_IMAGE =
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85";

function normalizeFourSlots(images?: string[], fallbackSecond?: string): string[] {
  const source =
    images && images.length > 0
      ? images
      : fallbackSecond
        ? [fallbackSecond]
        : [];

  return Array.from({ length: GALLERY_SLOT_COUNT }, (_, idx) => source[idx] ?? "");
}

export function AdminProductsView() {
  const products = useStorefrontStore((s) => s.products);
  const categories = useStorefrontStore((s) => s.categories);
  const addProduct = useStorefrontStore((s) => s.addProduct);
  const updateProduct = useStorefrontStore((s) => s.updateProduct);
  const deleteProduct = useStorefrontStore((s) => s.deleteProduct);
  const showToast = useStorefrontStore((s) => s.showToast);

  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [name, setName] = useState("");
  const [category, setCategory] = useState(categories[0]?.name ?? "Dresses");
  const [price, setPrice] = useState("180");
  const [fabric, setFabric] = useState("");
  const [description, setDescription] = useState("");
  const [mainImage, setMainImage] = useState("");
  const [galleryImages, setGalleryImages] = useState<string[]>([
    "",
    "",
    "",
    "",
  ]);
  const [descriptionImages, setDescriptionImages] = useState<string[]>([]);
  const [sizes, setSizes] = useState<ProductSize[]>([...DEFAULT_PRODUCT_SIZES]);
  const [stockBySize, setStockBySize] = useState<SizeStock>({
    ...DEFAULT_SIZE_STOCK,
  });
  const [newSizeLabel, setNewSizeLabel] = useState("");
  const [newSizeQty, setNewSizeQty] = useState("5");

  const filteredProducts = products.filter((p) => {
    const matchCat = filterCat === "All" || p.category === filterCat;
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());

    return matchCat && matchSearch;
  });

  const openCreateModal = () => {
    setEditingProduct(null);
    setName("");
    setCategory(categories[0]?.name ?? "Dresses");
    setPrice("180");
    setFabric("100% Mulberry Silk");
    setDescription("");
    setMainImage(DEFAULT_MAIN_IMAGE);
    setGalleryImages(["", "", "", ""]);
    setDescriptionImages([]);
    setSizes([...DEFAULT_PRODUCT_SIZES]);
    setStockBySize({ ...DEFAULT_SIZE_STOCK });
    setNewSizeLabel("");
    setNewSizeQty("5");
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setCategory(product.category);
    setPrice(String(product.price));
    setFabric(product.fabric);
    setDescription(product.description);
    setMainImage(product.image1);
    setGalleryImages(
      normalizeFourSlots(
        product.galleryImages,
        product.image2 !== product.image1 ? product.image2 : undefined
      )
    );
    setDescriptionImages(product.descriptionImages ?? []);
    setSizes(getProductSizes(product));
    setStockBySize(getProductStockMap(product));
    setNewSizeLabel("");
    setNewSizeQty("5");
    setIsModalOpen(true);
  };

  const handleAddSize = (label: string, initialQty = 5) => {
    const clean = label.trim();

    if (!clean) return;

    if (sizes.some((s) => s.toLowerCase() === clean.toLowerCase())) {
      showToast(`Size "${clean}" is already added to this item`);

      return;
    }

    setSizes((prev) => [...prev, clean]);
    setStockBySize((prev) => ({
      ...prev,
      [clean]: Math.max(0, Number(initialQty) || 0),
    }));
    setNewSizeLabel("");
  };

  const handleRemoveSize = (label: string) => {
    if (sizes.length <= 1) {
      showToast("Each product must have at least one size");

      return;
    }

    setSizes((prev) => prev.filter((s) => s !== label));
    setStockBySize((prev) => {
      const next = { ...prev };

      delete next[label];

      return next;
    });
  };

  const handleGallerySlotChange = (index: number, value: string) => {
    setGalleryImages((prev) =>
      prev.map((img, i) => (i === index ? value : img))
    );
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      const optimized = await readFileAsOptimizedDataUrl(file);

      onResult(optimized);
      showToast("Image uploaded to product draft");
    } catch {
      showToast("Could not read selected image file");
    } finally {
      e.target.value = "";
    }
  };

  const handleAddDescriptionImageSlot = () => {
    setDescriptionImages((prev) => [...prev, ""]);
  };

  const handleDescriptionImageChange = (index: number, value: string) => {
    setDescriptionImages((prev) =>
      prev.map((img, i) => (i === index ? value : img))
    );
  };

  const handleRemoveDescriptionImage = (index: number) => {
    setDescriptionImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const numericPrice = Math.max(1, Number(price) || 150);
    const priceLKR = Math.round(numericPrice * LKR_EXCHANGE_RATE);

    if (!name.trim()) return;

    const cleanMain =
      mainImage.trim() || editingProduct?.image1 || DEFAULT_MAIN_IMAGE;
    const cleanGallery = galleryImages
      .map((url) => url.trim())
      .filter(Boolean)
      .slice(0, GALLERY_SLOT_COUNT);
    const cleanDescImages = descriptionImages
      .map((url) => url.trim())
      .filter(Boolean);
    const hoverImage = cleanGallery[0] || cleanMain;
    const cleanSizes = sizes.length > 0 ? sizes : [...DEFAULT_PRODUCT_SIZES];
    const cleanStock: SizeStock = {};

    for (const sz of cleanSizes) {
      cleanStock[sz] = Math.max(0, Number(stockBySize[sz]) || 0);
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: name.trim(),
        category,
        price: numericPrice,
        priceLKR,
        fabric: fabric.trim() || "Natural Blend",
        description: description.trim(),
        image1: cleanMain,
        image2: hoverImage,
        galleryImages: cleanGallery,
        descriptionImages: cleanDescImages,
        sizes: cleanSizes,
        stockBySize: cleanStock,
      });
      showToast(`Updated "${name.trim()}"`);
    } else {
      addProduct({
        name: name.trim(),
        category,
        price: numericPrice,
        priceLKR,
        fabric: fabric.trim() || "100% Mulberry Silk",
        description:
          description.trim() ||
          "Thoughtfully tailored in limited runs for effortless elegance.",
        image1: cleanMain,
        image2: hoverImage,
        galleryImages: cleanGallery,
        descriptionImages: cleanDescImages,
        sizes: cleanSizes,
        stockBySize: cleanStock,
      });
      showToast(`Added "${name.trim()}" to catalog`);
    }

    setIsModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.26em] text-blush-400 font-semibold">
            Boutique Catalog
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-burgundy mt-1">
            Product Management
          </h1>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-[0.18em] font-medium hover:bg-burgundy-dark transition shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-burgundy/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-blush-100/70 border border-burgundy/15 text-sm text-burgundy placeholder-burgundy/45 focus:outline-none focus:border-burgundy"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
          {["All", ...categories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs uppercase tracking-widest font-medium transition ${
                filterCat === cat
                  ? "bg-burgundy text-blush-100"
                  : "bg-blush-100/70 text-burgundy border border-burgundy/15"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredProducts.map((product) => {
          const galleryCount =
            product.galleryImages?.filter(Boolean).length ??
            (product.image2 && product.image2 !== product.image1 ? 1 : 0);
          const descPhotoCount =
            product.descriptionImages?.filter(Boolean).length ?? 0;
          const totalStock = getTotalStock(product);
          const stockStatus = getStockStatus(totalStock);
          const itemSizes = getProductSizes(product);

          return (
            <div
              key={product.id}
              className="rounded-2xl overflow-hidden bg-blush-100/60 border border-burgundy/10 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/5] bg-blush-200 overflow-hidden relative">
                  <img
                    src={product.image1}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-blush-50/90 text-[10px] font-semibold uppercase tracking-wider text-burgundy">
                    {product.category}
                  </span>
                  <span
                    className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                      stockStatus === "out_of_stock"
                        ? "bg-red-600 text-white"
                        : stockStatus === "low_stock"
                          ? "bg-amber-500 text-white"
                          : "bg-blush-50/90 text-burgundy"
                    }`}
                  >
                    {stockStatus === "out_of_stock"
                      ? "Out of Stock"
                      : `${totalStock} in stock`}
                  </span>
                  <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-burgundy/85 text-blush-100 text-[10px] font-medium">
                    1 Main + {galleryCount} Gallery
                    {descPhotoCount > 0 ? ` • ${descPhotoCount} Desc` : ""}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <h2 className="font-serif text-xl text-burgundy leading-tight">
                    {product.name}
                  </h2>
                  <p className="font-serif text-base font-semibold text-burgundy">
                    ${product.price}{" "}
                    <span className="text-xs font-sans font-normal text-burgundy/65">
                      (LKR {product.priceLKR.toLocaleString()})
                    </span>
                  </p>
                  <p className="text-[11px] text-burgundy/65 truncate">
                    {product.fabric}
                  </p>
                  <p className="text-[10px] text-burgundy/60 truncate">
                    Sizes: {itemSizes.join(", ")}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 flex items-center justify-between gap-2 border-t border-burgundy/10">
                <Link
                  href={`/customer/products/${product.id}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-burgundy/75 hover:text-burgundy underline"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>View</span>
                </Link>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEditModal(product)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-blush-50 border border-burgundy/15 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => {
                      deleteProduct(product.id);
                      showToast(`Removed "${product.name}"`);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-blush-50 border border-burgundy/15 text-xs font-medium text-burgundy/80 hover:bg-burgundy hover:text-blush-100 transition"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            onClick={() => setIsModalOpen(false)}
            className="absolute inset-0 bg-burgundy/40 backdrop-blur-sm"
          />
          <form
            onSubmit={handleSubmit}
            className="relative z-10 w-full sm:max-w-2xl bg-blush-50 rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border border-burgundy/15 space-y-5 max-h-[92dvh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl text-burgundy">
                {editingProduct ? "Edit Product" : "Add New Product"}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-full hover:bg-burgundy/10 text-burgundy"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Basic Product Details */}
            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Product Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Seraphina Silk Slip"
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                  Price (USD)
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Fabric Composition
              </label>
              <input
                type="text"
                value={fabric}
                onChange={(e) => setFabric(e.target.value)}
                placeholder="100% Mulberry Silk"
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            {/* Custom Sizes & Stock for This Item */}
            <div className="p-4 rounded-2xl bg-blush-100/60 border border-burgundy/15 space-y-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-blush-400 font-semibold">
                  Item Variants
                </span>
                <h3 className="font-serif text-xl text-burgundy">
                  Sizes &amp; Stock for This Item
                </h3>
                <p className="text-[11px] text-burgundy/65">
                  Add custom sizes (e.g. XS, S, M, L, XL, Free Size, UK 10) and
                  set each size&apos;s stock count.
                </p>
              </div>

              {/* Active Sizes Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {sizes.map((sz) => (
                  <div
                    key={sz}
                    className="p-2.5 rounded-xl bg-blush-50 border border-burgundy/15 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-semibold text-burgundy truncate">
                        {sz}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSize(sz)}
                        aria-label={`Remove size ${sz}`}
                        className="p-0.5 rounded-full text-burgundy/55 hover:text-burgundy hover:bg-blush-100 transition"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      type="number"
                      min="0"
                      value={stockBySize[sz] ?? 0}
                      onChange={(e) =>
                        setStockBySize((prev) => ({
                          ...prev,
                          [sz]: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-blush-100/50 border border-burgundy/20 text-sm font-medium text-burgundy focus:outline-none focus:border-burgundy"
                    />
                  </div>
                ))}
              </div>

              {/* Add Custom Size Row */}
              <div className="pt-2 border-t border-burgundy/10 space-y-2">
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                  <input
                    type="text"
                    value={newSizeLabel}
                    onChange={(e) => setNewSizeLabel(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSize(newSizeLabel, Number(newSizeQty) || 0);
                      }
                    }}
                    placeholder="Add size (e.g. XL, Free Size, UK 10)"
                    className="flex-1 min-w-[140px] px-3 py-2 rounded-xl bg-blush-50 border border-burgundy/20 text-xs text-burgundy focus:outline-none focus:border-burgundy"
                  />
                  <input
                    type="number"
                    min="0"
                    value={newSizeQty}
                    onChange={(e) => setNewSizeQty(e.target.value)}
                    placeholder="Qty"
                    aria-label="Initial stock for new size"
                    className="w-20 px-3 py-2 rounded-xl bg-blush-50 border border-burgundy/20 text-xs text-burgundy focus:outline-none focus:border-burgundy"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      handleAddSize(newSizeLabel, Number(newSizeQty) || 0)
                    }
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-burgundy text-blush-100 text-xs uppercase tracking-wider font-medium hover:bg-burgundy-dark transition shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Size</span>
                  </button>
                </div>

                {/* Quick Preset Size Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-burgundy/60 mr-1">
                    Quick add:
                  </span>
                  {PRESET_SIZES.filter(
                    (preset) =>
                      !sizes.some(
                        (s) => s.toLowerCase() === preset.toLowerCase()
                      )
                  ).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() =>
                        handleAddSize(preset, Number(newSizeQty) || 5)
                      }
                      className="px-2.5 py-1 rounded-full bg-blush-50 border border-burgundy/20 text-[10px] font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 1 Main Image + 4 Gallery Images */}
            <div className="p-4 rounded-2xl bg-blush-100/60 border border-burgundy/15 space-y-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-blush-400 font-semibold">
                  Product Photos
                </span>
                <h3 className="font-serif text-xl text-burgundy">
                  1 Main Image &amp; 4 Gallery Images
                </h3>
              </div>

              {/* Main Image Slot */}
              <div className="p-3 rounded-xl bg-blush-50 border border-burgundy/15 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold uppercase tracking-widest text-burgundy">
                    Main Image (Required)
                  </label>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush-100 text-[11px] font-medium text-burgundy cursor-pointer hover:bg-burgundy hover:text-blush-100 transition">
                    <Upload className="w-3 h-3" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, setMainImage)}
                    />
                  </label>
                </div>

                <div className="flex items-center gap-3">
                  {mainImage ? (
                    <img
                      src={mainImage}
                      alt="Main preview"
                      className="w-12 h-16 rounded-lg object-cover bg-blush-200 shrink-0"
                    />
                  ) : null}
                  <input
                    type="text"
                    required
                    value={mainImage}
                    onChange={(e) => setMainImage(e.target.value)}
                    placeholder="https://... or upload an image"
                    className="w-full px-3 py-2 rounded-lg bg-blush-100/50 border border-burgundy/20 text-xs text-burgundy focus:outline-none focus:border-burgundy"
                  />
                </div>
              </div>

              {/* 4 Additional Gallery Slots */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {galleryImages.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-blush-50 border border-burgundy/10 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] uppercase tracking-widest font-semibold text-burgundy/80">
                        Gallery Image {idx + 1}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blush-100 text-[10px] font-medium text-burgundy cursor-pointer hover:bg-burgundy hover:text-blush-100 transition">
                          <Upload className="w-2.5 h-2.5" />
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileUpload(e, (url) =>
                                handleGallerySlotChange(idx, url)
                              )
                            }
                          />
                        </label>
                        {imgUrl && (
                          <button
                            type="button"
                            onClick={() => handleGallerySlotChange(idx, "")}
                            className="p-1 rounded-full text-burgundy/60 hover:text-burgundy"
                            aria-label={`Clear gallery image ${idx + 1}`}
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={`Gallery ${idx + 1}`}
                          className="w-10 h-12 rounded-lg object-cover bg-blush-200 shrink-0"
                        />
                      ) : null}
                      <input
                        type="text"
                        value={imgUrl}
                        onChange={(e) =>
                          handleGallerySlotChange(idx, e.target.value)
                        }
                        placeholder={`Gallery URL #${idx + 1} (optional)`}
                        className="w-full px-3 py-2 rounded-lg bg-blush-100/50 border border-burgundy/20 text-xs text-burgundy focus:outline-none focus:border-burgundy"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description + Optional Description Images */}
            <div className="p-4 rounded-2xl bg-blush-100/60 border border-burgundy/15 space-y-3.5">
              <div>
                <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Product description, silhouette notes, and care details..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                />
              </div>

              <div className="space-y-2.5 pt-1 border-t border-burgundy/10">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest font-semibold text-burgundy block">
                      Description Images (Optional)
                    </span>
                    <span className="text-[11px] text-burgundy/65">
                      Add extra editorial or fabric detail photos shown in the description section.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddDescriptionImageSlot}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-burgundy text-blush-100 text-[10px] uppercase tracking-wider font-medium hover:bg-burgundy-dark transition shrink-0"
                  >
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Add Image</span>
                  </button>
                </div>

                {descriptionImages.length > 0 && (
                  <div className="space-y-2.5">
                    {descriptionImages.map((imgUrl, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2.5 p-2.5 rounded-xl bg-blush-50 border border-burgundy/10"
                      >
                        {imgUrl ? (
                          <img
                            src={imgUrl}
                            alt={`Description photo ${idx + 1}`}
                            className="w-12 h-12 rounded-lg object-cover bg-blush-200 shrink-0"
                          />
                        ) : null}
                        <input
                          type="text"
                          value={imgUrl}
                          onChange={(e) =>
                            handleDescriptionImageChange(idx, e.target.value)
                          }
                          placeholder={`Description image URL #${idx + 1} or upload`}
                          className="flex-1 px-3 py-2 rounded-lg bg-blush-100/50 border border-burgundy/20 text-xs text-burgundy focus:outline-none focus:border-burgundy"
                        />
                        <label className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-blush-100 text-[10px] font-medium text-burgundy cursor-pointer hover:bg-burgundy hover:text-blush-100 transition shrink-0">
                          <Upload className="w-3 h-3" />
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileUpload(e, (url) =>
                                handleDescriptionImageChange(idx, url)
                              )
                            }
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => handleRemoveDescriptionImage(idx)}
                          aria-label={`Remove description image ${idx + 1}`}
                          className="p-1.5 rounded-lg text-burgundy/65 hover:text-burgundy hover:bg-blush-100 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2.5 rounded-full border border-burgundy/25 text-xs uppercase tracking-widest text-burgundy"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-widest font-medium hover:bg-burgundy-dark transition"
              >
                {editingProduct ? "Save Changes" : "Add Product"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
