import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-serif font-bold tracking-tight">
              TENNIS RITUALS
            </Link>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            <Link 
              href="/categories" 
              className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white px-1 pt-1 text-sm font-medium"
            >
              Categories
            </Link>
            <Link 
              href="/about" 
              className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white px-1 pt-1 text-sm font-medium"
            >
              About
            </Link>
          </div>
          <div className="flex items-center">
             {/* Mobile menu button would go here */}
          </div>
        </div>
      </div>
    </nav>
  );
}
