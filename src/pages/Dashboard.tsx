function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-12">
        <header className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        </header>

        <section className="grid flex-1 gap-6 md:grid-cols-2">
          <button
            type="button"
            className="rounded-2xl border border-slate-700 bg-slate-900 p-10 text-left text-2xl font-semibold shadow-lg transition hover:border-cyan-400 hover:bg-slate-800"
          >
            Join a Room
          </button>

          <button
            type="button"
            className="rounded-2xl border border-slate-700 bg-slate-900 p-10 text-left text-2xl font-semibold shadow-lg transition hover:border-cyan-400 hover:bg-slate-800"
          >
            Create a Room
          </button>
        </section>
      </div>
    </main>
  );
}

export default DashboardPage;
