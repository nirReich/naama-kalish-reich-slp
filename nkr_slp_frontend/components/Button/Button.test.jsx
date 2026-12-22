import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Button from './Button';
import styles from './Button.module.css';

describe('Button', () => {
  it('renders a link when given an href', () => {
    render(<Button href="/booking">Book</Button>);

    expect(screen.getByRole('link', { name: 'Book' })).toHaveAttribute('href', '/booking');
  });

  it('defaults to the primary variant', () => {
    render(<Button>Book</Button>);

    expect(screen.getByRole('button', { name: 'Book' })).toHaveClass(styles.primary);
  });

  it('applies the requested variant alongside a custom class', () => {
    render(<Button variant="solid" className="custom">Send</Button>);

    const button = screen.getByRole('button', { name: 'Send' });
    expect(button).toHaveClass(styles.solid, 'custom');
    expect(button).not.toHaveClass(styles.primary);
  });

  it('forwards button props', async () => {
    const onClick = vi.fn();
    render(<><Button onClick={onClick}>Next</Button><Button type="submit" disabled>Send</Button></>);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Send' })).toHaveAttribute('type', 'submit');
  });
});
