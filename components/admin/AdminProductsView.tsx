"use client";

import React, { useState } from "react";

import { Pencil, Plus, Search, Trash2, X } from "lucide-react";

import { LKR_EXCHANGE_RATE } from "@/data/products";
import { useStorefrontStore } from "@/store/storefrontStore";
import type { Product } from "@/types/product";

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
  const [image1, setImage1] = useState("");
  const [image2, setImage2] = useState("");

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
    setImage1(
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85"
    );
    setImage2(
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85"
    );
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setCategory(product.category);
    setPrice(String(product.price));
    setFabric(product.fabric);
    setDescription(product.description);
    setImage1(product.image1);
    setImage2(product.image2);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const numericPrice = Math.max(1, Number(price) || 150);
    const priceLKR = Math.round(numericPrice * LKR_EXCHANGE_RATE);

    if (!name.trim()) return;

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: name.trim(),
        category,
        price: numericPrice,
        priceLKR,
        fabric: fabric.trim() || "Natural Blend",
        description: description.trim(),
        image1: image1.trim() || editingProduct.image1,
        image2: image2.trim() || image1.trim() || editingProduct.image2,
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
        image1:
          image1.trim() ||
          "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
        image2:
          image2.trim() ||
          image1.trim() ||
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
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
        {filteredProducts.map((product) => (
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
              </div>
            </div>

            <div className="px-4 pb-4 pt-2 flex items-center justify-end gap-2 border-t border-burgundy/10">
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
        ))}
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
            className="relative z-10 w-full sm:max-w-lg bg-blush-50 rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border border-burgundy/15 space-y-4 max-h-[90dvh] overflow-y-auto"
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

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Product description..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                  Primary Image URL
                </label>
                <input
                  type="url"
                  value={image1}
                  onChange={(e) => setImage1(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                  Hover Image URL
                </label>
                <input
                  type="url"
                  value={image2}
                  onChange={(e) => setImage2(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3">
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
