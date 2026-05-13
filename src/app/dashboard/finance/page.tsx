import { finances, projects } from "@/lib/demo-data";
import { formatCurrency } from "@/lib/utils";

export default function FinancePage() {
  const revenue = finances.filter((item) => item.amount > 0).reduce((sum, item) => sum + item.amount, 0);
  const expense = Math.abs(finances.filter((item) => item.amount < 0).reduce((sum, item) => sum + item.amount, 0));
  return (
    <div className="space-y-6">
      <header className="glass-card rounded-3xl p-6"><p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Finance</p><h1 className="mt-3 text-3xl font-black text-white">Project Finance Tracking</h1></header>
      <section className="grid gap-4 md:grid-cols-3">
        {[{ label: "Total Revenue", value: revenue }, { label: "Total Expense", value: expense }, { label: "Estimated Profit", value: revenue - expense }].map((item) => (
          <div key={item.label} className="glass-card rounded-3xl p-6"><p className="text-sm text-slate-400">{item.label}</p><p className="mt-2 text-2xl font-black text-white">{formatCurrency(item.value)}</p></div>
        ))}
      </section>
      <div className="glass-card rounded-3xl p-6">
        <h2 className="text-xl font-bold text-white">Finance Entries</h2>
        <div className="mt-5 space-y-3">
          {finances.map((item) => (
            <div key={`${item.projectId}-${item.type}`} className="flex flex-col justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:flex-row">
              <span>{projects.find((project) => project.id === item.projectId)?.name}</span><span className="text-slate-300">{item.type}</span><span className={item.amount > 0 ? "text-cyan-200" : "text-rose-200"}>{formatCurrency(item.amount)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
