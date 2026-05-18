import Link from 'next/link';
import Image from 'next/image';
import { Post } from '@/types';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.id}`} className="group block mb-10">
      <article className="space-y-3">
        {post.thumbnail_url && (
          <div className="relative aspect-[16/10] overflow-hidden bg-[#F5F5F5]">
            <Image
              src={post.thumbnail_url}
              alt={post.title}
              fill
              className="object-cover transition-none"
            />
          </div>
        )}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-accent">
              {post.category}
            </span>
          </div>
          
          <h3 className="text-[22px] font-[800] leading-[1.1] text-black group-hover:underline">
            {post.title}
          </h3>
          
          <p className="text-[15px] font-normal leading-[1.6] text-black/80 line-clamp-2">
            {post.excerpt}
          </p>

          <div className="pt-1">
            <span className="text-[10px] font-medium uppercase text-[#999] tracking-wider">
              {new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
