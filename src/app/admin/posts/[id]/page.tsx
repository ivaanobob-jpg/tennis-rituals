import { checkAuth } from '@/lib/actions';
import LoginForm from '@/components/LoginForm';
import PostForm from '@/components/PostForm';
import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const isAuth = await checkAuth();

  if (!isAuth) {
    return <LoginForm />;
  }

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
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-serif font-bold text-zinc-900 dark:text-zinc-50">Edit Post</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">Refine your editorial content.</p>
        </header>

        <PostForm post={post} />
      </div>
    </div>
  );
}
