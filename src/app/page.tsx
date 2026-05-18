import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import PostCard from '@/components/PostCard';
import { Post } from '@/types';

export const revalidate = 3600; // revalidate every hour

export default async function Home() {
  const { data: posts, error } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })
    .limit(3);

  if (error) {
    console.error('Error fetching posts:', error);
  }

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-16 px-6 sm:px-10 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <h1 className="text-[40px] sm:text-[64px] font-[800] leading-[1.05] tracking-tighter text-black uppercase">
              The rituals behind <br />
              <span className="text-black/40">the championship point.</span>
            </h1>
            <p className="mt-8 text-[18px] sm:text-[22px] text-black/60 max-w-2xl leading-tight font-medium">
              A serious publication exploring the habits, routines, superstitions, and mental 
              preparation of tennis players from semi-pro to elite level.
            </p>
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="py-12 px-6 sm:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10 pb-4 border-b border-border">
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-accent mb-1">Latest Articles</h2>
              <h3 className="text-[28px] font-[800] text-black uppercase tracking-tight">Recent Rituals</h3>
            </div>
            <Link 
              href="/categories" 
              className="text-[11px] font-bold uppercase tracking-widest text-black hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-16">
            {posts && posts.length > 0 ? (
              posts.map((post: Post) => (
                <PostCard key={post.id} post={post} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center border border-dashed border-border">
                <p className="text-[#999] text-[13px] uppercase tracking-widest">No posts found.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-6 sm:px-10 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-md">
            <h2 className="text-[24px] font-[800] uppercase tracking-tight mb-4">Deepen your game.</h2>
            <p className="text-[15px] text-black/60 mb-8 leading-relaxed">
              Get the latest interviews and science-backed ritual analysis delivered twice a month.
            </p>
            <div className="flex flex-col sm:flex-row gap-0">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="flex-grow px-4 py-3 bg-[#F5F5F5] border border-border border-r-0 text-[11px] font-bold tracking-widest outline-none focus:bg-white"
              />
              <button className="px-8 py-3 bg-black text-white text-[11px] font-[800] uppercase tracking-[0.2em] hover:bg-accent transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
