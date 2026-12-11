import { useState } from "react";
import { useTasks } from "../store.js";

export default function TaskForm() {
  const addTask = useTasks((state) => state.addTask);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [due, setDue] = useState("");
  const [priority, setPriority] = useState("normal");
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (title.trim().length < 3) {
      setError("اكتب عنوان واضح للمهمة، 3 حروف على الأقل.");
      return;
    }

    addTask({ title, note, due, priority });
    setTitle("");
    setNote("");
    setDue("");
    setPriority("normal");
    setError("");
    setOpen(false);
  }

  return (
    <form onSubmit={handleSubmit} className="card p-4" noValidate>
      <div className="flex gap-2">
        <label htmlFor="title" className="sr-only">
          عنوان المهمة
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            setError("");
          }}
          placeholder="إيه اللي محتاج تعمله؟"
          className={`flex-1 rounded-xl border bg-paper px-3.5 py-2.5 text-sm outline-none transition focus:border-accent-500 focus:bg-white dark:bg-night dark:focus:bg-night-soft ${
            error ? "border-red-500" : "border-slate-200 dark:border-night-line"
          }`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "title-error" : undefined}
        />
        <button
          type="submit"
          className="rounded-xl bg-accent-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-500"
        >
          إضافة
        </button>
      </div>

      {error && (
        <p id="title-error" className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="mt-2 text-xs font-medium text-accent-600 hover:underline dark:text-accent-50"
        aria-expanded={open}
      >
        {open ? "إخفاء التفاصيل" : "تفاصيل إضافية: موعد وأولوية"}
      </button>

      {open && (
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label htmlFor="due" className="mb-1 block text-xs font-semibold text-slate-500 dark:text-slate-400">
              الموعد النهائي
            </label>
            <input
              id="due"
              type="date"
              value={due}
              onChange={(event) => setDue(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-paper px-3 py-2 text-sm dark:border-night-line dark:bg-night"
            />
          </div>
          <div>
            <span className="mb-1 block text-xs font-semibold text-slate-500 dark:text-slate-400">الأولوية</span>
            <div className="flex gap-2">
              {[
                { value: "normal", label: "عادية" },
                { value: "high", label: "مهمة" }
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setPriority(option.value)}
                  className={`chip ${
                    priority === option.value ? "chip-active" : "chip-idle"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="note" className="mb-1 block text-xs font-semibold text-slate-500 dark:text-slate-400">
              ملاحظة (اختياري)
            </label>
            <input
              id="note"
              type="text"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="تفاصيل صغيرة تساعدك بعدين"
              className="w-full rounded-xl border border-slate-200 bg-paper px-3 py-2 text-sm dark:border-night-line dark:bg-night"
            />
          </div>
        </div>
      )}
    </form>
  );
}
