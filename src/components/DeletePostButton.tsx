'use client';

import { deletePost } from '@/lib/actions';
import { useState } from 'react';

export default function DeletePostButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this post?')) return;
    
    setLoading(true);
    const res = await deletePost(id);
    if (!res.success) {
      alert(res.error || 'Failed to delete');
    }
    setLoading(false);
  }

  return (
    <button 
      onClick={handleDelete}
      disabled={loading}
      className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 transition-colors disabled:opacity-50"
    >
      {loading ? 'Deleting...' : 'Delete'}
    </button>
  );
}
