import { checkAuth } from '@/lib/actions';
import LoginForm from '@/components/LoginForm';
import PostForm from '@/components/PostForm';

export default async function NewPostPage() {
  const isAuth = await checkAuth();

  if (!isAuth) {
    return <LoginForm />;
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-serif font-bold text-zinc-900 dark:text-zinc-50">Create New Post</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">Craft a new story for Tennis Rituals.</p>
        </header>

        <PostForm />
      </div>
    </div>
  );
}
