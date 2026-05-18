export default function Footer() {
  return (
    <footer className="bg-white border-t border-zinc-200 dark:bg-black dark:border-zinc-800 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="text-lg font-serif font-bold tracking-tight">TENNIS RITUALS</h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
              A serious publication focused on the habits, routines, and mental preparation of elite tennis players.
            </p>
          </div>
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} Tennis Rituals. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
