import React from "react";

interface SparkleIconProps {
  className?: string;
}

export function SparkleIcon({ className = "w-4 h-4" }: SparkleIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z" />
    </svg>
  );
}

