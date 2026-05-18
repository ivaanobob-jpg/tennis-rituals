'use server';

import { supabase } from '@/lib/supabase';
import { Post } from '@/types';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'tennis-ritual-admin';

export async function login(password: string) {
  if (password === ADMIN_PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set('admin_session', 'true', { 
      httpOnly: true, 
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/'
    });
    return { success: true };
  }
  return { success: false, error: 'Invalid password' };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_session');
}

export async function checkAuth() {
  const cookieStore = await cookies();
  return cookieStore.get('admin_session')?.value === 'true';
}

export async function createPost(formData: FormData) {
  if (!(await checkAuth())) throw new Error('Unauthorized');

  const postData = {
    title: formData.get('title') as string,
    body: formData.get('body') as string,
    category: formData.get('category') as string,
    thumbnail_url: formData.get('thumbnail_url') as string,
    excerpt: formData.get('excerpt') as string,
    author: formData.get('author') as string,
    published: formData.get('published') === 'on',
  };

  const { data, error } = await supabase
    .from('posts')
    .insert([postData])
    .select()
    .single();

  if (error) {
    console.error('Error creating post:', error);
    return { success: false, error: error.message };
  }

  revalidatePath('/');
  revalidatePath('/categories');
  return { success: true, data };
}

export async function updatePost(id: string, formData: FormData) {
  if (!(await checkAuth())) throw new Error('Unauthorized');

  const postData = {
    title: formData.get('title') as string,
    body: formData.get('body') as string,
    category: formData.get('category') as string,
    thumbnail_url: formData.get('thumbnail_url') as string,
    excerpt: formData.get('excerpt') as string,
    author: formData.get('author') as string,
    published: formData.get('published') === 'on',
  };

  const { data, error } = await supabase
    .from('posts')
    .update(postData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating post:', error);
    return { success: false, error: error.message };
  }

  revalidatePath('/');
  revalidatePath('/categories');
  revalidatePath(`/posts/${id}`);
  return { success: true, data };
}

export async function deletePost(id: string) {
  if (!(await checkAuth())) throw new Error('Unauthorized');

  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting post:', error);
    return { success: false, error: error.message };
  }

  revalidatePath('/');
  revalidatePath('/categories');
  return { success: true };
}
