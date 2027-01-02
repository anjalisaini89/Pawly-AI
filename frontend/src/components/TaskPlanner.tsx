
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Circle,
  ListTodo,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

const STORAGE_KEY = "pawly-daily-tasks";

export function TaskPlanner() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) as Task[] : [];
    } catch {
      return [];
    }
  });

  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const title = newTask.trim();
    if (!title) return;

    const task: Task = {
      id: Date.now(),
      title,
      completed: false,
    };

    setTasks((previous) => [...previous, task]);
    setNewTask("");
  }

  function toggleTask(id: number) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id: number) {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  }

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completedCount / tasks.length) * 100);

  return (
    <section className="mt-6 rounded-[2rem] bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <ListTodo className="text-purple-500" size={23} />
            <h3 className="text-xl font-black text-purple-950">
              Daily Task Planner
            </h3>
          </div>
          <p className="mt-1 text-sm text-gray-400">
            Small steps make big achievements.
          </p>
        </div>

        <div className="rounded-2xl bg-purple-50 px-4 py-2 text-center">
          <p className="text-lg font-black text-purple-700">
            {completedCount}/{tasks.length}
          </p>
          <p className="text-[10px] font-bold text-purple-400">
            COMPLETED
          </p>
        </div>
      </div>

      <form onSubmit={addTask} className="mb-6 flex gap-2">
        <input
          type="text"
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
          placeholder="What do you want to accomplish?"
          maxLength={120}
          className="min-w-0 flex-1 rounded-xl border border-purple-100 bg-purple-50/50 px-4 py-3 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
        />

        <button
          type="submit"
          disabled={!newTask.trim()}
          className="flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus size={18} />
          Add
        </button>
      </form>

      <div className="mb-5">
        <div className="mb-2 flex justify-between text-xs font-bold">
          <span className="text-purple-700">Your progress</span>
          <span className="text-purple-500">{progress}%</span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-purple-100">
          <div
            className="h-full rounded-full bg-purple-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {tasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-purple-200 py-10 text-center">
            <Sparkles className="mx-auto mb-3 text-purple-300" size={30} />
            <p className="font-bold text-purple-700">
              Your task list is waiting!
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Add your first task and let's get productive.
            </p>
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center gap-3 rounded-xl border p-3 transition ${
                task.completed
                  ? "border-purple-100 bg-purple-50/60"
                  : "border-gray-100 bg-white"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleTask(task.id)}
                aria-label={
                  task.completed
                    ? "Mark task incomplete"
                    : "Complete task"
                }
                className="shrink-0 text-purple-500"
              >
                {task.completed ? (
                  <CheckCircle2 size={22} />
                ) : (
                  <Circle size={22} />
                )}
              </button>

              <span
                className={`min-w-0 flex-1 break-words text-sm font-semibold ${
                  task.completed
                    ? "text-gray-400 line-through"
                    : "text-gray-700"
                }`}
              >
                {task.title}
              </span>

              <button
                type="button"
                onClick={() => deleteTask(task.id)}
                aria-label="Delete task"
                className="shrink-0 rounded-lg p-2 text-gray-300 transition hover:bg-red-50 hover:text-red-500"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))
        )}
      </div>

      <div className="mt-6 rounded-2xl bg-purple-50 p-4 text-center">
        <p className="text-sm font-bold text-purple-700">
          {tasks.length > 0 && completedCount === tasks.length
            ? "🎉 Pawly is so proud of you!"
            : completedCount > 0
              ? "🐾 You're making progress. Keep going!"
              : "💜 Pawly believes you can do it!"}
        </p>
        <p className="mt-1 text-xs text-purple-400">
          {tasks.length > 0 && completedCount === tasks.length
            ? "You completed every task. Amazing work!"
            : "One task at a time. You've got this."}
        </p>
      </div>
    </section>
  );
}
