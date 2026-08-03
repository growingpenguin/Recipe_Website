import { useState } from 'react';
import type { IngredientGroup } from '../types';
import { CheckIcon } from './icons';

/**
 * Ingredients you can tick off while cooking. State is deliberately local and
 * ephemeral — it is a working aid for one session, not something to persist.
 */
export function IngredientChecklist({ groups }: { groups: IngredientGroup[] }) {
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  function toggle(key: string) {
    setChecked((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  return (
    <div>
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 className="text-2xl">Ingredients</h2>
        <p className="text-xs text-stone tabular-nums" aria-live="polite">
          {checked.size} of {total} gathered
        </p>
      </div>

      <div className="space-y-8">
        {groups.map((group, groupIndex) => (
          <fieldset key={group.title ?? groupIndex}>
            {group.title && (
              <legend className="eyebrow mb-4">{group.title}</legend>
            )}
            <ul className="space-y-1">
              {group.items.map((ingredient, itemIndex) => {
                const key = `${groupIndex}-${itemIndex}`;
                const isChecked = checked.has(key);
                return (
                  <li key={key}>
                    <label
                      className={`group flex cursor-pointer items-start gap-3 rounded-sm py-2.5 transition-colors duration-300 ${
                        isChecked ? 'text-stone' : 'text-charcoal'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggle(key)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-all duration-300 ${
                          isChecked
                            ? 'border-olive bg-olive text-ivory'
                            : 'border-beige-deep bg-ivory group-hover:border-brass'
                        }`}
                      >
                        {isChecked && <CheckIcon className="h-3 w-3" />}
                      </span>
                      <span className={`text-[0.9375rem] leading-relaxed ${isChecked ? 'line-through' : ''}`}>
                        {ingredient.item}
                        {ingredient.note && (
                          <span className="ml-1.5 text-sm text-stone italic">
                            — {ingredient.note}
                          </span>
                        )}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </div>
    </div>
  );
}
