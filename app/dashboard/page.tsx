import Link from "next/link";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white">

      <nav className="flex items-center justify-between border-b border-gray-800 px-8 py-6">
        <h1 className="text-3xl font-bold text-blue-500">
          VerifyX Dashboard
        </h1>

        <Link
          href="/"
          className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700 transition"
        >
          Home
        </Link>
      </nav>

      <section className="px-8 py-12">

        <h2 className="text-4xl font-bold">
          Welcome 👋
        </h2>

        <p className="mt-3 text-gray-400">
          Choose what you want to verify.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
            <h3 className="text-2xl font-bold">🌐 Website Check</h3>
            <p className="mt-3 text-gray-400">
              Verify whether a website is safe.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
            <h3 className="text-2xl font-bold">📱 QR Scanner</h3>
            <p className="mt-3 text-gray-400">
              Scan and verify QR codes securely.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
            <h3 className="text-2xl font-bold">🤖 AI Detection</h3>
            <p className="mt-3 text-gray-400">
              Detect fake news and AI-generated content.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}