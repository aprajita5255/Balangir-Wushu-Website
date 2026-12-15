import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../api/publicApi', () => ({
  publicApi: { getMembers: vi.fn() },
}));

import MembersPage from '../pages/MembersPage.jsx';
import { publicApi } from '../api/publicApi';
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
    publicApi.getMembers.mockResolvedValue({ members: [], partners: [] });
    wrap(<MembersPage />, '/about-us/members');
    await waitFor(() => expect(screen.queryByText('OUR SPONSORS & PARTNERS')).toBeNull());
  });
});
