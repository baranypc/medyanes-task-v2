import { create } from "zustand";

interface Todo {
  id: string;
  title: string;
  description?: string;
  status: boolean;
}

interface TodoState {
  todos: Todo[];
  fetchTodos: () => Promise<void>;
  addTodo: (title: string, description: string) => Promise<void>;
  // Burayı ekledik ki TypeScript kızmasın:
  deleteTodo: (id: string) => Promise<void>;
  toggleTodo: (id: string, currentStatus: boolean) => Promise<void>;
}

export const useTodoStore = create<TodoState>((set) => ({
  todos: [],
  fetchTodos: async () => {
    const res = await fetch("/api/todos");
    const data = await res.json();
    set({ todos: data });
  },
  // useTodoStore.ts içindeki ilgili kısımları güncelle:

  addTodo: async (title, description) => {
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" }, // BU ÇOK ÖNEMLİ
      body: JSON.stringify({ title, description }),
    });
    const newTodo = await res.json();
    // Ekrana anında düşmesi için state'i güncelliyoruz
    set((state) => ({ todos: [newTodo, ...state.todos] }));
  },

  deleteTodo: async (id) => {
    const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
    if (res.ok) {
      set((state) => ({ todos: state.todos.filter((t) => t.id !== id) }));
    }
  },

  toggleTodo: async (id, currentStatus) => {
    const res = await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: !currentStatus }),
    });
    const updated = await res.json();
    set((state) => ({
      todos: state.todos.map((t) => (t.id === id ? updated : t)),
    }));
  },
}));