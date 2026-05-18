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
    <article className="bg-white dark:bg-black min-h-screen">
      {/* Article Header */}
      <header className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-100 dark:border-zinc-900">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block px-3 py-1 bg-zinc-100 dark:bg-zinc-900 text-xs font-medium uppercase tracking-wider text-zinc-500 rounded-full mb-6">
            {post.category}
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold leading-tight tracking-tight text-zinc-900 dark:text-zinc-50 mb-8">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-4 text-sm text-zinc-500">
            <span className="font-medium text-zinc-900 dark:text-zinc-50">{post.author}</span>
            <span className="h-1 w-1 rounded-full bg-zinc-300" />
            <span>{new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      {post.thumbnail_url && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="relative aspect-[21/9] overflow-hidden bg-zinc-100 dark:bg-zinc-900 rounded-lg">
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
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div 
          className="prose prose-lg dark:prose-invert prose-zinc prose-serif max-w-none 
            prose-headings:font-serif prose-headings:font-bold 
            prose-p:leading-relaxed prose-p:text-zinc-800 dark:prose-p:text-zinc-300
            prose-blockquote:italic prose-blockquote:border-l-4 prose-blockquote:border-zinc-300
            prose-img:rounded-lg"
        >
          {/* We're using dangerouslySetInnerHTML because we'll likely store markdown/html from the admin editor */}
          <div dangerouslySetInnerHTML={{ __html: post.body }} />
        </div>

        {/* Article Footer */}
        <footer className="mt-16 pt-8 border-t border-zinc-100 dark:border-zinc-900">
          <div className="flex justify-between items-center">
            <Link 
              href="/"
              className="text-sm font-medium text-zinc-500 hover:text-black dark:hover:text-white flex items-center gap-2 transition-colors"
            >
              ← Back to home
            </Link>
            <div className="flex gap-4">
              {/* Share links could go here */}
            </div>
          </div>
        </footer>
      </div>
    </article>
  );
}
