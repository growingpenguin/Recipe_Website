import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SavedRecipesProvider } from '../components/SavedRecipesProvider';
import { useSavedRecipes } from './useSavedRecipes';

function Harness() {
  const { saved, toggle, isSaved, clear, count } = useSavedRecipes();
  return (
    <div>
      <span data-testid="count">{count}</span>
      <span data-testid="list">{saved.join(',')}</span>
      <span data-testid="is-saved">{String(isSaved('herb-roasted-chicken'))}</span>
      <button onClick={() => toggle('herb-roasted-chicken')}>toggle</button>
      <button onClick={clear}>clear</button>
    </div>
  );
}

function renderHarness() {
  return render(
    <SavedRecipesProvider>
      <Harness />
    </SavedRecipesProvider>,
  );
}

describe('useSavedRecipes', () => {
  it('starts empty', () => {
    renderHarness();
    expect(screen.getByTestId('count')).toHaveTextContent('0');
    expect(screen.getByTestId('is-saved')).toHaveTextContent('false');
  });

  it('toggles a recipe on and off', async () => {
    const user = userEvent.setup();
    renderHarness();

    await user.click(screen.getByText('toggle'));
    expect(screen.getByTestId('count')).toHaveTextContent('1');
    expect(screen.getByTestId('is-saved')).toHaveTextContent('true');

    await user.click(screen.getByText('toggle'));
    expect(screen.getByTestId('count')).toHaveTextContent('0');
    expect(screen.getByTestId('is-saved')).toHaveTextContent('false');
  });

  it('persists to localStorage', async () => {
    const user = userEvent.setup();
    renderHarness();
    await user.click(screen.getByText('toggle'));

    expect(JSON.parse(window.localStorage.getItem('gg:saved-recipes') ?? '[]')).toEqual([
      'herb-roasted-chicken',
    ]);
  });

  it('reads an existing value back from localStorage', () => {
    window.localStorage.setItem('gg:saved-recipes', JSON.stringify(['dark-chocolate-tart']));
    renderHarness();
    expect(screen.getByTestId('list')).toHaveTextContent('dark-chocolate-tart');
  });

  it('recovers from a corrupted stored value', () => {
    window.localStorage.setItem('gg:saved-recipes', 'not json at all');
    renderHarness();
    expect(screen.getByTestId('count')).toHaveTextContent('0');
  });

  it('ignores a stored value of the wrong shape', () => {
    window.localStorage.setItem('gg:saved-recipes', JSON.stringify({ nope: true }));
    renderHarness();
    expect(screen.getByTestId('count')).toHaveTextContent('0');
  });

  it('clears everything', async () => {
    const user = userEvent.setup();
    renderHarness();
    await user.click(screen.getByText('toggle'));
    await user.click(screen.getByText('clear'));
    expect(screen.getByTestId('count')).toHaveTextContent('0');
  });
});
