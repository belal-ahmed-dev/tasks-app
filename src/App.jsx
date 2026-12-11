import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import TaskForm from "./components/TaskForm.jsx";
import TaskItem from "./components/TaskItem.jsx";
import { groupTasks, isDueToday, isOverdue, useTasks } from "./store.js";

const filters = [
  { key: "open", label: "المفتوحة" },
  { key: "today", label: "النهاردة" },
  { key: "upcoming", label: "الجاية" },
  { key: "done", label: "خلصت" }
];

export default function App() {
  const tasks = useTasks((state) => state.tasks);
  const theme = useTasks((state) => state.theme);
  const toggleTheme = useTasks((state) => state.toggleTheme);
  const clearDone = useTasks((state) => state.clearDone);
  const [filter, setFilter] = useState("open");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const visible = useMemo(() => groupTasks(tasks, filter), [tasks, filter]);

  const counts = useMemo(
    () => ({
      open: tasks.filter((task) => !task.done).length,
      today: tasks.filter((task) => !task.done && (isDueToday(task) || isOverdue(task))).length,
      done: tasks.filter((task) => task.done).length
    }),
    [tasks]
  );

  const emptyText = {
    open: "مفيش مهام مفتوحة. ابدأ بإضافة مهمة فوق.",
    today: "مفيش حاجة مستحقة النهاردة.",
    upcoming: "مفيش مهام ليها موعد جاي.",
    done: "لسه مفيش مهام خلصت."
  };

  return (
    <div className="mx-auto min-h-screen w-full max-w-xl px-4 pb-16 pt-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {format(new Date(), "EEEE d MMMM", { locale: ar })}
          </p>
          <h1 className="mt-0.5 text-2xl font-bold">مهامي</h1>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:text-accent-600 dark:border-night-line dark:bg-night-soft dark:text-slate-300"
          aria-label={theme === "dark" ? "الوضع الفاتح" : "الوضع الليلي"}
        >
          {theme === "dark" ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </header>

      <section className="mt-5 grid grid-cols-3 gap-2.5" aria-label="ملخص المهام">
        {[
          { label: "مفتوحة", value: counts.open },
          { label: "مستحقة النهاردة", value: counts.today },
          { label: "خلصت", value: counts.done }
        ].map((card) => (
          <div key={card.label} className="card px-3 py-2.5">
            <p className="text-lg font-bold tabular-nums">{card.value}</p>
            <p className="text-[0.7rem] text-slate-500 dark:text-slate-400">{card.label}</p>
          </div>
        ))}
      </section>

      <div className="mt-4">
        <TaskForm />
      </div>

      <nav className="mt-5 flex flex-wrap gap-2" aria-label="تصفية المهام">
        {filters.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFilter(item.key)}
            aria-pressed={filter === item.key}
            className={`chip ${filter === item.key ? "chip-active" : "chip-idle"}`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <section className="mt-4" aria-live="polite">
        {visible.length === 0 ? (
          <div className="card px-5 py-10 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">{emptyText[filter]}</p>
            {filter === "done" && counts.done > 0 && (
              <button
                type="button"
                onClick={clearDone}
                className="mt-3 text-xs font-semibold text-accent-600 hover:underline"
              >
                امسح المهام اللي خلصت
              </button>
            )}
          </div>
        ) : (
          <ul className="space-y-2.5">
            {visible.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </ul>
        )}
      </section>

      {filter === "done" && visible.length > 0 && (
        <button
          type="button"
          onClick={clearDone}
          className="mt-3 w-full rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-500 transition hover:border-red-300 hover:text-red-600 dark:border-night-line dark:text-slate-400"
        >
          امسح المهام اللي خلصت ({counts.done})
        </button>
      )}

      <footer className="mt-8 text-center text-xs text-slate-400 dark:text-slate-500">
        <p>المهام بتتحفظ على جهازك، والتطبيق بيفتح من غير إنترنت بعد أول زيارة.</p>
      </footer>
    </div>
  );
}
