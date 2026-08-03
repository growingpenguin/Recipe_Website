import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from './App';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe('routing', () => {
  it('renders the home page', async () => {
    renderAt('/');
    expect(
      await screen.findByRole('heading', { name: /truffle mushroom risotto/i, level: 1 }),
    ).toBeInTheDocument();
  });

  it('renders a recipe page with its method and ingredients', async () => {
    renderAt('/recipes/herb-roasted-chicken');
    expect(
      await screen.findByRole('heading', { name: /herb-roasted chicken/i, level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^ingredients$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^method$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /common mistakes to avoid/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^nutrition$/i })).toBeInTheDocument();
  });

  it('renders a tutorial page', async () => {
    renderAt('/tutorials/silky-pan-sauce');
    expect(
      await screen.findByRole('heading', { name: /silky pan sauce/i, level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /the lesson/i })).toBeInTheDocument();
  });

  it('shows a 404 for an unknown route', async () => {
    renderAt('/nowhere');
    expect(await screen.findByText(/error 404/i)).toBeInTheDocument();
  });

  it('shows a recoverable message for an unknown recipe slug', async () => {
    renderAt('/recipes/not-a-real-recipe');
    expect(
      await screen.findByRole('heading', { name: /cannot find that recipe/i }),
    ).toBeInTheDocument();
  });
});

describe('recipe filtering', () => {
  it('narrows the collection by category', async () => {
    const user = userEvent.setup();
    renderAt('/recipes');

    const filters = screen.getByRole('region', { name: /filter recipes/i });
    await user.click(within(filters).getByRole('button', { name: 'Desserts' }));

    expect(await within(filters).findByText(/of 8 recipes/i)).toBeInTheDocument();
  });

  it('shows an empty state and can clear back out of it', async () => {
    const user = userEvent.setup();
    renderAt('/recipes');

    await user.type(screen.getByLabelText(/search within recipes/i), 'zzzznope');
    expect(await screen.findByText(/no recipes match those filters/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear all filters/i }));
    expect(await screen.findByText('8 recipes')).toBeInTheDocument();
  });

  it('reads initial filters from the query string', async () => {
    renderAt('/recipes?category=baking');
    const filters = screen.getByRole('region', { name: /filter recipes/i });
    expect(within(filters).getByRole('button', { name: 'Baking' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
});

describe('saving recipes', () => {
  it('saves from a card and shows it on the saved page', async () => {
    const user = userEvent.setup();
    const { unmount } = renderAt('/recipes');

    const saveButton = await screen.findByRole('button', { name: /^save handmade tagliatelle$/i });
    await user.click(saveButton);
    expect(saveButton).toHaveAttribute('aria-pressed', 'true');

    unmount();
    renderAt('/saved');

    expect(await screen.findByRole('heading', { name: /^saved recipes$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /handmade tagliatelle/i })).toBeInTheDocument();
  });

  it('shows an empty state when nothing is saved', async () => {
    renderAt('/saved');
    expect(await screen.findByText(/nothing saved yet/i)).toBeInTheDocument();
  });
});

describe('search', () => {
  it('finds a recipe and navigates to it', async () => {
    const user = userEvent.setup();
    renderAt('/');

    await user.click(screen.getByRole('button', { name: /search recipes and tutorials/i }));
    const input = await screen.findByRole('combobox', { name: /search recipes and tutorials/i });
    await user.type(input, 'chocolate');

    // Scoped to the dialog: the page behind it also has a "Save Dark Chocolate
    // Tart" bookmark button.
    const dialog = screen.getByRole('dialog', { name: /search/i });
    const option = await within(dialog).findByRole('button', { name: /dark chocolate tart/i });
    await user.click(option);

    expect(
      await screen.findByRole('heading', { name: /dark chocolate tart/i, level: 1 }),
    ).toBeInTheDocument();
  });

  it('reports when nothing matches', async () => {
    const user = userEvent.setup();
    renderAt('/');

    await user.click(screen.getByRole('button', { name: /search recipes and tutorials/i }));
    const input = await screen.findByRole('combobox', { name: /search recipes and tutorials/i });
    await user.type(input, 'zzzznope');

    expect(await screen.findByText(/nothing matched/i)).toBeInTheDocument();
  });
});

describe('contact form', () => {
  it('validates before submitting and then succeeds', async () => {
    const user = userEvent.setup();
    renderAt('/contact');

    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByText(/please tell us your name/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/your name/i), 'Sam Okafor');
    await user.type(screen.getByLabelText(/email address/i), 'not-an-email');
    await user.type(
      screen.getByLabelText(/^message$/i),
      'My risotto came out gluey and I cannot work out why.',
    );
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByText(/does not look quite right/i)).toBeInTheDocument();

    await user.clear(screen.getByLabelText(/email address/i));
    await user.type(screen.getByLabelText(/email address/i), 'sam@example.com');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByRole('heading', { name: /that has reached us/i })).toBeInTheDocument();
  });
});

describe('newsletter', () => {
  it('rejects a malformed address and accepts a valid one', async () => {
    const user = userEvent.setup();
    renderAt('/about');

    const input = screen.getByLabelText(/email address/i);
    await user.type(input, 'nope');
    await user.click(screen.getByRole('button', { name: /subscribe/i }));
    expect(await screen.findByText(/does not look quite right/i)).toBeInTheDocument();

    await user.clear(input);
    await user.type(input, 'reader@example.com');
    await user.click(screen.getByRole('button', { name: /subscribe/i }));
    expect(await screen.findByText(/you are on the list/i)).toBeInTheDocument();
  });
});
