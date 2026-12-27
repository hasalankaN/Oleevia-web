"use client";

import React, { useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";

import { canAdminWrite, useAdminMe } from "@/hooks/useAdminAuth";
import {
  useAdminCategories,
  useCreateCategory,
  useDeleteCategory,
  useUpdateCategory,
} from "@/hooks/useAdminCatalog";
import { AdminErrorInline } from "@/components/admin/AdminErrorInline";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useStorefrontStore } from "@/store/storefrontStore";
import { ApiError, getApiErrorMessage } from "@/utils/axios";
import type { Category } from "@/types/api";

export function AdminCategoriesView() {
  const { data: adminUser } = useAdminMe();
  const canWrite = canAdminWrite(adminUser);
  const showToast = useStorefrontStore((s) => s.showToast);

  const categoriesQuery = useAdminCategories();
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const deleteMutation = useDeleteCategory();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [name, setName] = useState("");
  const [tag, setTag] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [image, setImage] = useState("");
  const [featured, setFeatured] = useState(false);
  const [formError, setFormError] = useState<unknown>(null);

  const [reassignTarget, setReassignTarget] = useState<Category | null>(null);
  const [reassignToId, setReassignToId] = useState("");
  const [deleteError, setDeleteError] = useState<unknown>(null);

  const categories = categoriesQuery.data?.items ?? [];

  const openCreate = () => {
    setEditing(null);
    setName("");
    setTag("");
    setSubtitle("");
    setImage("");
    setFeatured(false);
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditing(cat);
    setName(cat.name);
    setTag(cat.tag);
    setSubtitle(cat.subtitle ?? "");
    setImage(cat.image);
    setFeatured(cat.featured);
    setFormError(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canWrite) return;
    setFormError(null);

    try {
      if (editing) {
        await updateMutation.mutateAsync({
          id: editing.id,
          payload: {
            name: name.trim(),
            tag: tag.trim(),
            subtitle: subtitle.trim() || undefined,
            image: image.trim(),
            featured,
          },
        });
        showToast("Category updated.");
      } else {
        await createMutation.mutateAsync({
          name: name.trim(),
          tag: tag.trim(),
          subtitle: subtitle.trim() || undefined,
          image: image.trim(),
          featured,
        });
        showToast("Category created.");
      }
      setModalOpen(false);
    } catch (err) {
      setFormError(err);
      showToast(getApiErrorMessage(err));
    }
  };

  const handleDelete = async (cat: Category, reassignTo?: string) => {
    if (!canWrite) return;
    setDeleteError(null);

    if (!reassignTo) {
      const ok = window.confirm(`Delete category "${cat.name}"?`);
      if (!ok) return;
    }

    try {
      await deleteMutation.mutateAsync({ id: cat.id, reassignTo });
      showToast(`Category "${cat.name}" deleted.`);
      setReassignTarget(null);
      setReassignToId("");
    } catch (err) {
      if (err instanceof ApiError && err.isConflict && !reassignTo) {
        const firstOther = categories.find((c) => c.id !== cat.id);
        setReassignTarget(cat);
        setReassignToId(firstOther?.id ?? "");
        setDeleteError(err);
      } else {
        setDeleteError(err);
        showToast(getApiErrorMessage(err));
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl text-burgundy">Categories</h1>
          <p className="mt-1 text-sm text-burgundy/70">
            Manage storefront collections and featured categories.
          </p>
        </div>
        {canWrite ? (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-burgundy px-4 py-2.5 text-xs font-medium text-blush-100 hover:bg-burgundy/90"
          >
            <Plus className="h-4 w-4" />
            Add Category
          </button>
        ) : null}
      </div>

      {categoriesQuery.isError ? (
        <AdminErrorInline error={categoriesQuery.error} />
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categoriesQuery.isLoading ? (
          <p className="text-sm text-burgundy/60">Loading categories...</p>
        ) : categories.length === 0 ? (
          <p className="text-sm text-burgundy/60">No categories found.</p>
        ) : (
          categories.map((cat) => (
            <div
              key={cat.id}
              className="overflow-hidden rounded-2xl border border-burgundy/10 bg-white/85 shadow-sm"
            >
              <div className="relative h-40 w-full bg-blush-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover"
                />
                {cat.featured ? (
                  <span className="absolute left-3 top-3 rounded-full bg-burgundy px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blush-100">
                    Featured
                  </span>
                ) : null}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl text-burgundy">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] uppercase tracking-wider text-burgundy/55">
                      {cat.tag} • {cat.productCount ?? 0} products
                    </p>
                  </div>
                  {canWrite ? (
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(cat)}
                        className="rounded-lg p-1.5 text-burgundy/70 hover:bg-blush-100 hover:text-burgundy"
                        aria-label={`Edit ${cat.name}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(cat)}
                        className="rounded-lg p-1.5 text-red-600/80 hover:bg-red-50 hover:text-red-700"
                        aria-label={`Delete ${cat.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ) : null}
                </div>
                {cat.subtitle ? (
                  <p className="mt-2 line-clamp-2 text-xs text-burgundy/70">
                    {cat.subtitle}
                  </p>
                ) : null}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-burgundy">
                {editing ? "Edit Category" : "New Category"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1 hover:bg-blush-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <AdminErrorInline error={formError} />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Category Name"
                  className="rounded-lg border border-burgundy/20 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  placeholder="Tag (e.g. Signature)"
                  className="rounded-lg border border-burgundy/20 px-3 py-2 text-xs"
                />
              </div>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Subtitle (optional)"
                className="w-full rounded-lg border border-burgundy/20 px-3 py-2 text-xs"
              />
              <ImageUploader
                label="Category Image"
                value={image}
                onChange={setImage}
                disabled={!canWrite}
              />
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-4 w-4 accent-burgundy"
                />
                <span>Featured on storefront</span>
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-burgundy/20 px-4 py-2 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={
                    createMutation.isPending || updateMutation.isPending
                  }
                  className="rounded-lg bg-burgundy px-4 py-2 text-xs font-medium text-blush-100 disabled:opacity-50"
                >
                  {editing ? "Save Changes" : "Create Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {/* Reassign Dialog on 409 */}
      {reassignTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="font-serif text-xl text-burgundy">
              Reassign Products Before Deleting
            </h2>
            <AdminErrorInline error={deleteError} />
            <p className="text-xs text-burgundy/75">
              Choose a category to move products from{" "}
              <strong>{reassignTarget.name}</strong> into:
            </p>
            <select
              value={reassignToId}
              onChange={(e) => setReassignToId(e.target.value)}
              className="w-full rounded-lg border border-burgundy/20 px-3 py-2 text-xs"
            >
              {categories
                .filter((c) => c.id !== reassignTarget.id)
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
            </select>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReassignTarget(null)}
                className="rounded-lg border border-burgundy/20 px-4 py-2 text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!reassignToId || deleteMutation.isPending}
                onClick={() => handleDelete(reassignTarget, reassignToId)}
                className="rounded-lg bg-red-600 px-4 py-2 text-xs font-medium text-white disabled:opacity-50"
              >
                Reassign & Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
