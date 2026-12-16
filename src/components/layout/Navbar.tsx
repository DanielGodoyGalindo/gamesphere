
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full border-b border-slate-800 bg-slate-900">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🎮</span>
          <span className="text-xl font-bold text-white">
            Game<span className="text-sky-400">Sphere</span>
          </span>
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-slate-300 transition hover:text-sky-400">
            Home
          </Link>

          <Link
            href="/games"
            className="text-sm font-medium text-slate-300 transition hover:text-sky-400">
            Explore
          </Link>

          <Link
            href="/library"
            className="text-sm font-medium text-slate-300 transition hover:text-sky-400">
            My Library
          </Link>
        </div>

        {/* User actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-slate-300 transition hover:text-white">
            Log in
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400">
            Sign up
          </Link>
        </div>

      </nav>
    </header>
  );
}
