import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

// jsdom implements neither of these, and both are called during normal renders.
window.scrollTo = () => {};
window.print = () => {};
