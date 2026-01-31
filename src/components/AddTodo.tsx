"use client";
import { useState } from "react";
import { useTodoStore } from "../store/useTodoStore";

export default function AddTodo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const addTodo = useTodoStore((state) => state.addTodo);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await addTodo(title, description);
    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md mb-8 border border-gray-100">
      <div className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Bugün ne yapacaksın?"
          className="w-full p-2 text-lg font-medium border-b-2 border-gray-100 focus:border-blue-500 outline-none transition-all"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Kısa bir açıklama ekle (isteğe bağlı)..."
          className="w-full p-2 text-sm text-gray-500 outline-none"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          type="submit"
          className="mt-2 bg-blue-600 text-white font-bold py-2 rounded-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
        >
          Görevi Kaydet
        </button>
      </div>
    </form>
  );
}