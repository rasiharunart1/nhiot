const documents = ["source-code.zip", "schematic-v2.pdf", "wiring-diagram.png", "firmware-ota.bin", "api-docs.pdf"];

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <header className="glass-card rounded-3xl p-6"><p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Documentation</p><h1 className="mt-3 text-3xl font-black text-white">Project Knowledge Center</h1><p className="mt-2 text-slate-300">Ready for Supabase Storage integration for source code, schematic, wiring diagram, firmware, PDF, and image uploads.</p></header>
      <div className="grid gap-4 md:grid-cols-3">
        {documents.map((document) => (<article key={document} className="glass-card rounded-3xl p-5"><p className="font-bold text-white">{document}</p><p className="mt-2 text-sm text-slate-400">Stored attachment placeholder</p></article>))}
      </div>
    </div>
  );
}
