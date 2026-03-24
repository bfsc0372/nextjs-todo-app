"use client";

import { useState } from "react";

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "done">("all");

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos([...todos, { id: Date.now(), text, done: false }]);
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const clearDone = () => {
    setTodos(todos.filter((t) => !t.done));
  };

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  const doneCount = todos.filter((t) => t.done).length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-500 to-purple-700 flex items-start justify-center pt-16 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        {/* 제목 */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          📝 Todo List
        </h1>

        {/* 입력창 */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="할 일을 입력하세요..."
            className="flex-1 border-2 border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-violet-400 transition"
          />
          <button
            onClick={addTodo}
            className="bg-violet-500 hover:bg-violet-600 text-white px-5 py-2 rounded-lg text-sm font-semibold transition"
          >
            추가
          </button>
        </div>

        {/* 필터 탭 */}
        <div className="flex gap-2 mb-4">
          {(["all", "active", "done"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 py-1.5 rounded-lg text-sm font-medium transition ${
                filter === f
                  ? "bg-violet-500 text-white"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {f === "all" ? "전체" : f === "active" ? "진행 중" : "완료"}
            </button>
          ))}
        </div>

        {/* Todo 목록 */}
        <ul className="flex flex-col gap-2 min-h-[80px]">
          {filtered.length === 0 && (
            <li className="text-center text-gray-300 py-8 text-sm">
              할 일이 없어요 🎉
            </li>
          )}
          {filtered.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border-l-4 transition ${
                todo.done
                  ? "border-gray-200 bg-gray-50 opacity-60"
                  : "border-violet-400 bg-violet-50"
              }`}
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                className="w-4 h-4 accent-violet-500 cursor-pointer"
              />
              <span
                className={`flex-1 text-sm ${
                  todo.done ? "line-through text-gray-400" : "text-gray-700"
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-gray-300 hover:text-red-400 text-lg transition"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {/* 하단 */}
        <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
          <span className="text-xs text-gray-400">
            총 {todos.length}개 · 완료 {doneCount}개
          </span>
          <button
            onClick={clearDone}
            className="text-xs text-red-400 border border-red-300 hover:bg-red-400 hover:text-white px-3 py-1 rounded-lg transition"
          >
            완료 항목 삭제
          </button>
        </div>
      </div>
    </main>
  );
}
