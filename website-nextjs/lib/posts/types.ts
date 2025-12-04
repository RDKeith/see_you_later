export interface Post {
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  categories: string[];
  wordCount: number;
  readingTime: number; // minutes
}

export interface PaginatedPosts {
  posts: Post[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface SearchIndex {
  posts: SearchablePost[];
}

export interface SearchablePost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  categories: string[];
}

export type Category =
  | 'Faith & Trust'
  | 'Healing Journey'
  | 'Scripture'
  | 'Encouragement'
  | 'Christian Living'
  | 'Prayer'
  | 'Hope';
