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
      className="text-black hover:text-accent transition-colors disabled:opacity-50"
    >
      {loading ? 'Deleting...' : 'Delete'}
    </button>
  );
}
