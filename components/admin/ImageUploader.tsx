"use client";

import React, { useRef, useState } from "react";
import { Loader2, Upload, X } from "lucide-react";

import { useAdminUploadImage } from "@/hooks/useAdminCatalog";
import { getApiErrorMessage } from "@/utils/axios";

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  disabled?: boolean;
  accept?: string;
  placeholder?: string;
  onUploadingChange?: (uploading: boolean) => void;
}

export function ImageUploader({
  value,
  onChange,
  label,
  disabled = false,
  accept = "image/jpeg,image/png,image/webp",
  placeholder = "Upload image (JPG, PNG, WebP ≤ 5MB)",
  onUploadingChange,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const uploadMutation = useAdminUploadImage();
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    if (file.size > 5 * 1024 * 1024) {
      setError("File is too large. Maximum size is 5MB.");
      event.target.value = "";
      return;
    }

    try {
      onUploadingChange?.(true);
      const result = await uploadMutation.mutateAsync(file);
      onChange(result.url);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      onUploadingChange?.(false);
      event.target.value = "";
    }
  };

  return (
    <div className="space-y-1.5">
      {label ? (
        <label className="block text-xs font-medium text-burgundy/80">
          {label}
        </label>
      ) : null}

      <div className="flex items-center gap-3">
        {value ? (
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-burgundy/15 bg-blush-100/50">
            <img
              src={value}
              alt={label ?? "Uploaded preview"}
              className="h-full w-full object-cover"
            />
            {!disabled ? (
              <button
                type="button"
                onClick={() => onChange("")}
                aria-label="Remove image"
                className="absolute right-0.5 top-0.5 rounded-full bg-burgundy/85 p-0.5 text-blush-100 hover:bg-burgundy"
              >
                <X className="h-3 w-3" />
              </button>
            ) : null}
          </div>
        ) : null}

        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              disabled={disabled || uploadMutation.isPending}
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={disabled || uploadMutation.isPending}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-burgundy/20 bg-white px-3 py-1.5 text-xs font-medium text-burgundy transition hover:bg-blush-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {uploadMutation.isPending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              <span>
                {uploadMutation.isPending
                  ? "Uploading..."
                  : value
                    ? "Replace Image"
                    : "Upload Image"}
              </span>
            </button>
            {!value ? (
              <span className="text-[11px] text-burgundy/55">{placeholder}</span>
            ) : null}
          </div>

          <input
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            placeholder="Or paste image URL"
            className="w-full rounded-lg border border-burgundy/15 bg-white px-2.5 py-1.5 text-xs text-burgundy placeholder:text-burgundy/40 focus:border-burgundy focus:outline-none disabled:opacity-50"
          />
        </div>
      </div>

      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
