export type Difficulty = 'Easy' | 'Intermediate' | 'Advanced';

export type CategoryId =
  | 'breakfast'
  | 'lunch'
  | 'dinner'
  | 'desserts'
  | 'vegetarian'
  | 'baking'
  | 'quick';

export interface Category {
  id: CategoryId;
  name: string;
  blurb: string;
  image: string;
}

export interface Ingredient {
  /** Displayed as written, e.g. "300 g carnaroli rice". */
  item: string;
  /** Optional aside shown in muted type beside the ingredient. */
  note?: string;
}

export interface IngredientGroup {
  /** Omitted for single-group recipes; used for e.g. "For the pastry". */
  title?: string;
  items: Ingredient[];
}

export interface RecipeStep {
  title: string;
  body: string;
  /** Timing hint surfaced beside the step number, e.g. "18 min". */
  duration?: string;
}

export interface Stage {
  name: string;
  summary: string;
  steps: RecipeStep[];
}

export interface Nutrition {
  calories: number;
  protein: string;
  carbs: string;
  fat: string;
  fibre: string;
  sodium: string;
}

export interface Recipe {
  slug: string;
  title: string;
  description: string;
  /** Two or three paragraphs of editorial introduction. */
  intro: string[];
  image: string;
  imageAlt: string;
  category: CategoryId;
  /** Secondary categories the recipe should also appear under. */
  alsoIn?: CategoryId[];
  prepMinutes: number;
  cookMinutes: number;
  serves: string;
  difficulty: Difficulty;
  rating: number;
  reviewCount: number;
  /** ISO date, used for "newest" sorting. */
  published: string;
  ingredientGroups: IngredientGroup[];
  stages: Stage[];
  chefTips: string[];
  commonMistakes: { mistake: string; fix: string }[];
  equipment: string[];
  nutrition: Nutrition;
  relatedSlugs: string[];
  tags: string[];
}

export type TutorialTopic =
  | 'knife-skills'
  | 'sauce-making'
  | 'baking'
  | 'meat'
  | 'pasta'
  | 'presentation'
  | 'basics';

export interface TutorialLesson {
  title: string;
  body: string;
}

export interface Tutorial {
  slug: string;
  title: string;
  overview: string;
  intro: string[];
  image: string;
  imageAlt: string;
  topic: TutorialTopic;
  skillLevel: Difficulty;
  learnMinutes: number;
  published: string;
  lessons: TutorialLesson[];
  practicalTips: string[];
  /** Recipes where the technique is put to work. */
  relatedRecipeSlugs: string[];
}

export interface TopicMeta {
  id: TutorialTopic;
  name: string;
  blurb: string;
}
