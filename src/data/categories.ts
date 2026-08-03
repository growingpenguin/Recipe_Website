import type { Category, TopicMeta } from '../types';

export const categories: Category[] = [
  {
    id: 'breakfast',
    name: 'Breakfast',
    blurb: 'Slow mornings, soft eggs, and things worth waking for.',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'lunch',
    name: 'Lunch',
    blurb: 'Midday plates that hold their own without weighing you down.',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'dinner',
    name: 'Dinner',
    blurb: 'The evening table — braises, roasts, and long, unhurried simmers.',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'desserts',
    name: 'Desserts',
    blurb: 'Restrained sweetness, proper technique, and a great deal of butter.',
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'vegetarian',
    name: 'Vegetarian',
    blurb: 'Vegetables treated as the main event rather than the afterthought.',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'baking',
    name: 'Baking',
    blurb: 'Flour, patience, and the quiet satisfaction of a good crumb.',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'quick',
    name: 'Quick meals',
    blurb: 'Forty minutes or less, with none of the compromises you expect.',
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=70',
  },
];

export const categoryById = new Map(categories.map((c) => [c.id, c]));

export const topics: TopicMeta[] = [
  {
    id: 'knife-skills',
    name: 'Knife skills',
    blurb: 'Grip, posture, and the cuts that make everything else faster.',
  },
  {
    id: 'sauce-making',
    name: 'Sauce making',
    blurb: 'Emulsions, reductions, and how to rescue a broken one.',
  },
  {
    id: 'baking',
    name: 'Baking techniques',
    blurb: 'Lamination, tempering, and reading dough by feel.',
  },
  {
    id: 'meat',
    name: 'Meat preparation',
    blurb: 'Trussing, resting, searing, and cooking to temperature.',
  },
  {
    id: 'pasta',
    name: 'Pasta making',
    blurb: 'Dough hydration, rolling, and shaping by hand.',
  },
  {
    id: 'presentation',
    name: 'Food presentation',
    blurb: 'Height, negative space, and knowing when to stop.',
  },
  {
    id: 'basics',
    name: 'Kitchen basics',
    blurb: 'Seasoning, heat control, and the habits professionals never skip.',
  },
];

export const topicById = new Map(topics.map((t) => [t.id, t]));
