export interface Post {
  id: string;
  title: string;
  body: string;
  category: Category;
  thumbnail_url: string;
  excerpt: string;
  author: string;
  created_at: string;
  published: boolean;
}

export type Category = 
  | 'Interviews' 
  | 'Inner Game' 
  | 'Science' 
  | 'Body & Prep' 
  | 'Failure Rituals';

export const CATEGORIES: Category[] = [
  'Interviews',
  'Inner Game',
  'Science',
  'Body & Prep',
  'Failure Rituals',
];
