import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-black dark:via-zinc-950 dark:to-black">
      <main className="mx-auto max-w-6xl px-6 py-24">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg">
            <span className="text-3xl text-white">⚡</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            Next.js PWA
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            A blazing-fast Progressive Web App powered by the latest{" "}
            <span className="font-medium text-zinc-900 dark:text-white">
              Next.js App Router
            </span>
            . Install it, use it offline, and enjoy native-like performance.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Installable",
              desc: "Works like a native app with home-screen install support.",
              icon: "📲",
            },
            {
              title: "Offline Ready",
              desc: "Cached assets and pages for smooth offline usage.",
              icon: "🌐",
            },
            {
              title: "Next.js 14+",
              desc: "Built with the latest Next.js features and App Router.",
              icon: "🚀",
            },
            {
              title: "Fast & Secure",
              desc: "Service workers + HTTPS = performance & security.",
              icon: "🔐",
            },
            {
              title: "Responsive",
              desc: "Looks beautiful on mobile, tablet, and desktop.",
              icon: "💎",
            },
            {
              title: "Production Ready",
              desc: "Configured with manifest, icons, and PWA standards.",
              icon: "✅",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="mb-4 text-3xl">{item.icon}</div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button className="flex h-12 items-center justify-center rounded-full bg-indigo-600 px-6 text-white shadow-lg transition hover:bg-indigo-700">
            Install App
          </button>

          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center rounded-full border border-zinc-300 px-6 text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            Learn More
          </a>
        </div>

        {/* Footer */}
        <footer className="mt-24 text-center text-sm text-zinc-500">
          <p>
            ⚡ Built with Next.js latest version • PWA support via{" "}
            <Link
              href="https://www.npmjs.com/package/@ducanh2912/next-pwa"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-indigo-600 hover:underline"
            >
              @ducanh2912/next-pwa
            </Link>
            • Crafted by{" "}
            <span className="font-medium text-zinc-800 dark:text-zinc-200">
              Aleeza
            </span>
          </p>
        </footer>
      </main>
    </div>
  );
}
