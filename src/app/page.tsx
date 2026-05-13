import Link from "next/link";
import { ArrowRight, Bot, CircuitBoard, Gauge, ShieldCheck, Workflow, Zap } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const services = [
  { icon: CircuitBoard, title: "IoT Development", description: "Prototype hingga production-ready device dengan telemetry dan remote monitoring." },
  { icon: Zap, title: "Embedded System", description: "Firmware ESP32, sensor integration, actuator control, dan power optimization." },
  { icon: Gauge, title: "Dashboard Monitoring", description: "Web dashboard untuk chart, alert, KPI, dan operational control center." },
  { icon: Bot, title: "AI + IoT", description: "Computer vision dan edge inference untuk workflow IoT yang lebih cerdas." },
];

const workflow = ["Discovery", "Requirement Lock", "Development", "Testing", "Deployment", "Maintenance"];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-background bg-grid bg-[length:48px_48px]">
      <section className="relative px-6 py-8 md:px-10">
        <div className="absolute left-1/2 top-0 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 backdrop-blur">
          <Link href="/" className="text-lg font-bold tracking-tight text-white">NHIoT</Link>
          <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#workflow">Workflow</a>
            <a href="#contact">Contact</a>
          </div>
          <Link href="/login" className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Admin Login</Link>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 py-24 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-32">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">Vendor IoT project control center</div>
            <h1 className="max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">Kelola project IoT tanpa requirement tercecer.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Platform internal untuk memonitor project client, timeline, task, revisi, finance, inventory, dan dokumentasi secara terpusat.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="https://wa.me/6280000000000" className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">Konsultasi WhatsApp <ArrowRight size={18} /></a>
              <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/10">Lihat Dashboard</Link>
            </div>
          </div>
          <div className="glass-card rounded-3xl p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Active project</p>
                <h3 className="text-2xl font-bold text-white">Smart Factory IoT</h3>
              </div>
              <ShieldCheck className="text-cyan-300" />
            </div>
            <div className="space-y-4">
              {["Requirement approved", "Firmware sprint", "Hardware assembly", "Client revision"].map((item, index) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="mb-2 flex justify-between text-sm"><span>{item}</span><span>{[100, 68, 45, 20][index]}%</span></div>
                  <div className="h-2 rounded-full bg-slate-800"><div className="h-2 rounded-full bg-cyan-300" style={{ width: `${[100, 68, 45, 20][index]}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="px-6 py-20 md:px-10">
        <SectionHeading eyebrow="Services" title="Layanan development IoT end-to-end" description="Dari embedded system, PCB, dashboard, automation, hingga AI + IoT untuk kebutuhan bisnis dan operasional." />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-4">
          {services.map((service) => (
            <div key={service.title} className="glass-card rounded-3xl p-6">
              <service.icon className="mb-5 text-cyan-300" />
              <h3 className="text-xl font-bold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="portfolio" className="px-6 py-20 md:px-10">
        <SectionHeading eyebrow="Portfolio" title="Project yang mudah dilacak sejak hari pertama" description="Setiap project memiliki timeline, requirement, revisi, finance, task, dan dokumentasi agar maintenance tidak bergantung pada chat lama." />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {["Greenhouse Monitoring", "Energy Meter Gateway", "AI Parking Camera"].map((title) => (
            <div key={title} className="glass-card rounded-3xl p-6">
              <div className="mb-5 h-40 rounded-2xl bg-gradient-to-br from-cyan-300/30 via-blue-500/10 to-fuchsia-500/20" />
              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm text-slate-300">ESP32 • PostgreSQL • Next.js dashboard • Supabase Storage</p>
            </div>
          ))}
        </div>
      </section>

      <section id="workflow" className="px-6 py-20 md:px-10">
        <SectionHeading eyebrow="Workflow" title="Alur project lebih disiplin" description="Mengurangi scope creep dengan requirement lock, revision history, task ownership, dan deadline monitoring." />
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-6">
          {workflow.map((step, index) => (
            <div key={step} className="glass-card rounded-3xl p-5 text-center">
              <Workflow className="mx-auto mb-4 text-cyan-300" />
              <p className="text-sm text-slate-400">Step {index + 1}</p>
              <h3 className="font-bold text-white">{step}</h3>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="px-6 py-20 md:px-10">
        <div className="glass-card mx-auto max-w-5xl rounded-[2rem] p-8 text-center md:p-14">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Contact</p>
          <h2 className="mt-4 text-3xl font-black text-white md:text-5xl">Siap rapikan operasional vendor IoT?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">Mulai dari landing page, admin dashboard, project management, requirement tracking, sampai dokumentasi project.</p>
          <a href="mailto:hello@nhiot.local" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-slate-950">hello@nhiot.local</a>
        </div>
      </section>
    </main>
  );
}
