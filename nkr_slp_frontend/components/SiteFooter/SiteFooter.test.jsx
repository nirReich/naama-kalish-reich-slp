import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SiteFooter from './SiteFooter';

const t = (key) => key;

describe('SiteFooter', () => {
  it('contains the centered social links navigation', () => {
    const { container } = render(<SiteFooter t={t} />);
    const socialLinks = screen.getByRole('navigation', { name: 'socialLinks' });

    expect(container.querySelector('footer')).toContainElement(socialLinks);
  });

  it('includes the visible monogram in the back-to-top link name', () => {
    render(<SiteFooter t={t} />);

    expect(screen.getByRole('link', { name: 'NKR – backToTop' })).toHaveAttribute('href', '#home');
  });
});
