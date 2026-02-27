"use client";

type Props = {
  totalCount: number;
  doneCount: number;
  onClearCompleted: () => void;
};

export function TodoFooter({ totalCount, doneCount, onClearCompleted }: Props) {
  return (
    <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100 text-xs text-gray-400">
      <span>{totalCount} in totale</span>
      <button
        onClick={onClearCompleted}
        disabled={doneCount === 0}
        className="hover:text-red-400 disabled:opacity-30 disabled:cursor-default transition-colors"
      >
        Rimuovi completate ({doneCount})
      </button>
    </div>
  );
}

