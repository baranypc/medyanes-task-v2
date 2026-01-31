"use client";
import { useEffect } from "react";
import { useTodoStore } from "../store/useTodoStore";
import AddTodo from "../components/AddTodo";

export default function Home() {
  const { todos, fetchTodos, deleteTodo, toggleTodo } = useTodoStore();

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 font-sans">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Medyanes <span className="text-blue-600">Task</span></h1>
          <p className="text-slate-500 mt-2">Next.js 16 + MongoDB + Zustand</p>
        </header>
        
        <AddTodo />

        <div className="grid gap-3">
          {todos.map((todo) => (
            <div key={todo.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
              <div className="flex-1">
                <h3 className={`font-bold ${todo.status ? 'line-through text-slate-400' : 'text-slate-800'}`}>{todo.title}</h3>
                {todo.description && <p className="text-sm text-slate-500">{todo.description}</p>}
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => toggleTodo(todo.id, todo.status)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${todo.status ? 'bg-slate-100 text-slate-500' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}
                >
                  {todo.status ? 'Geri Al' : 'Tamamla'}
                </button>
                <button 
                  onClick={() => deleteTodo(todo.id)}
                  className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}