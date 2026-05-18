import { checkAuth } from '@/lib/actions';
import LoginForm from '@/components/LoginForm';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { Post } from '@/types';
import DeletePostButton from '@/components/DeletePostButton';
import LogoutButton from '@/components/LogoutButton';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const isAuth = await checkAuth();

  if (!isAuth) {
    return <LoginForm />;
  }

  const { data: posts, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-white py-16 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-end mb-12 pb-6 border-b border-border">
          <div>
            <h1 className="text-[32px] font-[800] text-black uppercase tracking-tight">Admin Dashboard</h1>
            <p className="mt-1 text-[11px] font-bold uppercase text-[#999] tracking-widest">Manage your publication and posts.</p>
          </div>
          <div className="flex gap-4">
            <LogoutButton />
            <Link 
              href="/admin/posts/new"
              className="px-6 py-2 bg-black text-white text-[11px] font-bold uppercase tracking-widest hover:bg-accent transition-colors"
            >
              New Post
            </Link>
          </div>
        </header>

        <div className="bg-white border border-border overflow-hidden">
          <table className="min-w-full divide-y divide-border">
            <thead className="bg-[#F5F5F5]">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-[10px] font-bold text-black uppercase tracking-[0.15em]">
                  Post
                </th>
                <th scope="col" className="px-6 py-4 text-left text-[10px] font-bold text-black uppercase tracking-[0.15em]">
                  Category
                </th>
                <th scope="col" className="px-6 py-4 text-left text-[10px] font-bold text-black uppercase tracking-[0.15em]">
                  Status
                </th>
                <th scope="col" className="px-6 py-4 text-left text-[10px] font-bold text-black uppercase tracking-[0.15em]">
                  Date
                </th>
                <th scope="col" className="relative px-6 py-4">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-border">
              {posts && posts.length > 0 ? (
                posts.map((post: Post) => (
                  <tr key={post.id} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="text-[14px] font-bold text-black truncate max-w-xs uppercase">
                        {post.title}
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-accent">
                        {post.category}
                      </span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className={`text-[10px] font-bold uppercase tracking-widest ${
                        post.published 
                          ? 'text-green-600' 
                          : 'text-orange-500'
                      }`}>
                        {post.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-[10px] font-bold uppercase text-[#999] tracking-widest">
                      {new Date(post.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-right text-[11px] font-bold uppercase tracking-widest space-x-6">
                      <Link href={`/admin/posts/${post.id}`} className="text-black hover:underline">
                        Edit
                      </Link>
                      <DeletePostButton id={post.id} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-[#999] text-[11px] font-bold uppercase tracking-widest">
                    No posts yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
