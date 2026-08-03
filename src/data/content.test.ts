import { describe, it, expect } from 'vitest';
import { recipes, recipeBySlug } from './recipes';
import { tutorials } from './tutorials';
import { categories, topics } from './categories';

const categoryIds = new Set(categories.map((c) => c.id));
const topicIds = new Set(topics.map((t) => t.id));
const recipeSlugs = new Set(recipes.map((r) => r.slug));

/**
 * Content integrity: every cross-reference in the data files must resolve, so
 * no card, related-recipe link or category chip can ever point at a dead route.
 */
describe('recipe content', () => {
  it('has unique slugs', () => {
    expect(recipeSlugs.size).toBe(recipes.length);
  });

  it('only uses known categories', () => {
    for (const recipe of recipes) {
      expect(categoryIds).toContain(recipe.category);
      for (const extra of recipe.alsoIn ?? []) {
        expect(categoryIds).toContain(extra);
      }
    }
  });

  it('links only to recipes that exist, and never to itself', () => {
    for (const recipe of recipes) {
      for (const slug of recipe.relatedSlugs) {
        expect(recipeSlugs).toContain(slug);
        expect(slug).not.toBe(recipe.slug);
      }
    }
  });

  it('has the content every recipe page renders', () => {
    for (const recipe of recipes) {
      expect(recipe.intro.length).toBeGreaterThan(0);
      expect(recipe.ingredientGroups.length).toBeGreaterThan(0);
      expect(recipe.stages.length).toBeGreaterThan(0);
      expect(recipe.chefTips.length).toBeGreaterThan(0);
      expect(recipe.commonMistakes.length).toBeGreaterThan(0);
      expect(recipe.equipment.length).toBeGreaterThan(0);
      expect(recipe.imageAlt.length).toBeGreaterThan(0);
      expect(recipe.rating).toBeGreaterThan(0);
      expect(recipe.rating).toBeLessThanOrEqual(5);
      expect(Number.isNaN(new Date(recipe.published).getTime())).toBe(false);
    }
  });

  it('covers every category with at least one recipe', () => {
    for (const category of categories) {
      const matches = recipes.filter(
        (r) => r.category === category.id || r.alsoIn?.includes(category.id),
      );
      expect(matches.length).toBeGreaterThan(0);
    }
  });
});

describe('tutorial content', () => {
  it('has unique slugs', () => {
    expect(new Set(tutorials.map((t) => t.slug)).size).toBe(tutorials.length);
  });

  it('only uses known topics', () => {
    for (const tutorial of tutorials) {
      expect(topicIds).toContain(tutorial.topic);
    }
  });

  it('links only to recipes that exist', () => {
    for (const tutorial of tutorials) {
      for (const slug of tutorial.relatedRecipeSlugs) {
        expect(recipeBySlug.get(slug)).toBeDefined();
      }
    }
  });

  it('has lessons and tips on every tutorial', () => {
    for (const tutorial of tutorials) {
      expect(tutorial.lessons.length).toBeGreaterThan(0);
      expect(tutorial.practicalTips.length).toBeGreaterThan(0);
      expect(tutorial.intro.length).toBeGreaterThan(0);
    }
  });
});
