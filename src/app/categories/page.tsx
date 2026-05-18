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
    <div className="bg-white min-h-screen py-16 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 border-b border-border pb-8">
          <h1 className="text-[40px] font-[800] text-black uppercase tracking-tight mb-8">Archive</h1>
          
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <Link
              href="/categories"
              className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:underline ${
                !category 
                  ? 'text-accent' 
                  : 'text-black'
              }`}
            >
              All
            </Link>
            {CATEGORIES.map((cat: Category) => (
              <Link
                key={cat}
                href={`/categories?category=${encodeURIComponent(cat)}`}
                className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:underline ${
                  category === cat
                    ? 'text-accent' 
                    : 'text-black'
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
        </header>

        {posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {posts.map((post: Post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center border border-dashed border-border">
            <p className="text-[#999] text-[13px] uppercase tracking-widest font-bold">No posts found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
