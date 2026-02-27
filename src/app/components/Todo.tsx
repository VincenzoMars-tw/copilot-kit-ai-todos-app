"use client";

import { useCopilotAction, useCopilotReadable } from "@copilotkit/react-core";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useMemo, useRef, useState } from "react";
import CONSTANTS from "../constants";
import type { FilterKey, Todo as TodoType } from "../types/todo.model";
import { TodoFilters } from "./TodoFilters";
import { TodoFooter } from "./TodoFooter";
import { TodoHeader } from "./TodoHeader";
import { TodoInputRow } from "./TodoInputRow";
import { TodoList } from "./TodoList";

export function Todo() {
  const [todos, setTodos] = useState<TodoType[]>(CONSTANTS.DEFAULT_TODOS);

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
        <TodoHeader activeCount={activeCount} />
        <TodoInputRow
          input={input}
          onInputChange={setInput}
          onSubmit={addTodo}
          inputRef={inputRef}
        />
        <TodoFilters value={filter} onChange={setFilter} />
        <TodoList
          todos={filteredTodos}
          deletingId={deletingId}
          onToggle={toggleTodo}
          onDelete={handleDelete}
        />
        <TodoFooter
          totalCount={todos.length}
          doneCount={doneCount}
          onClearCompleted={clearCompleted}
        />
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
