"use client";

import type { Todo } from "../types/todo.model";

type Props = {
  todos: Todo[];
  deletingId: number | null;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export function TodoList({ todos, deletingId, onToggle, onDelete }: Props) {
  if (todos.length === 0) {
    return (
      <div className="py-12 text-center text-sm text-gray-400">
        Nessuna attività qui.
      </div>
    );
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={`flex items-center gap-3 px-6 py-3 border-b border-gray-50 last:border-0 transition-all duration-200 ${
            deletingId === todo.id ? "opacity-0 translate-x-4" : "opacity-100"
          }`}
        >
          <button
            onClick={() => onToggle(todo.id)}
            className={`w-5 h-5 rounded shrink-0 flex items-center justify-center border-2 transition-all ${
              todo.completed
                ? "bg-gray-900 border-gray-900"
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            {todo.completed && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path
                  d="M1 4l3 3 5-6"
                  stroke="#fff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>

          <span
            className={`flex-1 text-sm transition-colors ${
              todo.completed ? "line-through text-gray-400" : "text-gray-900"
            }`}
          >
            {todo.text}
          </span>

          <button
            onClick={() => onDelete(todo.id)}
            className="text-gray-300 hover:text-red-400 text-lg leading-none transition-colors px-0.5"
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
}
