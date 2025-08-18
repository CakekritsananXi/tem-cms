import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ContentCard from './ContentCard';

describe('ContentCard', () => {
  const defaultProps = {
    title: 'My Awesome Content',
    type: 'blog' as const,
    status: 'scheduled' as const,
    dueDate: '2024-06-01',
    pillar: 'Thought Leadership',
  };

  it('renders the content card with correct title, due date, and pillar', () => {
    render(<ContentCard {...defaultProps} />);
    expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
    expect(screen.getByText(`Due: ${defaultProps.dueDate}`)).toBeInTheDocument();
    expect(screen.getByText(defaultProps.pillar)).toBeInTheDocument();
  });

  it('renders the correct content type label', () => {
    render(<ContentCard {...defaultProps} />);
    expect(screen.getByText('Blog')).toBeInTheDocument();
  });

  it('renders the correct status label and applies status-specific styling', () => {
    render(<ContentCard {...defaultProps} />);
    const statusElement = screen.getByText('Scheduled');
    expect(statusElement).toBeInTheDocument();
    expect(statusElement).toHaveClass('bg-warm-blue/10');
    expect(statusElement).toHaveClass('text-warm-blue');
  });

  it('renders the correct icon based on content type', () => {
    // Test for 'blog' type (FileText icon)
    const { rerender } = render(<ContentCard {...defaultProps} type="blog" />);
    expect(screen.getByLabelText('File text icon')).toBeInTheDocument(); // Assuming icon has aria-label

    // Test for 'social' type (Share2 icon)
    rerender(<ContentCard {...defaultProps} type="social" />);
    expect(screen.getByLabelText('Share 2 icon')).toBeInTheDocument();

    // Test for 'email' type (Mail icon)
    rerender(<ContentCard {...defaultProps} type="email" />);
    expect(screen.getByLabelText('Mail icon')).toBeInTheDocument();

    // Test for 'video' type (Video icon)
    rerender(<ContentCard {...defaultProps} type="video" />);
    expect(screen.getByLabelText('Video icon')).toBeInTheDocument();

    // Test for 'podcast' type (Mic icon)
    rerender(<ContentCard {...defaultProps} type="podcast" />);
    expect(screen.getByLabelText('Mic icon')).toBeInTheDocument();
  });

  it('applies correct styling for different statuses', () => {
    const { rerender } = render(<ContentCard {...defaultProps} status="draft" />);
    expect(screen.getByText('Draft')).toHaveClass('bg-neutral-100');
    expect(screen.getByText('Draft')).toHaveClass('text-neutral-600');

    rerender(<ContentCard {...defaultProps} status="review" />);
    expect(screen.getByText('Review')).toHaveClass('bg-dusty-purple/10');
    expect(screen.getByText('Review')).toHaveClass('text-dusty-purple');

    rerender(<ContentCard {...defaultProps} status="published" />);
    expect(screen.getByText('Published')).toHaveClass('bg-soft-emerald/10');
    expect(screen.getByText('Published')).toHaveClass('text-soft-emerald');
  });
});