"use client";

import React, { useState } from "react";

import { Pencil, Plus, Trash2, X } from "lucide-react";

import { useStorefrontStore } from "@/store/storefrontStore";
import type { CategoryItem } from "@/types/product";

export function AdminCategoriesView() {
  const categories = useStorefrontStore((s) => s.categories);
  const products = useStorefrontStore((s) => s.products);
  const addCategory = useStorefrontStore((s) => s.addCategory);
  const updateCategory = useStorefrontStore((s) => s.updateCategory);
  const deleteCategory = useStorefrontStore((s) => s.deleteCategory);
  const showToast = useStorefrontStore((s) => s.showToast);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(
    null
  );
  const [name, setName] = useState("");
  const [tag, setTag] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [image, setImage] = useState("");
  const [featured, setFeatured] = useState(true);

  const openCreateModal = () => {
    setEditingCategory(null);
    setName("");
    setTag(`0${categories.length + 1} / Edit`);
    setSubtitle("");
    setImage(
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85"
    );
    setFeatured(true);
    setIsModalOpen(true);
  };

  const openEditModal = (cat: CategoryItem) => {
    setEditingCategory(cat);
    setName(cat.name);
    setTag(cat.tag);
    setSubtitle(cat.subtitle);
    setImage(cat.image);
    setFeatured(cat.featured);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) return;

    if (editingCategory) {
      updateCategory(editingCategory.id, {
        name: name.trim(),
        tag: tag.trim() || editingCategory.tag,
        subtitle: subtitle.trim(),
        image: image.trim() || editingCategory.image,
        featured,
      });
      showToast(`Category "${name.trim()}" updated`);
    } else {
      addCategory({
        name: name.trim(),
        tag: tag.trim() || `0${categories.length + 1} / Collection`,
        subtitle:
          subtitle.trim() || "Curated small-batch silhouettes for timeless grace.",
        image:
          image.trim() ||
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85",
        featured,
      });
      showToast(`Category "${name.trim()}" added to storefront`);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (cat: CategoryItem) => {
    deleteCategory(cat.id);
    showToast(`Deleted category "${cat.name}"`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.26em] text-blush-400 font-semibold">
            Catalog Structure
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-burgundy mt-1">
            Category Management
          </h1>
          <p className="text-xs sm:text-sm text-burgundy/70 mt-1">
            Add or edit categories here—changes sync immediately with the
            customer storefront filters and collections.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-[0.18em] font-medium hover:bg-burgundy-dark transition shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      {/* Responsive Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => {
          const productCount = products.filter(
            (p) => p.category === cat.name
          ).length;

          return (
            <div
              key={cat.id}
              className="rounded-3xl overflow-hidden bg-blush-100/60 border border-burgundy/10 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 bg-blush-200 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy/70 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    {cat.featured && (
                      <span className="px-2.5 py-1 rounded-full bg-blush-50/90 text-[10px] font-semibold uppercase tracking-wider text-burgundy">
                        Featured
                      </span>
                    )}
                    <span className="px-2.5 py-1 rounded-full bg-burgundy text-[10px] font-semibold text-blush-100">
                      {productCount} items
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-4 text-blush-50">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-blush-200">
                      {cat.tag}
                    </span>
                    <h2 className="font-serif text-2xl">{cat.name}</h2>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="text-xs text-burgundy/75 leading-relaxed">
                    {cat.subtitle || "No description provided."}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 sm:px-5 sm:pb-5 flex items-center justify-end gap-2 border-t border-burgundy/10 pt-3">
                <button
                  onClick={() => openEditModal(cat)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blush-50 border border-burgundy/15 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(cat)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blush-50 border border-burgundy/15 text-xs font-medium text-burgundy/80 hover:bg-burgundy hover:text-blush-100 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Category Modal */}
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
                {editingCategory ? "Edit Category" : "Add New Category"}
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
                Category Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Bridal, Resort Wear, Accessories"
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Editorial Tag
              </label>
              <input
                type="text"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="04 / Bridal"
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Subtitle / Description
              </label>
              <textarea
                rows={2}
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Short editorial description..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Cover Image URL
              </label>
              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            <label className="flex items-center gap-2.5 text-sm text-burgundy cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="rounded border-burgundy/30"
              />
              <span>Show on Home Curated Collections</span>
            </label>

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
                {editingCategory ? "Save Changes" : "Create Category"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
