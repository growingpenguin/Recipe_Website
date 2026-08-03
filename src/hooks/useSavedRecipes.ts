import { createContext, useContext } from 'react';

export const SAVED_STORAGE_KEY = 'gg:saved-recipes';

export interface SavedRecipesValue {
  saved: string[];
  isSaved: (slug: string) => boolean;
  toggle: (slug: string) => void;
  clear: () => void;
  count: number;
}

export const SavedRecipesContext = createContext<SavedRecipesValue | null>(null);

export function useSavedRecipes(): SavedRecipesValue {
  const context = useContext(SavedRecipesContext);
  if (!context) {
    throw new Error('useSavedRecipes must be used inside a SavedRecipesProvider');
  }
  return context;
}
