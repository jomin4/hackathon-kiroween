import { Candle } from "@/components/Candle";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-16 text-center">
      <Candle className="h-36 w-auto" />

      <div className="flex flex-col items-center gap-4">
        <p className="text-sm tracking-[0.35em] text-manor-text-muted uppercase">
          The manor awaits
        </p>
        <h1 className="font-display text-5xl leading-tight text-manor-text sm:text-7xl">
          Candlelight Interview
        </h1>
        <p className="max-w-xl text-xl leading-relaxed text-manor-text-muted">
          The road to the company you dream of runs through a haunted manor.
          Answer aloud, and walk it one step at a time.
        </p>
      </div>

      <div
        className="rounded-md border border-manor-border bg-manor-panel px-6 py-3 font-display text-lg text-manor-text-muted italic"
        role="status"
      >
        The doors are not yet open.
      </div>
    </main>
  );
}
