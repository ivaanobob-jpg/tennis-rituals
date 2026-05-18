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
      className="px-6 py-2 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 font-medium rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
    >
      Logout
    </button>
  );
}
