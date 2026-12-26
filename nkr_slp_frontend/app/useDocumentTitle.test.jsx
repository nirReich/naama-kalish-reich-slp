import { render, waitFor } from '@testing-library/react';
import { expect, it } from 'vitest';
import useDocumentTitle from './useDocumentTitle';

const Page = ({ title }) => {
  useDocumentTitle(title);
  return null;
};

it('keeps the page title when the framework re-inserts its own', async () => {
  render(<Page title="English title" />);
  expect(document.title).toBe('English title');

  document.querySelector('title').remove();
  const replacement = document.createElement('title');
  replacement.textContent = 'כותרת';
  document.body.append(replacement);

  await waitFor(() => expect(document.title).toBe('English title'));
});

it('follows a language change', () => {
  const { rerender } = render(<Page title="English title" />);
  rerender(<Page title="כותרת" />);

  expect(document.title).toBe('כותרת');
});

it('keeps the page title when its text is rewritten in place', async () => {
  render(<Page title="English title" />);

  document.querySelector('title').firstChild.nodeValue = 'כותרת';

  await waitFor(() => expect(document.title).toBe('English title'));
});
