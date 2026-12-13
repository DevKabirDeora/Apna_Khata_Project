import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import EmptyState from './EmptyState';
import Modal from './Modal';
import PageHeader from './PageHeader';

describe('Dev - shared UI components', () => {
  it('renders the page header and runs its action', () => {
    const onAction = vi.fn();
    render(
      <PageHeader
        eyebrow="Test Section"
        title="Team Component"
        subtitle="Testing page header"
        actionLabel="Add Item"
        onAction={onAction}
      />
    );

    expect(screen.getByText('Team Component')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Add Item' }));
    expect(onAction).toHaveBeenCalled();
  });

  it('opens and closes a modal', () => {
    const onClose = vi.fn();
    const { rerender } = render(
      <Modal isOpen={false} onClose={onClose} title="Test Modal">
        <p>Modal content</p>
      </Modal>
    );

    expect(screen.queryByText('Test Modal')).not.toBeInTheDocument();

    rerender(
      <Modal isOpen={true} onClose={onClose} title="Test Modal">
        <p>Modal content</p>
      </Modal>
    );
    expect(screen.getByText('Modal content')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }));
    expect(onClose).toHaveBeenCalled();
  });

  it('renders and activates an empty state action', () => {
    const onAction = vi.fn();
    render(
      <EmptyState
        icon="!"
        title="Nothing here"
        message="Create the first item."
        actionLabel="Create"
        onAction={onAction}
      />
    );

    expect(screen.getByText('Nothing here')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Create' }));
    expect(onAction).toHaveBeenCalled();
  });
});
