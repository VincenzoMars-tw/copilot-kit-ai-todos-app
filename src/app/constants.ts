import type { Todo } from "./types/todo.model";

const DEFAULT_TODOS: Todo[] = [
  {
    id: 1,
    text: "Studiare CopilotKit",
    completed: true,
    createdAt: new Date(),
  },
  {
    id: 2,
    text: "Portare a passeggio la Bugatti",
    completed: false,
    createdAt: new Date(),
  },
  {
    id: 3,
    text: "Rubare la Monnalisa",
    completed: false,
    createdAt: new Date(),
  },
];

const FILTERS = [
  { key: "all", label: "Tutte" },
  { key: "active", label: "Attive" },
  { key: "done", label: "Fatte" },
] as const;

const CONSTANTS = {
  DEFAULT_TODOS,
  TODOS_DESCRIPTION: "La lista di attività correnti",
  TODOS_MANAGEMENT_DESCRIPTION:
    "Gestisci le attività: aggiungi, rimuovi oppure segna come fatta/non fatta",
  COPILOT_POPUP_PROMPT:
    "Sei un assistente per una lista di attività. Aiuta l’utente a gestirle: aggiungerne di nuove, rimuoverle o segnarle come fatte/non fatte. Sii conciso.",
  FILTERS,
};

export default CONSTANTS;
