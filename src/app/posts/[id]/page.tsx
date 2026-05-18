import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

export const revalidate = 3600; // revalidate every hour

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;

  const { data: post, error } = await supabase
    .from('posts')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !post) {
    notFound();
  }

  return (
    <article className="bg-white min-h-screen">
      {/* Article Header */}
      <header className="py-16 px-6 sm:px-10 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-accent">
              {post.category}
            </span>
          </div>
          <h1 className="text-[36px] sm:text-[54px] font-[800] leading-[1.05] tracking-tighter text-black uppercase mb-8">
            {post.title}
          </h1>
          <div className="flex items-center gap-6 text-[10px] font-bold uppercase text-[#999] tracking-widest pb-2">
            <span className="text-black">BY {post.author}</span>
            <span>{new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      {post.thumbnail_url && (
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 py-10">
          <div className="relative aspect-[21/9] overflow-hidden bg-[#F5F5F5]">
            <Image
              src={post.thumbnail_url}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      )}

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-6 sm:px-10 py-12">
        <div 
          className="prose prose-zinc max-w-none 
            prose-p:text-[15px] prose-p:leading-[1.6] prose-p:text-black/90 prose-p:font-normal
            prose-headings:text-black prose-headings:font-[800] prose-headings:uppercase prose-headings:tracking-tight
            prose-strong:font-bold prose-strong:text-black
            prose-blockquote:border-l-2 prose-blockquote:border-black prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-lg
            prose-img:rounded-none prose-img:border prose-img:border-border"
        >
          <div dangerouslySetInnerHTML={{ __html: post.body }} />
        </div>

        {/* Article Footer */}
        <footer className="mt-20 pt-10 border-t border-border">
          <div className="flex justify-between items-center">
            <Link 
              href="/"
              className="text-[11px] font-[800] uppercase tracking-widest text-black hover:underline flex items-center gap-2"
            >
              ← Back to home
            </Link>
          </div>
        </footer>
      </div>
    </article>
  );
}
