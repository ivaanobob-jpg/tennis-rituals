import { checkAuth } from '@/lib/actions';
import LoginForm from '@/components/LoginForm';
import PostForm from '@/components/PostForm';

export default async function NewPostPage() {
  const isAuth = await checkAuth();

  if (!isAuth) {
    return <LoginForm />;
  }

  return (
    <div className="min-h-screen bg-white py-16 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 pb-6 border-b border-border">
          <h1 className="text-[32px] font-[800] text-black uppercase tracking-tight">Create New Post</h1>
          <p className="mt-1 text-[11px] font-bold uppercase text-[#999] tracking-widest">Craft a new story for Tennis Rituals.</p>
        </header>

        <PostForm />
      </div>
    </div>
  );
}
