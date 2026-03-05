"use client";

import type { LinkType } from "@/lib/urlBuilder";

interface TypeSelectorProps {
  value: LinkType;
  onChange: (value: LinkType) => void;
}

export default function TypeSelector({ value, onChange }: TypeSelectorProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor="link-type"
        className="block text-sm font-medium text-gray-700"
      >
        Link Type
      </label>
      <div className="relative">
        <select
          id="link-type"
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 pr-10 text-sm text-gray-900 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition appearance-none cursor-pointer"
          value={value}
          onChange={(e) => onChange(e.target.value as LinkType)}
        >
          <option value="captureRequests">Capture Requests</option>
          <option value="cProducts">CProducts</option>
          <option value="experiences">Experiences</option>
        </select>
        <svg
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}
