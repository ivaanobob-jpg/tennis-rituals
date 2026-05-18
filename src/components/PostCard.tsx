import Link from 'next/link';
import Image from 'next/image';
import { Post } from '@/types';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.id}`} className="group block">
      <article className="space-y-4">
        {post.thumbnail_url && (
          <div className="relative aspect-video overflow-hidden bg-zinc-100 dark:bg-zinc-900">
            <Image
              src={post.thumbnail_url}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-zinc-500">
            <span>{post.category}</span>
            <span className="h-1 w-1 rounded-full bg-zinc-300" />
            <span>{new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <h3 className="text-xl font-serif font-bold group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
            {post.title}
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 line-clamp-2 text-sm leading-relaxed">
            {post.excerpt}
          </p>
        </div>
      </article>
    </Link>
  );
}
