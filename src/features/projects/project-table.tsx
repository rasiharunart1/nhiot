import { projects, requirements, revisions } from "@/lib/demo-data";
import { formatCurrency, formatDate } from "@/lib/utils";

export function ProjectTable() {
  return (
    <div className="glass-card overflow-hidden rounded-3xl">
      <div className="border-b border-white/10 p-6">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Project Management</p>
        <h1 className="mt-3 text-3xl font-black text-white">Client Projects</h1>
        <p className="mt-2 text-slate-300">CRUD-ready project register with status, priority, progress, requirements, revisions, and project value.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] text-left text-sm">
          <thead className="bg-white/[0.04] text-slate-300">
            <tr>
              <th className="px-6 py-4">Project</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Deadline</th>
              <th className="px-6 py-4">Progress</th>
              <th className="px-6 py-4">Requirements</th>
              <th className="px-6 py-4">Revisions</th>
              <th className="px-6 py-4">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {projects.map((project) => (
              <tr key={project.id} className="align-top hover:bg-white/[0.03]">
                <td className="px-6 py-5">
                  <p className="font-bold text-white">{project.name}</p>
                  <p className="mt-1 text-slate-400">{project.clientName} • {project.category}</p>
                  <p className="mt-2 max-w-md text-slate-300">{project.description}</p>
                </td>
                <td className="px-6 py-5"><span className="rounded-full bg-cyan-300/10 px-3 py-1 text-cyan-100">{project.status}</span></td>
                <td className="px-6 py-5 text-slate-300">{formatDate(project.deadline)}</td>
                <td className="px-6 py-5">
                  <div className="w-32"><div className="mb-2 text-cyan-200">{project.progress}%</div><div className="h-2 rounded-full bg-slate-800"><div className="h-2 rounded-full bg-cyan-300" style={{ width: `${project.progress}%` }} /></div></div>
                </td>
                <td className="px-6 py-5 text-slate-300">{requirements.filter((item) => item.projectId === project.id).length}</td>
                <td className="px-6 py-5 text-slate-300">{revisions.filter((item) => item.projectId === project.id).length}</td>
                <td className="px-6 py-5 font-semibold text-white">{formatCurrency(project.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
