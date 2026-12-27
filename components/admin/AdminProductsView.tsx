"use client";

import React, { useState } from "react";
import { Pencil, Plus, Search, Trash2, X } from "lucide-react";

import { canAdminWrite, useAdminMe } from "@/hooks/useAdminAuth";
import {
  useAdminCategories,
  useAdminProducts,
  useCreateProduct,
  useDeleteProduct,
  useUpdateProduct,
} from "@/hooks/useAdminCatalog";
import { useAdminSettings } from "@/hooks/useAdminManagement";
import { AdminErrorInline } from "@/components/admin/AdminErrorInline";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useStorefrontStore } from "@/store/storefrontStore";
import { getApiErrorMessage } from "@/utils/axios";
import { formatPrice } from "@/lib/money";
import type { Product } from "@/types/api";

const PRESET_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];

export function AdminProductsView() {
  const { data: adminUser } = useAdminMe();
  const canWrite = canAdminWrite(adminUser);
  const showToast = useStorefrontStore((s) => s.showToast);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const categoriesQuery = useAdminCategories();
  const settingsQuery = useAdminSettings();
  const exchangeRateLKR = settingsQuery.data?.exchangeRateLKR ?? 300;
  const productsQuery = useAdminProducts({
    search: search.trim() || undefined,
    category: categoryFilter || undefined,
  });
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const deleteMutation = useDeleteProduct();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [name, setName] = useState("");
  const [mobileName, setMobileName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("0");
  const [priceLKR, setPriceLKR] = useState("");
  const [fabric, setFabric] = useState("");
  const [description, setDescription] = useState("");
  const [image1, setImage1] = useState("");
  const [image2, setImage2] = useState("");
  const [sizes, setSizes] = useState<string[]>(["S", "M", "L"]);
  const [stockBySize, setStockBySize] = useState<Record<string, number>>({
    S: 5,
    M: 5,
    L: 5,
  });
  const [isActive, setIsActive] = useState(true);
  const [formError, setFormError] = useState<unknown>(null);

  const categories = categoriesQuery.data?.items ?? [];
  const products = productsQuery.data?.items ?? [];

  const openCreate = () => {
    setEditing(null);
    setName("");
    setMobileName("");
    setCategory(categories[0]?.name ?? "");
    setPrice("45");
    setPriceLKR(String(Math.round(45 * exchangeRateLKR)));
    setFabric("");
    setDescription("");
    setImage1("");
    setImage2("");
    setSizes(["S", "M", "L"]);
    setStockBySize({ S: 5, M: 5, L: 5 });
    setIsActive(true);
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setName(p.name);
    setMobileName(p.mobileName ?? "");
    setCategory(p.category);
    setPrice(String(p.price));
    setPriceLKR(
      p.priceLKR != null
        ? String(p.priceLKR)
        : String(Math.round(p.price * exchangeRateLKR))
    );
    setFabric(p.fabric);
    setDescription(p.description);
    setImage1(p.image1);
    setImage2(p.image2);
    setSizes(p.sizes.length ? p.sizes : ["M"]);
    setStockBySize({ ...p.stockBySize });
    setIsActive(p.isActive);
    setFormError(null);
    setModalOpen(true);
  };

  const toggleSize = (size: string) => {
    setSizes((prev) => {
      if (prev.includes(size)) {
        if (prev.length === 1) return prev; // require >= 1 size
        return prev.filter((s) => s !== size);
      }
      setStockBySize((s) => ({ ...s, [size]: s[size] ?? 0 }));
      return [...prev, size];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canWrite) return;
    setFormError(null);

    const normalizedStock: Record<string, number> = {};
    for (const s of sizes) {
      normalizedStock[s] = Math.max(0, Math.floor(Number(stockBySize[s]) || 0));
    }

    const payload = {
      name: name.trim(),
      mobileName: mobileName.trim() || undefined,
      category, // sent as category NAME
      price: Number(price) || 0,
      priceLKR: priceLKR.trim() ? Number(priceLKR) : undefined,
      fabric: fabric.trim() || undefined,
      description: description.trim() || undefined,
      image1: image1.trim(),
      image2: image2.trim() || undefined,
      sizes,
      stockBySize: normalizedStock,
      isActive,
    };

    try {
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, payload });
        showToast("Product updated.");
      } else {
        await createMutation.mutateAsync(payload);
        showToast("Product created.");
      }
      setModalOpen(false);
    } catch (err) {
      setFormError(err);
      showToast(getApiErrorMessage(err));
    }
  };

  const handleDelete = async (p: Product) => {
    if (!canWrite) return;
    const ok = window.confirm(`Delete product "${p.name}"?`);
    if (!ok) return;

    try {
      const res = await deleteMutation.mutateAsync(p.id);
      if (res.archived) {
        showToast(
          `"${p.name}" was archived because it appears in existing orders.`
        );
      } else {
        showToast(`"${p.name}" deleted.`);
      }
    } catch (err) {
      showToast(getApiErrorMessage(err));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl text-burgundy">Products</h1>
          <p className="mt-1 text-sm text-burgundy/70">
            Create, edit, and manage catalog items synced with the storefront.
          </p>
        </div>
        {canWrite ? (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-burgundy px-4 py-2.5 text-xs font-medium text-blush-100 hover:bg-burgundy/90"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        ) : null}
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-burgundy/10 bg-white/80 p-4 md:grid-cols-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-burgundy/40" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-burgundy/15 bg-white py-2 pl-9 pr-3 text-xs"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-burgundy/15 bg-white px-3 py-2 text-xs"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {productsQuery.isError ? (
        <AdminErrorInline error={productsQuery.error} />
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-burgundy/10 bg-white/85 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-burgundy/10 bg-blush-100/40 text-[11px] uppercase tracking-wider text-burgundy/65">
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Status</th>
                {canWrite ? (
                  <th className="px-4 py-3 text-right">Actions</th>
                ) : null}
              </tr>
            </thead>
            <tbody className="divide-y divide-burgundy/5">
              {productsQuery.isLoading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center">
                    Loading products...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center">
                    No products found.
                  </td>
                </tr>
              ) : (
                products.map((p) => {
                  const totalStock = Object.values(p.stockBySize ?? {}).reduce(
                    (sum, qty) => sum + qty,
                    0
                  );
                  return (
                    <tr key={p.id} className="hover:bg-blush-50/50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image1}
                            alt={p.name}
                            className="h-10 w-10 rounded object-cover bg-blush-100"
                          />
                          <div>
                            <p className="font-medium text-burgundy">
                              {p.name}
                            </p>
                            <p className="text-[11px] text-burgundy/55">
                              #{p.id}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">{p.category}</td>
                      <td className="px-4 py-3">
                        <p className="font-medium">
                          {formatPrice(p, "LKR")}
                        </p>
                      </td>
                      <td className="px-4 py-3">{totalStock} units</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            p.isActive
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-neutral-200 text-neutral-700"
                          }`}
                        >
                          {p.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      {canWrite ? (
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex gap-1">
                            <button
                              type="button"
                              onClick={() => openEdit(p)}
                              className="rounded-lg p-1.5 text-burgundy/70 hover:bg-blush-100"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(p)}
                              className="rounded-lg p-1.5 text-red-600/80 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      ) : null}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-burgundy">
                {editing ? "Edit Product" : "New Product"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1 hover:bg-blush-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <AdminErrorInline error={formError} />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Product Name"
                  className="rounded-lg border border-burgundy/20 px-3 py-2"
                />
                <input
                  type="text"
                  value={mobileName}
                  onChange={(e) => setMobileName(e.target.value)}
                  placeholder="Mobile Name (optional)"
                  className="rounded-lg border border-burgundy/20 px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="rounded-lg border border-burgundy/20 px-3 py-2"
                >
                  <option value="">Select Category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Price (USD)"
                  className="rounded-lg border border-burgundy/20 px-3 py-2"
                />
                <input
                  type="number"
                  min="0"
                  value={priceLKR}
                  onChange={(e) => setPriceLKR(e.target.value)}
                  placeholder="Price LKR (optional)"
                  className="rounded-lg border border-burgundy/20 px-3 py-2"
                />
              </div>

              <input
                type="text"
                value={fabric}
                onChange={(e) => setFabric(e.target.value)}
                placeholder="Fabric"
                className="w-full rounded-lg border border-burgundy/20 px-3 py-2"
              />
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description"
                className="w-full rounded-lg border border-burgundy/20 p-2"
              />

              <ImageUploader
                label="Primary Image (Required)"
                value={image1}
                onChange={setImage1}
                disabled={!canWrite}
              />
              <ImageUploader
                label="Secondary Image (Optional)"
                value={image2}
                onChange={setImage2}
                disabled={!canWrite}
              />

              <div className="space-y-2">
                <p className="font-medium text-burgundy/80">Sizes & Stock</p>
                <div className="flex flex-wrap gap-2">
                  {PRESET_SIZES.map((s) => {
                    const active = sizes.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleSize(s)}
                        className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                          active
                            ? "border-burgundy bg-burgundy text-blush-100"
                            : "border-burgundy/20 text-burgundy"
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {sizes.map((s) => (
                    <label key={s} className="space-y-1">
                      <span className="text-[11px] text-burgundy/70">{s}</span>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={stockBySize[s] ?? 0}
                        onChange={(e) =>
                          setStockBySize((prev) => ({
                            ...prev,
                            [s]: Math.max(0, Math.floor(Number(e.target.value) || 0)),
                          }))
                        }
                        className="w-full rounded-lg border border-burgundy/20 px-2 py-1.5"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 accent-burgundy"
                />
                <span>Active (visible on storefront)</span>
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-burgundy/20 px-4 py-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={
                    createMutation.isPending || updateMutation.isPending
                  }
                  className="rounded-lg bg-burgundy px-4 py-2 font-medium text-blush-100 disabled:opacity-50"
                >
                  {editing ? "Save Changes" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
