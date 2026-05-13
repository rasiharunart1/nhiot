import { tasks } from "@/lib/demo-data";

const columns = ["Todo", "In Progress", "Review", "Done"] as const;

export default function TasksPage() {
  return (
    <div className="space-y-6">
      <header className="glass-card rounded-3xl p-6">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Kanban Board</p>
        <h1 className="mt-3 text-3xl font-black text-white">Task Management</h1>
        <p className="mt-2 text-slate-300">Visual task board for Todo, In Progress, Review, and Done stages.</p>
      </header>
      <div className="grid gap-4 xl:grid-cols-4">
        {columns.map((column) => (
          <section key={column} className="glass-card min-h-96 rounded-3xl p-4">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold text-white">{column}</h2>
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-300">{tasks.filter((task) => task.status === column).length}</span>
            </div>
            <div className="space-y-3">
              {tasks.filter((task) => task.status === column).map((task) => (
                <article key={task.id} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <p className="text-xs uppercase tracking-widest text-cyan-300">{task.priority}</p>
                  <h3 className="mt-2 font-bold text-white">{task.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{task.description}</p>
                  <p className="mt-3 text-sm text-slate-400">Assignee: {task.assignee}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
