import { format, parseISO } from "date-fns";
import { ar } from "date-fns/locale";
import { isDueToday, isOverdue, useTasks } from "../store.js";

export default function TaskItem({ task }) {
  const toggleTask = useTasks((state) => state.toggleTask);
  const removeTask = useTasks((state) => state.removeTask);

  const overdue = isOverdue(task);
  const today = isDueToday(task);

  return (
    <li className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 transition hover:border-slate-300 dark:border-night-line dark:bg-night-soft">
      <button
        type="button"
        onClick={() => toggleTask(task.id)}
        aria-pressed={task.done}
        aria-label={task.done ? `إرجاع ${task.title}` : `إنهاء ${task.title}`}
        className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition ${
          task.done
            ? "border-emerald-500 bg-emerald-500 text-white"
            : "border-slate-300 hover:border-accent-500 dark:border-slate-500"
        }`}
      >
        {task.done && (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <p className={`text-sm font-semibold ${task.done ? "text-slate-400 line-through" : ""}`}>{task.title}</p>

        {task.note && <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{task.note}</p>}

        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
          {task.due && (
            <span
              className={
                overdue
                  ? "rounded-full bg-red-50 px-2 py-0.5 font-medium text-red-600 dark:bg-red-950/40 dark:text-red-300"
                  : today
                    ? "rounded-full bg-amber-50 px-2 py-0.5 font-medium text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                    : "text-slate-500 dark:text-slate-400"
              }
            >
              {overdue ? "متأخرة: " : today ? "النهاردة: " : ""}
              {format(parseISO(task.due), "d MMMM", { locale: ar })}
            </span>
          )}
          {task.priority === "high" && !task.done && (
            <span className="rounded-full bg-accent-50 px-2 py-0.5 font-medium text-accent-600 dark:bg-accent-600/20 dark:text-accent-50">
              مهمة
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => removeTask(task.id)}
        className="mt-0.5 rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
        aria-label={`حذف ${task.title}`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 7h12M10 11v6M14 11v6M8 7l1 12h6l1-12M10 7V5h4v2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </li>
  );
}
