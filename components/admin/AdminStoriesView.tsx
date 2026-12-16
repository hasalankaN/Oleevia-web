"use client";

import React, { useState } from "react";

import { Pencil, Plus, Trash2, X } from "lucide-react";

import { useStorefrontStore } from "@/store/storefrontStore";
import type { StoryHighlight } from "@/types/product";

export function AdminStoriesView() {
  const stories = useStorefrontStore((s) => s.stories);
  const categories = useStorefrontStore((s) => s.categories);
  const addStory = useStorefrontStore((s) => s.addStory);
  const updateStory = useStorefrontStore((s) => s.updateStory);
  const deleteStory = useStorefrontStore((s) => s.deleteStory);
  const showToast = useStorefrontStore((s) => s.showToast);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<StoryHighlight | null>(null);

  const [label, setLabel] = useState("");
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState("");
  const [thumb, setThumb] = useState("");
  const [targetCategory, setTargetCategory] = useState("All");

  const openCreateModal = () => {
    setEditingStory(null);
    setLabel("");
    setTitle("");
    setCaption("");
    setImage(
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85"
    );
    setThumb("");
    setTargetCategory("All");
    setIsModalOpen(true);
  };

  const openEditModal = (story: StoryHighlight) => {
    setEditingStory(story);
    setLabel(story.label);
    setTitle(story.title);
    setCaption(story.caption);
    setImage(story.image);
    setThumb(story.thumb);
    setTargetCategory(story.targetCategory);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!label.trim() || !title.trim()) return;

    const finalImage =
      image.trim() ||
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85";
    const finalThumb = thumb.trim() || finalImage;

    if (editingStory) {
      updateStory(editingStory.id, {
        label: label.trim(),
        title: title.trim(),
        caption: caption.trim(),
        image: finalImage,
        thumb: finalThumb,
        targetCategory,
      });
      showToast(`Story "${label.trim()}" updated`);
    } else {
      addStory({
        label: label.trim(),
        title: title.trim(),
        caption:
          caption.trim() ||
          "Discover seasonal silhouettes curated by the Oleeviya atelier.",
        image: finalImage,
        thumb: finalThumb,
        targetCategory,
      });
      showToast(`Story "${label.trim()}" published to storefront`);
    }

    setIsModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.26em] text-blush-400 font-semibold">
            Editorial Highlights
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-burgundy mt-1">
            Boutique Stories
          </h1>
          <p className="text-xs sm:text-sm text-burgundy/70 mt-1">
            Create and manage the story highlights shown at the top of the
            customer storefront.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-[0.18em] font-medium hover:bg-burgundy-dark transition shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Story</span>
        </button>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stories.map((story) => (
          <div
            key={story.id}
            className="rounded-3xl overflow-hidden bg-blush-100/60 border border-burgundy/10 flex flex-col justify-between"
          >
            <div>
              <div className="relative h-52 bg-blush-200 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy/80 via-burgundy/20 to-transparent" />

                {/* Circle Ring Thumb Preview */}
                <div className="absolute top-3 left-3 flex items-center gap-2.5 bg-blush-50/90 backdrop-blur-sm pr-3 pl-1 py-1 rounded-full">
                  <img
                    src={story.thumb}
                    alt={story.label}
                    className="w-7 h-7 rounded-full object-cover border border-burgundy/30"
                  />
                  <span className="text-[11px] font-semibold text-burgundy">
                    {story.label}
                  </span>
                </div>

                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-burgundy/90 text-[10px] font-medium uppercase tracking-wider text-blush-100">
                  {story.targetCategory}
                </span>

                <div className="absolute bottom-3 left-4 right-4 text-blush-50">
                  <h2 className="font-serif text-2xl leading-tight">
                    {story.title}
                  </h2>
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <p className="text-xs text-burgundy/75 leading-relaxed line-clamp-2">
                  {story.caption}
                </p>
              </div>
            </div>

            <div className="px-4 pb-4 sm:px-5 sm:pb-5 flex items-center justify-end gap-2 border-t border-burgundy/10 pt-3">
              <button
                onClick={() => openEditModal(story)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blush-50 border border-burgundy/15 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => {
                  deleteStory(story.id);
                  showToast(`Removed story "${story.label}"`);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blush-50 border border-burgundy/15 text-xs font-medium text-burgundy/80 hover:bg-burgundy hover:text-blush-100 transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Story Modal */}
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
                {editingStory ? "Edit Story" : "Publish New Story"}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-full hover:bg-burgundy/10 text-burgundy"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                  Short Ring Label
                </label>
                <input
                  type="text"
                  required
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="e.g. Holiday '26"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                />
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                  Target Category
                </label>
                <select
                  value={targetCategory}
                  onChange={(e) => setTargetCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                >
                  <option value="All">All</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Story Headline
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Christmas Velvet Edit"
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Story Caption
              </label>
              <textarea
                rows={2}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Candlelit silhouettes crafted for the festive season..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Full Story Image URL
              </label>
              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Thumbnail Image URL (Optional)
              </label>
              <input
                type="url"
                value={thumb}
                onChange={(e) => setThumb(e.target.value)}
                placeholder="Leave blank to use main story image"
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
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
                {editingStory ? "Save Changes" : "Publish Story"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
