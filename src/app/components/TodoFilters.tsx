"use client";

import CONSTANTS from "../constants";
import { type FilterKey } from "../types/todo.model";

type Props = {
  value: FilterKey;
  onChange: (value: FilterKey) => void;
};

export function TodoFilters({ value, onChange }: Props) {
  return (
    <div className="flex gap-1 px-6 py-3 border-b border-gray-100">
      {CONSTANTS.FILTERS.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className={`flex-1 text-xs font-medium py-1.5 rounded-md transition-colors ${
            value === key
              ? "bg-gray-900 text-white"
              : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
