import Link from "next/link";

const greetings = ["Salut", "Bonjour", "Coucou", "Allô"];

function getGreeting() {
  return greetings[Math.floor(Math.random() * greetings.length)];
}

export default function HomePage() {
  const greeting = getGreeting();

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 via-transparent to-fuchsia-500/20 blur-3xl" />
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-12 px-6 text-center">
        <header className="space-y-6">
          <p className="text-sm uppercase tracking-[0.75em] text-slate-300">Bienvenue</p>
          <h1 className="text-6xl font-semibold sm:text-7xl md:text-8xl">{greeting} !</h1>
          <p className="max-w-xl text-lg text-slate-300 sm:text-xl">
            Une micro-expérience pour dire bonjour, inspirer un sourire et rappeler que chaque rencontre commence par un mot simple.
          </p>
        </header>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="https://fr.wikipedia.org/wiki/Salut"
            className="rounded-full border border-slate-700 px-6 py-3 text-sm font-medium uppercase tracking-wide transition hover:border-sky-400 hover:text-sky-100"
          >
            En savoir plus
          </Link>
          <Link
            href="mailto:hello@example.com?subject=Salut%20!"
            className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-950 transition hover:bg-sky-400"
          >
            Répondre
          </Link>
        </div>

        <footer className="text-xs text-slate-500">
          Fabriqué avec amour pour souhaiter la bienvenue sur le web.
        </footer>
      </section>
    </main>
  );
}
