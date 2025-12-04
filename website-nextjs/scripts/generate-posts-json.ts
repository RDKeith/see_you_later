/**
 * Script to generate static posts.json for client-side use
 * Run with: npx ts-node --esm scripts/generate-posts-json.ts
 */

import * as fs from 'fs';
import * as path from 'path';

const POSTS_DIRECTORY = path.join(process.cwd(), 'public/posts');
const OUTPUT_FILE = path.join(process.cwd(), 'public/data/posts.json');

interface Post {
  slug: string;
  title: string;
  excerpt: string;
  categories: string[];
  readingTime: number;
  wordCount: number;
}

function generateSlug(filename: string): string {
  return filename
    .replace('.txt', '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

function generateExcerpt(content: string, length: number = 200): string {
  const cleaned = content.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= length) return cleaned;
  const truncated = cleaned.substring(0, length);
  const lastSpace = truncated.lastIndexOf(' ');
  return truncated.substring(0, lastSpace) + '...';
}

function extractCategories(content: string): string[] {
  const lowerContent = content.toLowerCase();
  const categories: string[] = [];

  const categoryKeywords: Record<string, string[]> = {
    'Faith & Trust': ['faith', 'trust', 'believe'],
    'Healing Journey': ['heal', 'cancer', 'treatment', 'pain'],
    'Scripture': ['scripture', 'bible', 'verse', 'psalm'],
    'Encouragement': ['encourage', 'hope', 'strength'],
    'Christian Living': ['living', 'life', 'walk', 'journey'],
    'Prayer': ['pray', 'prayer', 'worship'],
    'Hope': ['hope', 'future', 'promise'],
  };

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    for (const keyword of keywords) {
      if (lowerContent.includes(keyword)) {
        categories.push(category);
        break;
      }
    }
  }

  return categories.length > 0 ? categories.slice(0, 3) : ['Christian Living'];
}

function main() {
  const filenames = fs.readdirSync(POSTS_DIRECTORY);

  const posts: Post[] = filenames
    .filter(f => f.endsWith('.txt'))
    .map(filename => {
      const filePath = path.join(POSTS_DIRECTORY, filename);
      const content = fs.readFileSync(filePath, 'utf8');
      const wordCount = content.split(/\s+/).filter(w => w.length > 0).length;

      return {
        slug: generateSlug(filename),
        title: filename.replace('.txt', ''),
        excerpt: generateExcerpt(content),
        categories: extractCategories(content),
        readingTime: Math.max(1, Math.ceil(wordCount / 200)),
        wordCount,
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));

  // Ensure output directory exists
  const outputDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(posts, null, 2));
  console.log(`Generated ${posts.length} posts to ${OUTPUT_FILE}`);
}

main();
