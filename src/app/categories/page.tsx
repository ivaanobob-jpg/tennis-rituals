import { supabase } from '@/lib/supabase';
import PostCard from '@/components/PostCard';
import { Post, CATEGORIES, Category } from '@/types';
import Link from 'next/link';

export const revalidate = 3600;

interface CategoriesPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function CategoriesPage({ searchParams }: CategoriesPageProps) {
  const { category } = await searchParams;
  
  let query = supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false });

  if (category) {
    query = query.eq('category', category);
  }

  const { data: posts, error } = await query;

  if (error) {
    console.error('Error fetching posts:', error);
  }

  return (
    <div className="bg-white dark:bg-black min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-serif font-bold text-zinc-900 dark:text-zinc-50 mb-6">Archive</h1>
          
          <div className="flex flex-wrap gap-2">
            <Link
              href="/categories"
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                !category 
                  ? 'bg-black text-white dark:bg-white dark:text-black' 
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
              }`}
            >
              All
            </Link>
            {CATEGORIES.map((cat: Category) => (
              <Link
                key={cat}
                href={`/categories?category=${encodeURIComponent(cat)}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === cat
                    ? 'bg-black text-white dark:bg-white dark:text-black' 
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
        </header>

        {posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post: Post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg">
            <p className="text-zinc-500">No posts found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
