import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Auth from '../../Auth';

describe('Auth form', () => {
  it('shows an error for an invalid email', () => {
    render(<Auth onLogin={vi.fn()} onClose={vi.fn()} />);

    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: 'invalid-email' }
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: '123456' }
    });
    fireEvent.click(screen.getByRole('button', { name: /log in/i }));

    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
  });

  it('calls onLogin with a valid login', () => {
    const onLogin = vi.fn();
    render(<Auth onLogin={onLogin} onClose={vi.fn()} />);

    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: 'aman@example.com' }
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: '123456' }
    });
    fireEvent.click(screen.getByRole('button', { name: /log in/i }));

    expect(onLogin).toHaveBeenCalledWith('aman');
  });
});
