import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatusBadge } from '../StatusBadge';

describe('StatusBadge', () => {
  it('renders applied status with correct text', () => {
    render(<StatusBadge status="Applied" />);
    expect(screen.getByText('Applied')).toBeInTheDocument();
  });

  it('applies correct color classes for different statuses', () => {
    const { container } = render(<StatusBadge status="Interview" />);
    expect(container.firstChild).toHaveClass('bg-indigo-50');
    expect(container.firstChild).toHaveClass('text-indigo-700');
  });

  it('renders rejected status', () => {
    render(<StatusBadge status="Rejected" />);
    const badge = screen.getByText('Rejected');
    expect(badge).toHaveClass('bg-rose-50');
  });
});
