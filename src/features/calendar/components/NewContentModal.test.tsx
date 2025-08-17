import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest'; // Explicitly import beforeEach and vi
import NewContentModal from './NewContentModal';
import { format } from 'date-fns';

describe('NewContentModal', () => {
  const mockOnClose = vi.fn();
  const mockOnCreateContent = vi.fn();
  const selectedDate = new Date(2024, 4, 15); // May 15, 2024

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not render when isOpen is false', () => {
    render(
      <NewContentModal
        isOpen={false}
        onClose={mockOnClose}
        selectedDate={selectedDate}
        onCreateContent={mockOnCreateContent}
      />
    );
    expect(screen.queryByText('Create New Content')).not.toBeInTheDocument();
  });

  it('renders correctly when isOpen is true', () => {
    render(
      <NewContentModal
        isOpen={true}
        onClose={mockOnClose}
        selectedDate={selectedDate}
        onCreateContent={mockOnCreateContent}
      />
    );
    expect(screen.getByText('Create New Content')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Content title...')).toBeInTheDocument();
    expect(screen.getByText(`Scheduling for ${format(selectedDate, 'EEEE, MMMM d, yyyy')}`)).toBeInTheDocument();
  });

  it('calls onClose when cancel button is clicked', () => {
    render(
      <NewContentModal
        isOpen={true}
        onClose={mockOnClose}
        selectedDate={selectedDate}
        onCreateContent={mockOnCreateContent}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when close (X) button is clicked', () => {
    render(
      <NewContentModal
        isOpen={true}
        onClose={mockOnClose}
        selectedDate={selectedDate}
        onCreateContent={mockOnCreateContent}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /close/i }));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('calls onCreateContent and onClose with correct data on submit', () => {
    render(
      <NewContentModal
        isOpen={true}
        onClose={mockOnClose}
        selectedDate={selectedDate}
        onCreateContent={mockOnCreateContent}
      />
    );

    fireEvent.change(screen.getByPlaceholderText('Content title...'), {
      target: { value: 'Test Content Title' },
    });
    fireEvent.change(screen.getByPlaceholderText('Content description...'), {
      target: { value: 'This is a test description.' },
    });
    fireEvent.change(screen.getByLabelText('Content Type'), {
      target: { value: 'video' },
    });
    fireEvent.change(screen.getByLabelText('Content Pillar'), {
      target: { value: 'Product Education' },
    });
    fireEvent.change(screen.getByLabelText('Scheduled Date'), {
      target: { value: '2024-05-20' },
    });
    fireEvent.change(screen.getByLabelText('Scheduled Time'), {
      target: { value: '10:30' },
    });

    fireEvent.click(screen.getByRole('button', { name: /schedule content/i }));

    expect(mockOnCreateContent).toHaveBeenCalledTimes(1);
    expect(mockOnCreateContent).toHaveBeenCalledWith({
      title: 'Test Content Title',
      description: 'This is a test description.',
      type: 'video',
      pillar: 'Product Education',
      scheduledDate: '2024-05-20',
      scheduledTime: '10:30',
    });
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('shows alert if title is empty on submit', () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    render(
      <NewContentModal
        isOpen={true}
        onClose={mockOnClose}
        selectedDate={selectedDate}
        onCreateContent={mockOnCreateContent}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /schedule content/i }));

    expect(alertSpy).toHaveBeenCalledWith('Please enter a content title');
    expect(mockOnCreateContent).not.toHaveBeenCalled();
    expect(mockOnClose).not.toHaveBeenCalled();
    alertSpy.mockRestore();
  });
});