"use client";

import { parseProductTypes } from "@/lib/urlBuilder";

const MAX_PRODUCT_TYPES = 230;

interface InputBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export default function InputBox({ value, onChange }: InputBoxProps) {
  const count = value.trim() ? parseProductTypes(value).length : 0;
  const overLimit = count > MAX_PRODUCT_TYPES;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <label
          htmlFor="product-types"
          className="block text-sm font-medium text-gray-700"
        >
          Product Types
        </label>
        {count > 0 && (
          <span className={`text-xs tabular-nums ${overLimit ? "text-red-600 font-medium" : "text-gray-400"}`}>
            {count} / {MAX_PRODUCT_TYPES}
          </span>
        )}
      </div>
      <textarea
        id="product-types"
        rows={6}
        className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:ring-2 focus:outline-none transition ${
          overLimit
            ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
            : "border-gray-300 focus:border-blue-500 focus:ring-blue-500/20"
        }`}
        placeholder={"Balaclavas\nRain Suits\nSwim Caps"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="text-xs text-gray-500">
        Separate product types with commas or new lines. Max {MAX_PRODUCT_TYPES}.
      </p>
    </div>
  );
}
