import type { Category } from './types';

// Keywords that indicate each category
const categoryKeywords: Record<Category, string[]> = {
  'Faith & Trust': [
    'faith', 'trust', 'believe', 'belief', 'faithful', 'trusting',
    'confidence', 'rely', 'depend', 'assurance'
  ],
  'Healing Journey': [
    'heal', 'healing', 'cancer', 'treatment', 'surgery', 'doctor',
    'hospital', 'pain', 'suffering', 'illness', 'sick', 'recovery',
    'chemo', 'radiation', 'diagnosis', 'medical'
  ],
  'Scripture': [
    'scripture', 'bible', 'verse', 'psalm', 'proverbs', 'john',
    'matthew', 'luke', 'mark', 'paul', 'corinthians', 'romans',
    'genesis', 'exodus', 'isaiah', 'jeremiah', 'hebrews', 'james',
    'peter', 'ephesians', 'philippians', 'colossians', 'thessalonians',
    'timothy', 'revelation', 'acts', 'galatians'
  ],
  'Encouragement': [
    'encourage', 'hope', 'strength', 'strong', 'courage', 'brave',
    'overcome', 'victory', 'triumph', 'persevere', 'endure', 'comfort',
    'uplifting', 'inspire', 'inspiring'
  ],
  'Christian Living': [
    'living', 'life', 'daily', 'walk', 'journey', 'obey', 'obedience',
    'serve', 'service', 'ministry', 'church', 'worship', 'praise',
    'disciple', 'follow', 'following'
  ],
  'Prayer': [
    'pray', 'prayer', 'praying', 'intercede', 'intercession',
    'petition', 'supplication', 'worship', 'devotion', 'devotional'
  ],
  'Hope': [
    'hope', 'hopeful', 'hopefully', 'future', 'promise', 'promises',
    'eternal', 'heaven', 'glory', 'resurrection', 'light', 'joy'
  ]
};

// Manual overrides for specific posts (slug -> categories)
const categoryOverrides: Record<string, Category[]> = {
  'grace': ['Faith & Trust', 'Encouragement'],
  'see-you-later': ['Hope', 'Faith & Trust'],
  'hopefully': ['Hope', 'Encouragement'],
  'casualties-of-war': ['Healing Journey', 'Faith & Trust'],
  'a-bouquet-of-belief': ['Faith & Trust', 'Encouragement'],
  'how-great-is-our-god': ['Scripture', 'Prayer'],
};

/**
 * Extract categories from post content based on keyword matching
 */
export function extractCategories(slug: string, content: string): Category[] {
  // Check for manual override first
  if (categoryOverrides[slug]) {
    return categoryOverrides[slug];
  }

  const lowerContent = content.toLowerCase();
  const matchedCategories: { category: Category; score: number }[] = [];

  // Score each category based on keyword matches
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    let score = 0;
    for (const keyword of keywords) {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      const matches = lowerContent.match(regex);
      if (matches) {
        score += matches.length;
      }
    }
    if (score > 0) {
      matchedCategories.push({ category: category as Category, score });
    }
  }

  // Sort by score and take top 2-3 categories
  matchedCategories.sort((a, b) => b.score - a.score);
  const topCategories = matchedCategories.slice(0, 3).map(c => c.category);

  // If no categories matched, default to Christian Living
  if (topCategories.length === 0) {
    return ['Christian Living'];
  }

  return topCategories;
}

/**
 * Get all available categories
 */
export function getAllCategories(): Category[] {
  return [
    'Faith & Trust',
    'Healing Journey',
    'Scripture',
    'Encouragement',
    'Christian Living',
    'Prayer',
    'Hope'
  ];
}
