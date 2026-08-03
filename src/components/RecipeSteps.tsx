import { useState } from 'react';
import type { Stage } from '../types';
import { CheckIcon, ClockIcon } from './icons';

/**
 * Numbered cooking stages, sized and spaced for reading at arm's length with
 * one hand in a pan. Steps are numbered continuously across stages so "step 9"
 * means the same thing wherever you are in the recipe.
 */
export function RecipeSteps({ stages }: { stages: Stage[] }) {
  const [done, setDone] = useState<Set<number>>(new Set());

  function toggle(index: number) {
    setDone((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  // Steps are numbered continuously across stages, so "step 9" means the same
  // thing wherever you are. Offsets are derived up front rather than counted
  // during render, which would make the numbering depend on render order.
  const stageOffsets: number[] = [];
  stages.reduce((runningTotal, stage) => {
    stageOffsets.push(runningTotal);
    return runningTotal + stage.steps.length;
  }, 0);

  return (
    <div>
      <h2 className="mb-8 text-3xl">Method</h2>

      <ol className="space-y-14">
        {stages.map((stage, stageIndex) => (
          <li key={stage.name}>
            <div className="mb-7 border-l-2 border-brass pl-5">
              <p className="eyebrow mb-1.5">Stage {stageIndex + 1}</p>
              <h3 className="mb-2 text-2xl">{stage.name}</h3>
              <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-stone">
                {stage.summary}
              </p>
            </div>

            <ol className="space-y-5">
              {stage.steps.map((step, stepIndex) => {
                const current = (stageOffsets[stageIndex] ?? 0) + stepIndex + 1;
                const isDone = done.has(current);
                return (
                  <li key={step.title}>
                    <div
                      className={`flex gap-5 rounded-sm border p-5 transition-all duration-300 sm:p-6 ${
                        isDone
                          ? 'border-beige-deep/50 bg-cream/50'
                          : 'border-beige-deep/70 bg-ivory'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggle(current)}
                        aria-pressed={isDone}
                        aria-label={
                          isDone
                            ? `Mark step ${current} as not done`
                            : `Mark step ${current} as done`
                        }
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-display text-lg transition-all duration-300 ${
                          isDone
                            ? 'border-olive bg-olive text-ivory'
                            : 'border-beige-deep bg-cream text-charcoal hover:border-brass hover:text-brass-deep'
                        }`}
                      >
                        {isDone ? <CheckIcon className="h-4 w-4" /> : current}
                      </button>

                      <div className={`flex-1 transition-opacity duration-300 ${isDone ? 'opacity-55' : ''}`}>
                        <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h4 className="font-display text-lg leading-snug">{step.title}</h4>
                          {step.duration && (
                            <span className="inline-flex items-center gap-1 text-xs text-stone">
                              <ClockIcon className="h-3.5 w-3.5" />
                              {step.duration}
                            </span>
                          )}
                        </div>
                        <p className="text-[1.0625rem] leading-[1.75] text-charcoal-soft">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </li>
        ))}
      </ol>
    </div>
  );
}
