'use client';

import { logout } from '@/lib/actions';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="px-6 py-2 border border-border text-[11px] font-bold uppercase tracking-widest text-[#999] hover:text-black transition-colors"
    >
      Logout
    </button>
  );
}
