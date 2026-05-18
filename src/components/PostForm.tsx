'use client';

import { useState } from 'react';
import { createPost, updatePost } from '@/lib/actions';
import { useRouter } from 'next/navigation';
import { Post, CATEGORIES } from '@/types';
import Link from 'next/link';

interface PostFormProps {
  post?: Post;
}

export default function PostForm({ post }: PostFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError('');

    const res = post 
      ? await updatePost(post.id, formData)
      : await createPost(formData);

    if (res.success) {
      router.push('/admin');
      router.refresh();
    } else {
      setError(res.error || 'Something went wrong');
      setLoading(false);
    }
  }

  const labelStyles = "block text-[10px] font-bold uppercase tracking-[0.15em] text-black mb-2";
  const inputStyles = "w-full px-4 py-3 bg-[#F5F5F5] border border-border text-[13px] font-medium outline-none focus:bg-white focus:border-black transition-colors";

  return (
    <form action={handleSubmit} className="space-y-12">
      {error && (
        <div className="p-4 bg-accent/10 text-accent text-[11px] font-bold uppercase tracking-widest border border-accent/20">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1 space-y-8">
          <div>
            <label htmlFor="title" className={labelStyles}>Title</label>
            <input
              type="text"
              name="title"
              id="title"
              required
              defaultValue={post?.title}
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="author" className={labelStyles}>Author</label>
            <input
              type="text"
              name="author"
              id="author"
              required
              defaultValue={post?.author}
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="category" className={labelStyles}>Category</label>
            <select
              name="category"
              id="category"
              required
              defaultValue={post?.category || CATEGORIES[0]}
              className={inputStyles}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="thumbnail_url" className={labelStyles}>Thumbnail URL</label>
            <input
              type="url"
              name="thumbnail_url"
              id="thumbnail_url"
              defaultValue={post?.thumbnail_url}
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="excerpt" className={labelStyles}>Excerpt</label>
            <textarea
              name="excerpt"
              id="excerpt"
              rows={4}
              required
              defaultValue={post?.excerpt}
              className={inputStyles}
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="published"
              id="published"
              defaultChecked={post?.published}
              className="h-4 w-4 accent-black border-border rounded-none"
            />
            <label htmlFor="published" className="text-[11px] font-bold uppercase tracking-widest text-black">
              Published
            </label>
          </div>
        </div>

        <div className="lg:col-span-2">
          <label htmlFor="body" className={labelStyles}>Body (HTML supported)</label>
          <textarea
            name="body"
            id="body"
            rows={25}
            required
            defaultValue={post?.body}
            className={`${inputStyles} font-mono text-[12px] leading-relaxed`}
          />
        </div>
      </div>

      <div className="flex justify-end gap-6 pt-10 border-t border-border">
        <Link
          href="/admin"
          className="text-[11px] font-bold uppercase tracking-widest text-[#999] hover:text-black hover:underline py-3"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={loading}
          className="px-10 py-3 bg-black text-white text-[11px] font-[800] uppercase tracking-[0.2em] hover:bg-accent transition-colors disabled:opacity-50"
        >
          {loading ? 'Saving...' : post ? 'Update Post' : 'Create Post'}
        </button>
      </div>
    </form>
  );
}
