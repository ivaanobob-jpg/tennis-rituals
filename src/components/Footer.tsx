import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-border py-16 px-6 sm:px-10 text-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs">
            <h2 className="text-[18px] font-[800] tracking-tighter leading-none mb-4">TENNIS RITUALS</h2>
            <p className="text-[13px] text-black/60 leading-normal font-medium">
              A serious publication focused on the habits, routines, and mental preparation of elite tennis players.
            </p>
          </div>
          
          <div className="flex flex-col items-start md:items-end gap-6">
            <div className="flex gap-8">
              <Link href="/categories" className="text-[11px] font-bold uppercase tracking-widest hover:underline">Categories</Link>
              <Link href="/about" className="text-[11px] font-bold uppercase tracking-widest hover:underline">About</Link>
            </div>
            
            <div className="flex flex-col items-start md:items-end gap-2">
              <div className="text-[10px] font-bold uppercase text-[#999] tracking-widest">
                © {new Date().getFullYear()} Tennis Rituals.
              </div>
              <Link href="/admin" className="text-[10px] font-bold uppercase text-[#999] tracking-widest hover:text-black hover:underline">
                Admin Access
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
