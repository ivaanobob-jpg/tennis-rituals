import Link from 'next/link';

export default function Navbar() {
  const navLinkStyles = "text-[11px] font-medium uppercase tracking-[0.1em] text-black hover:underline transition-none px-1 py-2";

  return (
    <nav className="border-b border-border bg-white sticky top-0 z-50 w-full">
      <div className="px-6 sm:px-10">
        <div className="flex justify-between h-14 items-center">
          <div className="flex-shrink-0">
            <Link href="/" className="text-[18px] font-extrabold tracking-tighter leading-none">
              TENNIS RITUALS
            </Link>
          </div>
          <div className="hidden sm:flex sm:space-x-8 items-center h-full">
            <Link href="/categories" className={navLinkStyles}>
              Categories
            </Link>
            <Link href="/about" className={navLinkStyles}>
              About
            </Link>
          </div>
          <div className="flex items-center">
             {/* Search or Menu icon could go here */}
          </div>
        </div>
      </div>
    </nav>
  );
}
