import { create } from "zustand";
import { persist } from "zustand/middleware";
import { isPast, isToday, parseISO, startOfDay } from "date-fns";

export const useTasks = create(
  persist(
    (set, get) => ({
      tasks: [],
      theme: "light",

      addTask({ title, note, due, priority }) {
        const task = {
          id: crypto.randomUUID(),
          title: title.trim(),
          note: note.trim(),
          due: due || "",
          priority: priority || "normal",
          done: false,
          createdAt: new Date().toISOString()
        };
        set({ tasks: [task, ...get().tasks] });
      },

      toggleTask(id) {
        set({
          tasks: get().tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
        });
      },

      removeTask(id) {
        set({ tasks: get().tasks.filter((task) => task.id !== id) });
      },

      clearDone() {
        set({ tasks: get().tasks.filter((task) => !task.done) });
      },

      toggleTheme() {
        set({ theme: get().theme === "dark" ? "light" : "dark" });
      }
    }),
    { name: "tasks-app-v1" }
  )
);

export function isOverdue(task) {
  if (!task.due || task.done) return false;
  return isPast(parseISO(task.due)) && !isToday(parseISO(task.due));
}

export function isDueToday(task) {
  return Boolean(task.due) && isToday(parseISO(task.due));
}

export function groupTasks(tasks, filter) {
  const open = tasks.filter((task) => !task.done);

  if (filter === "today") {
    return open.filter((task) => isDueToday(task) || isOverdue(task));
  }
  if (filter === "upcoming") {
    const today = startOfDay(new Date());
    return open
      .filter((task) => task.due && parseISO(task.due) >= today && !isDueToday(task))
      .sort((a, b) => a.due.localeCompare(b.due));
  }
  if (filter === "done") {
    return tasks.filter((task) => task.done);
  }
  return open;
}
