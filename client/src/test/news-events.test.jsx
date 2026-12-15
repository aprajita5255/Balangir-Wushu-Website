import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import NewsPage from '../pages/NewsPage.jsx';
import EventsPage from '../pages/EventsPage.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';

vi.mock('../utils/formatDate', async (importActual) => {
  const actual = await importActual();
  return {
    ...actual,
    todayIso: vi.fn(() => '2026-12-14'),
  };
});

function renderPage(ui, route) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>{ui}</ThemeProvider>
    </MemoryRouter>
  );
}

describe('News category filter', () => {
  it('filters articles by category pill', async () => {
    const user = userEvent.setup();
    renderPage(<NewsPage />, '/news');
    expect(await screen.findByText(/Balangir District Wushu Contingent Prepares/)).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'CHAMPIONSHIPS' }));
    expect(screen.getByText(/Balangir District Wushu Contingent Prepares/)).toBeTruthy();
    expect(screen.queryByText(/Weaponry Forms/)).toBeNull();
  });

  it('filters via the Others dropdown', async () => {
    const user = userEvent.setup();
    renderPage(<NewsPage />, '/news');
    await screen.findByText(/Balangir District Wushu Contingent Prepares/);
    await user.click(screen.getByRole('button', { name: /OTHERS/i }));
    await user.click(screen.getByRole('menuitem', { name: 'TRAINING' }));
    expect(screen.getByText(/Morning Grassroots Conditioning/)).toBeTruthy();
    expect(screen.queryByText(/State-Level Taolu/)).toBeNull();
  });
});

describe('Events calendar hover preview and filters', () => {
  it('updates the Event Information Frame on hover over a highlighted date', async () => {
    renderPage(<EventsPage />, '/events');
    const frame = await screen.findByLabelText(/EVENT INFORMATION FRAME/i);
    expect(frame.textContent).toContain('Balangir District Annual Wushu Championship');

    const trainingCampDay = document.querySelector('[data-calendar-date="2026-12-05"]');
    expect(trainingCampDay).toBeTruthy();
    fireEvent.mouseEnter(trainingCampDay);
    expect(frame.textContent).toContain('Wushu Training Camp');
  });

  it('supports Month/Week/List views and All/Upcoming/Past filters', async () => {
    const user = userEvent.setup();
    renderPage(<EventsPage />, '/events');
    await screen.findByLabelText(/EVENT INFORMATION FRAME/i);

    const calendar = document.getElementById('event-calendar');
    await user.click(within(calendar).getByRole('button', { name: 'Week' }));
    expect(document.querySelector('[data-calendar-date="2026-12-13"]')).toBeTruthy();

    await user.click(within(calendar).getByRole('button', { name: 'Past' }));
    await user.click(within(calendar).getByRole('button', { name: 'List' }));
    const pastRow = within(calendar).getByRole('button', { name: /Annual Association Event/ });
    expect(pastRow).toBeTruthy();
    expect(within(calendar).queryByRole('button', { name: /Wushu Training Camp/ })).toBeNull();

    fireEvent.mouseEnter(pastRow);
    const frame = screen.getByLabelText(/EVENT INFORMATION FRAME/i);
    expect(frame.textContent).toContain('Annual Association Event');
  });
});
