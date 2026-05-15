import { useState } from "react";
import { Plus } from "lucide-react";
import { useTodoStore } from "@/store/todoStore";

export default function TodoInput() {
  const [value, setValue] = useState("");
  const addTodo = useTodoStore((s) => s.addTodo);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    addTodo(value);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="写下你的待办事项…"
        className="flex-1 rounded-xl border border-warm-200 bg-white/60 px-4 py-3 text-sm font-light text-charcoal outline-none transition-colors duration-200 placeholder:font-light focus:border-terracotta focus:bg-white/80"
      />
      <button
        type="submit"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-terracotta text-white transition-colors duration-200 hover:bg-terracotta-dark active:scale-95"
        aria-label="添加待办"
      >
        <Plus size={18} strokeWidth={2.5} />
      </button>
    </form>
  );
}
