import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import i18n from '../../app/i18n';
import HeroSection from './HeroSection';

const t = i18n.getFixedT('en');
const follows = (a, b) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

describe('HeroSection', () => {
  it('has no link to the services section', () => {
    render(<HeroSection t={t} />);

    expect(screen.queryByRole('link', { name: /treatment areas/i })).not.toBeInTheDocument();
    expect(document.querySelector('a[href="#services"]')).toBeNull();
  });

  it('shows the description, then the name, then the contact button', () => {
    render(<HeroSection t={t} />);
    const description = screen.getByText(t('hero.description'));
    const name = screen.getByText(t('profession')).parentElement;
    const button = screen.getByRole('link', { name: t('hero.primary') });

    expect(follows(description, name)).toBe(true);
    expect(follows(name, button)).toBe(true);
  });
});
