import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import WhatsAppButton from './WhatsAppButton';
import styles from './WhatsAppButton.module.css';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('WhatsAppButton', () => {
  it('opens a WhatsApp chat in a new tab', () => {
    render(<WhatsAppButton label="Message me" footerRef={{ current: null }} />);

    const link = screen.getByRole('link', { name: 'Message me' });
    expect(link).toHaveAttribute('href', 'https://wa.me/972502255125');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('hides while the footer is on screen', () => {
    let notify;
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback) { notify = callback; }
      observe() {}
      disconnect() {}
    });
    render(<WhatsAppButton label="Message me" footerRef={{ current: document.createElement('footer') }} />);
    const link = screen.getByText('Message me').closest('a');

    act(() => notify([{ isIntersecting: true }]));
    expect(link).toHaveClass(styles.hidden);

    act(() => notify([{ isIntersecting: false }]));
    expect(link).not.toHaveClass(styles.hidden);
  });
});
