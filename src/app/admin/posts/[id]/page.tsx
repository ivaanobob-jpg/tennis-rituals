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
    <div className="min-h-screen bg-white py-16 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 pb-6 border-b border-border">
          <h1 className="text-[32px] font-[800] text-black uppercase tracking-tight">Edit Post</h1>
          <p className="mt-1 text-[11px] font-bold uppercase text-[#999] tracking-widest">Refine your editorial content.</p>
        </header>

        <PostForm post={post} />
      </div>
    </div>
  );
}
