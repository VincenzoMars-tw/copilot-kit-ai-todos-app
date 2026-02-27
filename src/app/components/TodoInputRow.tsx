"use client";

import type { RefObject } from "react";

type Props = {
  input: string;
  onInputChange: (value: string) => void;
  onSubmit: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
};

export function TodoInputRow({ input, onInputChange, onSubmit, inputRef }: Props) {
  return (
    <div className="flex gap-2 px-6 py-4 border-b border-gray-100">
      <input
        ref={inputRef}
        className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 bg-gray-50 outline-none focus:border-gray-400 transition-colors"
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSubmit()}
        placeholder="Aggiungi una nuova attività..."
      />
      <button
        className="bg-gray-900 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-700 active:scale-95 transition-all"
        onClick={onSubmit}
      >
        Aggiungi
      </button>
    </div>
  );
}

