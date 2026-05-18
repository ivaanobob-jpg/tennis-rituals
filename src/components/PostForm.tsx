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

  return (
    <form action={handleSubmit} className="space-y-8 bg-white dark:bg-zinc-900 p-8 rounded-lg shadow-sm border border-zinc-100 dark:border-zinc-800">
      {error && (
        <div className="p-4 bg-red-50 text-red-500 text-sm rounded-md border border-red-100">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              id="title"
              required
              defaultValue={post?.title}
              className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 dark:bg-black rounded-md focus:ring-zinc-500 focus:border-zinc-500 outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="author" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Author
            </label>
            <input
              type="text"
              name="author"
              id="author"
              required
              defaultValue={post?.author}
              className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 dark:bg-black rounded-md focus:ring-zinc-500 focus:border-zinc-500 outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Category
            </label>
            <select
              name="category"
              id="category"
              required
              defaultValue={post?.category || CATEGORIES[0]}
              className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 dark:bg-black rounded-md focus:ring-zinc-500 focus:border-zinc-500 outline-none transition-colors"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="thumbnail_url" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Thumbnail URL
            </label>
            <input
              type="url"
              name="thumbnail_url"
              id="thumbnail_url"
              defaultValue={post?.thumbnail_url}
              className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 dark:bg-black rounded-md focus:ring-zinc-500 focus:border-zinc-500 outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="excerpt" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Excerpt
            </label>
            <textarea
              name="excerpt"
              id="excerpt"
              rows={3}
              required
              defaultValue={post?.excerpt}
              className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 dark:bg-black rounded-md focus:ring-zinc-500 focus:border-zinc-500 outline-none transition-colors"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="published"
              id="published"
              defaultChecked={post?.published}
              className="h-4 w-4 text-zinc-600 focus:ring-zinc-500 border-zinc-300 rounded"
            />
            <label htmlFor="published" className="ml-2 block text-sm text-zinc-700 dark:text-zinc-300">
              Published
            </label>
          </div>
        </div>

        <div>
          <label htmlFor="body" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
            Body (HTML supported)
          </label>
          <textarea
            name="body"
            id="body"
            rows={20}
            required
            defaultValue={post?.body}
            className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 dark:bg-black rounded-md focus:ring-zinc-500 focus:border-zinc-500 outline-none font-mono text-sm transition-colors"
          />
        </div>
      </div>

      <div className="flex justify-end gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
        <Link
          href="/admin"
          className="px-6 py-2 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 font-medium rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={loading}
          className="px-8 py-2 bg-black dark:bg-white text-white dark:text-black font-medium rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors disabled:opacity-50"
        >
          {loading ? 'Saving...' : post ? 'Update Post' : 'Create Post'}
        </button>
      </div>
    </form>
  );
}
