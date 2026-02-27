"use client";

import { useCopilotAction, useCopilotReadable } from "@copilotkit/react-core";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useMemo, useRef, useState } from "react";
import CONSTANTS from "./constants";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

const FILTERS = [
  { key: "all", label: "Tutte" },
  { key: "active", label: "Attive" },
  { key: "done", label: "Fatte" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>(CONSTANTS.DEFAULT_TODOS);

  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useCopilotReadable({
    description: CONSTANTS.TODOS_DESCRIPTION,
    value: todos,
  });

  const addTodoWithText = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return false;
    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: trimmed,
        completed: false,
        createdAt: new Date(),
      },
    ]);
    return true;
  };

  useCopilotAction({
    name: "manageTodos",
    description: CONSTANTS.TODOS_MANAGEMENT_DESCRIPTION,
    parameters: [
      { name: "action", type: "string", enum: ["add", "remove", "toggle"] },
      { name: "text", type: "string", required: false },
      { name: "id", type: "number", required: false },
    ],
    handler: ({ action, text, id }) => {
      if (action === "add") addTodoWithText(text ?? "");
      if (action === "remove" && id) handleDelete(id);
      if (action === "toggle" && id) toggleTodo(id);
    },
  });

  const addTodo = () => {
    if (!addTodoWithText(input)) return;
    setInput("");
    inputRef.current?.focus();
  };

  const handleDelete = (id: number) => {
    setDeletingId(id);
    setTimeout(() => {
      setTodos((prev) => prev.filter((t) => t.id !== id));
      setDeletingId(null);
    }, 250);
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const clearCompleted = () =>
    setTodos((prev) => prev.filter((t) => !t.completed));

  const { filteredTodos, activeCount, doneCount } = useMemo(() => {
    let active = 0;
    let done = 0;
    for (const t of todos) {
      if (t.completed) done++;
      else active++;
    }

    const filteredTodos =
      filter === "active"
        ? todos.filter((t) => !t.completed)
        : filter === "done"
          ? todos.filter((t) => t.completed)
          : todos;

    return { filteredTodos, activeCount: active, doneCount: done };
  }, [todos, filter]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4 py-12 pb-28">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <h1 className="text-xl font-bold text-gray-900">Le mie attività</h1>
          <p className="text-sm text-gray-400 mt-0.5">{activeCount} rimaste</p>
        </div>

        <div className="flex gap-2 px-6 py-4 border-b border-gray-100">
          <input
            ref={inputRef}
            className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 bg-gray-50 outline-none focus:border-gray-400 transition-colors"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="Aggiungi una nuova attività..."
          />
          <button
            className="bg-gray-900 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-700 active:scale-95 transition-all"
            onClick={addTodo}
          >
            Aggiungi
          </button>
        </div>

        <div className="flex gap-1 px-6 py-3 border-b border-gray-100">
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`flex-1 text-xs font-medium py-1.5 rounded-md transition-colors ${
                filter === key
                  ? "bg-gray-900 text-white"
                  : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {filteredTodos.length === 0 ? (
          <div className="py-12 text-center text-sm text-gray-400">
            Nessuna attività qui.
          </div>
        ) : (
          <ul>
            {filteredTodos.map((todo) => (
              <li
                key={todo.id}
                className={`flex items-center gap-3 px-6 py-3 border-b border-gray-50 last:border-0 transition-all duration-200 ${
                  deletingId === todo.id
                    ? "opacity-0 translate-x-4"
                    : "opacity-100"
                }`}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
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
                    todo.completed
                      ? "line-through text-gray-400"
                      : "text-gray-900"
                  }`}
                >
                  {todo.text}
                </span>

                <button
                  onClick={() => handleDelete(todo.id)}
                  className="text-gray-300 hover:text-red-400 text-lg leading-none transition-colors px-0.5"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100 text-xs text-gray-400">
          <span>{todos.length} in totale</span>
          <button
            onClick={clearCompleted}
            disabled={doneCount === 0}
            className="hover:text-red-400 disabled:opacity-30 disabled:cursor-default transition-colors"
          >
            Rimuovi completate ({doneCount})
          </button>
        </div>
      </div>

      <CopilotPopup
        instructions={CONSTANTS.COPILOT_POPUP_PROMPT}
        labels={{
          title: "Assistente attività",
          initial: "Ciao! Come posso aiutarti con la lista?",
        }}
      />
    </div>
  );
}
