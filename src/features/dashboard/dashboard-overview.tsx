import { CalendarClock, CircleDollarSign, FolderKanban, ListTodo, TriangleAlert } from "lucide-react";
import { finances, projects, tasks } from "@/lib/demo-data";
import { formatCurrency, formatDate } from "@/lib/utils";

export function DashboardOverview() {
  const activeProjects = projects.filter((project) => project.status !== "Done" && project.status !== "Cancelled").length;
  const pendingTasks = tasks.filter((task) => task.status !== "Done").length;
  const totalRevenue = finances.reduce((total, item) => total + Math.max(item.amount, 0), 0);
  const nearestDeadline = [...projects].sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())[0];
  const stats = [
    { label: "Total Project", value: projects.length, icon: FolderKanban },
    { label: "Active Project", value: activeProjects, icon: CalendarClock },
    { label: "Pending Task", value: pendingTasks, icon: ListTodo },
    { label: "Revenue Tracked", value: formatCurrency(totalRevenue), icon: CircleDollarSign },
  ];

  return (
    <div className="space-y-6">
      <header className="glass-card rounded-3xl p-6 md:p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Admin Dashboard</p>
        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-3xl font-black text-white md:text-5xl">Operational command center</h1>
            <p className="mt-3 max-w-3xl text-slate-300">Pantau timeline, progress, finance, requirement, dan revisi seluruh project IoT dari satu dashboard.</p>
          </div>
          <div className="rounded-2xl border border-amber-300/30 bg-amber-300/10 p-4 text-sm text-amber-100">
            <TriangleAlert className="mb-2" size={18} />
            Deadline terdekat: {nearestDeadline.name} — {formatDate(nearestDeadline.deadline)}
          </div>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="glass-card rounded-3xl p-5">
            <stat.icon className="mb-4 text-cyan-300" />
            <p className="text-sm text-slate-400">{stat.label}</p>
            <p className="mt-2 text-2xl font-black text-white">{stat.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="glass-card rounded-3xl p-6">
          <h2 className="text-xl font-bold text-white">Project Analytics</h2>
          <div className="mt-5 space-y-4">
            {projects.map((project) => (
              <div key={project.id}>
                <div className="mb-2 flex items-center justify-between text-sm"><span>{project.name}</span><span className="text-cyan-200">{project.progress}%</span></div>
                <div className="h-3 rounded-full bg-slate-800"><div className="h-3 rounded-full bg-gradient-to-r from-cyan-300 to-blue-500" style={{ width: `${project.progress}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card rounded-3xl p-6">
          <h2 className="text-xl font-bold text-white">Task Status</h2>
          <div className="mt-5 grid gap-3">
            {["Todo", "In Progress", "Review", "Done"].map((status) => (
              <div key={status} className="flex justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <span>{status}</span>
                <span className="font-bold text-white">{tasks.filter((task) => task.status === status).length}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
