import { useTodoStore } from "@/store/todoStore";
import TodoItemComponent from "./TodoItem";

export default function TodoList() {
  const todos = useTodoStore((s) => s.todos);

  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-charcoal-lighter">
        <p className="font-serif text-lg">暂无待办</p>
        <p className="mt-1 text-xs font-light">在上方输入框添加你的第一个事项</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {todos.map((todo, index) => (
        <TodoItemComponent
          key={todo.id}
          todo={todo}
          isNew={index === 0 && !todo.completed && Date.now() - todo.createdAt < 500}
        />
      ))}
    </div>
  );
}
