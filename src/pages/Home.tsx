import TodoInput from "@/components/TodoInput";
import TodoList from "@/components/TodoList";
import TodoFooter from "@/components/TodoFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-warm-50 px-4 py-12 sm:py-20">
      <div className="mx-auto max-w-[560px]">
        <header className="mb-10 animate-fade-in-up sm:mb-14">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
            极简待办
          </h1>
          <p className="mt-2 text-sm font-light text-charcoal-lighter">
            专注当下，一件一件来
          </p>
        </header>

        <div className="animate-fade-in-up space-y-6" style={{ animationDelay: "0.1s" }}>
          <TodoInput />

          <div className="rounded-2xl bg-white/40 px-2 py-1 backdrop-blur-sm">
            <TodoList />
          </div>

          <TodoFooter />
        </div>
      </div>
    </div>
  );
}
