import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-zinc-200 dark:bg-black dark:border-zinc-800 py-12 text-zinc-500 dark:text-zinc-400">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="text-lg font-serif font-bold tracking-tight text-black dark:text-white">TENNIS RITUALS</h2>
            <p className="mt-2 text-sm max-w-xs">
              A serious publication focused on the habits, routines, and mental preparation of elite tennis players.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="text-sm">
              © {new Date().getFullYear()} Tennis Rituals. All rights reserved.
            </div>
            <Link href="/admin" className="text-xs hover:text-black dark:hover:text-white transition-colors">
              Admin Access
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
