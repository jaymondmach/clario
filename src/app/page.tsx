export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-clario-orange to-clario-red">
          {/* temp icon – swap with your real SVG logo later */}
          <span className="text-2xl font-semibold">₵</span>
        </div>

        <h1 className="text-4xl font-semibold tracking-tight">Clario</h1>
        <p className="text-sm text-zinc-400">Money made clear.</p>
      </div>
    </main>
  );
}
