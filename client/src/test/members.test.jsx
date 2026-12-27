import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../services/members', () => ({
  getMembers: vi.fn(),
  getSiteConfig: vi.fn(),
}));

import MembersPage from '../pages/MembersPage.jsx';
import { getMembers, getSiteConfig } from '../services/members';
import { ThemeProvider } from '../context/ThemeContext.jsx';

function wrap(ui, route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>{ui}</ThemeProvider>
    </MemoryRouter>
  );
}

describe('MembersPage sponsors section', () => {
  it('does not render the sponsors heading when the partners list is empty', async () => {
    getMembers.mockResolvedValue({ members: [], partners: [] });
    getSiteConfig.mockReturnValue({
      membersIntro: '',
      logo: '',
      associationName: '',
      footerDescription: '',
      address: '',
      phone: '',
      copyrightText: '',
    });
    wrap(<MembersPage />, '/about-us/members');
    await screen.findByText('ASSOCIATION MEMBERS');
    expect(screen.queryByText('OUR SPONSORS & PARTNERS')).toBeNull();
  });

  it('renders the sponsors heading when there is one partner', async () => {
    getMembers.mockResolvedValue({
      members: [],
      partners: [{ name: 'Test Partner', logo: '/assets/images/logo/test.webp' }],
    });
    getSiteConfig.mockReturnValue({
      membersIntro: '',
      logo: '',
      associationName: '',
      footerDescription: '',
      address: '',
      phone: '',
      copyrightText: '',
    });
    wrap(<MembersPage />, '/about-us/members');
    await screen.findByText('ASSOCIATION MEMBERS');
    expect(screen.getByText('OUR SPONSORS & PARTNERS')).toBeInTheDocument();
  });
});
