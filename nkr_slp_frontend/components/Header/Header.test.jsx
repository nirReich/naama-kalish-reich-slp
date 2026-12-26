import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Header from './Header';

const t = (key) => key;

describe('Header', () => {
  it('requests the opposite language when the language control is clicked', async () => {
    const user = userEvent.setup();
    const onLanguageChange = vi.fn();
    render(<Header language="he" onLanguageChange={onLanguageChange} t={t} />);

    await user.click(screen.getByRole('button', { name: 'EN' }));

    expect(onLanguageChange).toHaveBeenCalledWith('en');
  });

  it('shows the image-only logo', () => {
    render(<Header language="he" onLanguageChange={vi.fn()} t={t} />);

    expect(screen.getByRole('img', { name: 'brand' })).toHaveAttribute('src', '/assets/nkr-logo-icon-transparent.webp');
  });

  it.each([false, true])('links the logo to the plain home address (subPage: %s)', (subPage) => {
    render(<Header language="he" onLanguageChange={vi.fn()} t={t} subPage={subPage} />);

    expect(screen.getByRole('link', { name: 'brand' })).toHaveAttribute('href', '/');
  });

  it('links to the colleagues page and points section links home from other pages', () => {
    render(<Header language="he" onLanguageChange={vi.fn()} t={t} subPage />);

    expect(screen.getByRole('link', { name: 'nav.colleagues' })).toHaveAttribute('href', '/colleagues');
    expect(screen.getByRole('link', { name: 'nav.services' })).toHaveAttribute('href', '/#services');
  });

  it('contains the social links', () => {
    render(<Header language="he" onLanguageChange={vi.fn()} t={t} />);

    expect(within(screen.getByRole('banner')).getByRole('navigation', { name: 'socialLinks' })).toBeInTheDocument();
  });

  it('toggles mobile navigation and closes it after a navigation link is selected', async () => {
    const user = userEvent.setup();
    render(<Header language="en" onLanguageChange={vi.fn()} t={t} />);
    const toggle = screen.getByRole('button', { name: 'openMenu' });

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);
    expect(screen.getByRole('button', { name: 'closeMenu' })).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByRole('link', { name: 'nav.about' }));
    expect(screen.getByRole('button', { name: 'openMenu' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes mobile navigation with Escape and returns focus to the toggle', async () => {
    const user = userEvent.setup();
    render(<Header language="en" onLanguageChange={vi.fn()} t={t} />);
    await user.click(screen.getByRole('button', { name: 'openMenu' }));
    await user.tab();

    await user.keyboard('{Escape}');

    const toggle = screen.getByRole('button', { name: 'openMenu' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });
});
