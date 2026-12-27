"use client";

import React, { useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";

import { canAdminWrite, useAdminMe } from "@/hooks/useAdminAuth";
import {
  useAdminCategories,
  useAdminStories,
  useCreateStory,
  useDeleteStory,
  useUpdateStory,
} from "@/hooks/useAdminCatalog";
import { AdminErrorInline } from "@/components/admin/AdminErrorInline";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useStorefrontStore } from "@/store/storefrontStore";
import { getApiErrorMessage } from "@/utils/axios";
import type { Story } from "@/types/api";

export function AdminStoriesView() {
  const { data: adminUser } = useAdminMe();
  const canWrite = canAdminWrite(adminUser);
  const showToast = useStorefrontStore((s) => s.showToast);

  const storiesQuery = useAdminStories();
  const categoriesQuery = useAdminCategories();
  const createMutation = useCreateStory();
  const updateMutation = useUpdateStory();
  const deleteMutation = useDeleteStory();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Story | null>(null);
  const [label, setLabel] = useState("");
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState("");
  const [thumb, setThumb] = useState("");
  const [targetCategory, setTargetCategory] = useState("All");
  const [formError, setFormError] = useState<unknown>(null);

  const stories = storiesQuery.data?.items ?? [];
  const categories = categoriesQuery.data?.items ?? [];

  const openCreate = () => {
    setEditing(null);
    setLabel("");
    setTitle("");
    setCaption("");
    setImage("");
    setThumb("");
    setTargetCategory("All");
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (story: Story) => {
    setEditing(story);
    setLabel(story.label);
    setTitle(story.title);
    setCaption(story.caption ?? "");
    setImage(story.image);
    setThumb(story.thumb);
    setTargetCategory(story.targetCategory || "All");
    setFormError(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canWrite) return;
    setFormError(null);

    try {
      const payload = {
        label: label.trim(),
        title: title.trim(),
        caption: caption.trim() || undefined,
        image: image.trim(),
        thumb: thumb.trim() || image.trim(),
        targetCategory: targetCategory || "All",
      };
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, payload });
        showToast("Story updated.");
      } else {
        await createMutation.mutateAsync(payload);
        showToast("Story created.");
      }
      setModalOpen(false);
    } catch (err) {
      setFormError(err);
      showToast(getApiErrorMessage(err));
    }
  };

  const handleDelete = async (story: Story) => {
    if (!canWrite) return;
    const ok = window.confirm(`Delete story "${story.label}"?`);
    if (!ok) return;

    try {
      await deleteMutation.mutateAsync(story.id);
      showToast("Story deleted.");
    } catch (err) {
      showToast(getApiErrorMessage(err));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl text-burgundy">Stories</h1>
          <p className="mt-1 text-sm text-burgundy/70">
            Manage storefront story highlights and category links.
          </p>
        </div>
        {canWrite ? (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-burgundy px-4 py-2.5 text-xs font-medium text-blush-100 hover:bg-burgundy/90"
          >
            <Plus className="h-4 w-4" />
            Add Story
          </button>
        ) : null}
      </div>

      {storiesQuery.isError ? (
        <AdminErrorInline error={storiesQuery.error} />
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {storiesQuery.isLoading ? (
          <p className="text-sm text-burgundy/60">Loading stories...</p>
        ) : stories.length === 0 ? (
          <p className="text-sm text-burgundy/60">No stories yet.</p>
        ) : (
          stories.map((story) => (
            <div
              key={story.id}
              className="overflow-hidden rounded-2xl border border-burgundy/10 bg-white/85 shadow-sm"
            >
              <img
                src={story.image}
                alt={story.title}
                className="h-44 w-full object-cover bg-blush-100"
              />
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-burgundy/55">
                      {story.label} • → {story.targetCategory}
                    </p>
                    <h3 className="font-serif text-lg text-burgundy">
                      {story.title}
                    </h3>
                  </div>
                  {canWrite ? (
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(story)}
                        className="rounded-lg p-1.5 text-burgundy/70 hover:bg-blush-100"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(story)}
                        className="rounded-lg p-1.5 text-red-600/80 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ) : null}
                </div>
                {story.caption ? (
                  <p className="mt-2 line-clamp-2 text-xs text-burgundy/70">
                    {story.caption}
                  </p>
                ) : null}
              </div>
            </div>
          ))
        )}
      </div>

      {modalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-burgundy">
                {editing ? "Edit Story" : "New Story"}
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
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="Short Label"
                  className="rounded-lg border border-burgundy/20 px-3 py-2 text-xs"
                />
                <select
                  value={targetCategory}
                  onChange={(e) => setTargetCategory(e.target.value)}
                  className="rounded-lg border border-burgundy/20 px-3 py-2 text-xs"
                >
                  <option value="All">All</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Story Title"
                className="w-full rounded-lg border border-burgundy/20 px-3 py-2 text-xs"
              />
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={2}
                placeholder="Caption (optional)"
                className="w-full rounded-lg border border-burgundy/20 p-2 text-xs"
              />
              <ImageUploader
                label="Story Image"
                value={image}
                onChange={setImage}
                disabled={!canWrite}
              />
              <ImageUploader
                label="Thumbnail Image (optional, defaults to Story Image)"
                value={thumb}
                onChange={setThumb}
                disabled={!canWrite}
              />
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
                  {editing ? "Save Changes" : "Create Story"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
