import { Trash2 } from "lucide-react";
import { useTodoStore } from "@/store/todoStore";

export default function TodoFooter() {
  const todos = useTodoStore((s) => s.todos);
  const clearCompleted = useTodoStore((s) => s.clearCompleted);

  const remaining = todos.filter((t) => !t.completed).length;
  const completed = todos.filter((t) => t.completed).length;

  return (
    <div className="flex items-center justify-between border-t border-warm-200 pt-4">
      <span className="text-xs font-light text-charcoal-lighter">
        {remaining} 项待办{completed > 0 && `，${completed} 项已完成`}
      </span>
      {completed > 0 && (
        <button
          onClick={clearCompleted}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-light text-charcoal-lighter transition-colors duration-200 hover:bg-warm-100 hover:text-terracotta"
        >
          <Trash2 size={13} strokeWidth={1.5} />
          清除已完成
        </button>
      )}
    </div>
  );
}
