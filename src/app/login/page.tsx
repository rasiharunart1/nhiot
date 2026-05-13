import Link from "next/link";
import { loginAction } from "./actions";

type LoginPageProps = {
  searchParams?: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center bg-background bg-grid bg-[length:48px_48px] px-6">
      <section className="glass-card w-full max-w-md rounded-[2rem] p-8">
        <Link href="/" className="text-2xl font-black text-white">NHIoT</Link>
        <p className="mt-8 text-sm uppercase tracking-[0.25em] text-cyan-300">Admin Login</p>
        <h1 className="mt-3 text-3xl font-black text-white">Secure dashboard access</h1>
        <form action={loginAction} className="mt-8 space-y-4">
          <label className="block"><span className="text-sm text-slate-300">Email</span><input className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-300" name="email" type="email" placeholder="admin@nhiot.local" defaultValue="admin@nhiot.local" /></label>
          <label className="block"><span className="text-sm text-slate-300">Password</span><input className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-300" name="password" type="password" placeholder="admin12345" /></label>
          {params?.error ? <p className="rounded-2xl border border-rose-300/30 bg-rose-300/10 p-3 text-sm text-rose-100">Email atau password admin tidak valid.</p> : null}
          <button className="block w-full rounded-2xl bg-cyan-400 px-4 py-3 text-center font-bold text-slate-950 transition hover:bg-cyan-300" type="submit">Continue to Dashboard</button>
        </form>
        <p className="mt-5 text-sm text-slate-400">Default development credential: admin@nhiot.local / admin12345. Override with ADMIN_EMAIL and ADMIN_PASSWORD in production.</p>
      </section>
    </main>
  );
}
