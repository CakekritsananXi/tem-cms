import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TeamMembers from './TeamMembers';
import { TeamMemberWithProfile } from '../../../integrations/supabase/api';

const mockMembers: TeamMemberWithProfile[] = [
  {
    id: '1',
    team_id: 't1',
    user_id: 'u1',
    role: 'admin',
    created_at: new Date().toISOString(),
    profiles: {
      first_name: 'John',
      last_name: 'Doe',
      avatar_url: 'https://example.com/avatar1.png',
    },
  },
  {
    id: '2',
    team_id: 't1',
    user_id: 'u2',
    role: 'viewer',
    created_at: new Date().toISOString(),
    profiles: {
      first_name: 'Jane',
      last_name: 'Smith',
      avatar_url: null,
    },
  },
  {
    id: '3',
    team_id: 't1',
    user_id: 'u3',
    role: 'viewer',
    created_at: new Date().toISOString(),
    profiles: null,
  },
];

describe('TeamMembers', () => {
  it('renders the list of team members with their names and roles', () => {
    render(<TeamMembers members={mockMembers} />);

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Admin')).toBeInTheDocument();

    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    expect(screen.getAllByText('Viewer')[0]).toBeInTheDocument();
  });

  it('renders correct avatars for each member', () => {
    render(<TeamMembers members={mockMembers} />);

    const images = screen.getAllByRole('img');
    expect(images[0]).toHaveAttribute('src', 'https://example.com/avatar1.png');
    expect(images[1]).toHaveAttribute('src', 'https://api.dicebear.com/7.x/initials/svg?seed=Jane Smith');
    expect(images[2]).toHaveAttribute('src', 'https://api.dicebear.com/7.x/initials/svg?seed=New Member');
  });

  it('renders the "Add Member" button', () => {
    render(<TeamMembers members={mockMembers} />);
    expect(screen.getByRole('button', { name: /add member/i })).toBeInTheDocument();
  });
});