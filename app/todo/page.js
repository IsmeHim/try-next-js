"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchTodos() {
    const res = await fetch("/api/todos", { cache: "no-store" });
    const data = await res.json();
    setTodos(data);
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  async function addTodo(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    setLoading(false);
    if (res.ok) {
      setTitle("");
      fetchTodos();
    } else {
      alert("สร้างไม่สำเร็จ");
    }
  }

  async function toggleDone(id, done) {
    const res = await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ done: !done }),
    });
    if (res.ok) fetchTodos();
  }

  async function renameTodo(id) {
    const newTitle = prompt("แก้ไขชื่อรายการ:");
    if (newTitle === null) return;
    const res = await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle }),
    });
    if (res.ok) fetchTodos();
  }

  async function deleteTodo(id) {
    const ok = confirm("ลบรายการนี้?");
    if (!ok) return;
    const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
    if (res.ok) fetchTodos();
  }

  return (
    <main className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Next.js + MongoDB — TODO CRUD</h1>

      {/* Form */}
      <form onSubmit={addTodo} className="flex gap-2 mb-6">
        <input
          className="flex-1 border rounded px-3 py-2"
          placeholder="เช่น ซื้อของ, ทำการบ้าน"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? "กำลังเพิ่ม..." : "เพิ่ม"}
        </button>
      </form>

      {/* List */}
      <ul className="space-y-2">
        {todos.map((t) => (
          <li
            key={t._id}
            className="flex items-center justify-between border rounded px-3 py-2"
          >
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleDone(t._id, t.done)}
              />
              <span className={t.done ? "line-through text-gray-500" : ""}>
                {t.title}
              </span>
            </label>

            <div className="flex items-center gap-2">
              <button
                onClick={() => renameTodo(t._id)}
                className="px-3 py-1 border rounded"
              >
                แก้ไข
              </button>
              <button
                onClick={() => deleteTodo(t._id)}
                className="px-3 py-1 border rounded text-red-600"
              >
                ลบ
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
