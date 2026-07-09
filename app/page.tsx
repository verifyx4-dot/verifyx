import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-gray-800">
        <h1 className="text-3xl font-bold text-blue-500">
          VerifyX
        </h1>

        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-blue-400 transition">
            Home
          </Link>

          <Link href="#features" className="hover:text-blue-400 transition">
            Features
          </Link>

          <Link href="/login" className="hover:text-blue-400 transition">
            Login
          </Link>

          <Link
            href="/signup"
            className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700 transition"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
          Verify Before
          <br />
          You Trust
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-400">
          VerifyX helps you verify websites, QR codes, fake news,
          images and digital content before you trust or share them.
        </p>

        <div className="mt-10 flex gap-4">

          <Link
            href="/signup"
            className="rounded-xl bg-blue-600 px-8 py-3 font-semibold hover:bg-blue-700 transition"
          >
            Get Started
          </Link>

          <Link
            href="#features"
            className="rounded-xl border border-white px-8 py-3 font-semibold hover:bg-white hover:text-black transition"
          >
            Learn More
          </Link>

        </div>

      </section>

      {/* Features */}
      <section
        id="features"
        className="grid gap-8 px-8 pb-20 md:grid-cols-3"
      >

        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8">
          <div className="mb-4 text-4xl">🛡️</div>

          <h2 className="text-2xl font-bold">
            Website Verification
          </h2>

          <p className="mt-3 text-gray-400">
            Check whether any website is genuine or suspicious before opening it.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8">
          <div className="mb-4 text-4xl">📱</div>

          <h2 className="text-2xl font-bold">
            QR Code Scanner
          </h2>

          <p className="mt-3 text-gray-400">
            Scan QR codes safely and detect dangerous links instantly.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8">
          <div className="mb-4 text-4xl">🤖</div>

          <h2 className="text-2xl font-bold">
            AI Fake Detection
          </h2>

          <p className="mt-3 text-gray-400">
            Detect fake news, edited images and suspicious online content using AI.
          </p>
        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500">
        © 2026 VerifyX. All rights reserved.
      </footer>

    </main>
  );
}