import { useState } from "react";
import { Circle, CheckCircle2 } from "lucide-react";
import { useTodoStore } from "@/store/todoStore";
import { cn } from "@/lib/utils";

export default function TodoItem({
  todo,
  isNew,
}: {
  todo: { id: string; text: string; completed: boolean };
  isNew: boolean;
}) {
  const toggleTodo = useTodoStore((s) => s.toggleTodo);
  const [justToggled, setJustToggled] = useState(false);

  const handleToggle = () => {
    setJustToggled(true);
    toggleTodo(todo.id);
    setTimeout(() => setJustToggled(false), 300);
  };

  return (
    <div
      className={cn(
        "group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 hover:bg-warm-100/60",
        isNew && "animate-slide-in",
        todo.completed && "opacity-55"
      )}
    >
      <button
        onClick={handleToggle}
        className="shrink-0 transition-transform duration-200 hover:scale-110"
        aria-label={todo.completed ? "标记为未完成" : "标记为完成"}
      >
        {todo.completed ? (
          <CheckCircle2
            size={22}
            className={cn(
              "text-sage",
              justToggled && "animate-check-bounce"
            )}
            strokeWidth={1.5}
          />
        ) : (
          <Circle
            size={22}
            className="text-warm-300 transition-colors duration-200 hover:text-terracotta"
            strokeWidth={1.5}
          />
        )}
      </button>
      <span
        className={cn(
          "flex-1 text-sm font-light leading-relaxed transition-all duration-300",
          todo.completed && "line-through-animated text-charcoal-lighter"
        )}
      >
        {todo.text}
      </span>
    </div>
  );
}
