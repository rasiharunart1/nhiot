import { ProjectTable } from "@/features/projects/project-table";
import { requirements, revisions } from "@/lib/demo-data";

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <ProjectTable />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="glass-card rounded-3xl p-6">
          <h2 className="text-xl font-bold text-white">Requirement Tracking</h2>
          <div className="mt-5 space-y-4">
            {requirements.map((requirement) => (
              <article key={requirement.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-bold text-white">{requirement.title}</h3>
                  <span className={requirement.approved ? "text-cyan-200" : "text-amber-200"}>{requirement.approved ? "Approved" : "Pending"}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-300">{requirement.description}</p>
                <p className="mt-3 text-xs uppercase tracking-widest text-slate-500">{requirement.revisionCount} revision(s)</p>
              </article>
            ))}
          </div>
        </section>
        <section className="glass-card rounded-3xl p-6">
          <h2 className="text-xl font-bold text-white">Revision History</h2>
          <div className="mt-5 space-y-4">
            {revisions.map((revision) => (
              <article key={revision.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-cyan-200">{revision.source}</p>
                  <span className={revision.approved ? "text-cyan-200" : "text-amber-200"}>{revision.approved ? "Approved" : "Needs approval"}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-300">{revision.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
