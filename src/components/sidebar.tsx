import Link from "next/link";
import { logoutAction } from "@/app/login/actions";
import { Boxes, ClipboardList, FileText, LayoutDashboard, Package, Wallet } from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/projects", label: "Projects", icon: ClipboardList },
  { href: "/dashboard/tasks", label: "Tasks", icon: FileText },
  { href: "/dashboard/finance", label: "Finance", icon: Wallet },
  { href: "/dashboard/inventory", label: "Inventory", icon: Package },
  { href: "/dashboard/documents", label: "Documents", icon: Boxes },
];

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-72 border-r border-white/10 bg-slate-950/70 p-6 lg:block">
      <Link href="/" className="mb-10 block text-2xl font-black text-white">NHIoT</Link>
      <nav className="space-y-2">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white">
            <item.icon size={18} />
            {item.label}
          </Link>
        ))}
      </nav>
      <form action={logoutAction} className="mt-10">
        <button className="w-full rounded-2xl border border-white/10 px-4 py-3 text-left text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white" type="submit">Logout</button>
      </form>
    </aside>
  );
}
