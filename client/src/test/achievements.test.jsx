import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import AchievementsPage from '../pages/AchievementsPage.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';
import { ACHIEVEMENTS_LIST, computeMedalStats } from '../data/achievementsData.js';

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/achievements']}>
      <ThemeProvider>
        <AchievementsPage />
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe('Achievements dynamic stats and empty-category hiding', () => {
  it('computes medal totals from records', () => {
    const stats = computeMedalStats(ACHIEVEMENTS_LIST);
    expect(stats.gold).toBe(ACHIEVEMENTS_LIST.filter((r) => r.medal === 'Gold').length);
    expect(stats.silver).toBe(1);
    expect(stats.bronze).toBe(3);
    expect(stats.total).toBe(ACHIEVEMENTS_LIST.length);
  });

  it('renders computed stats on the page', async () => {
    renderPage();
    const goldLabel = await screen.findByText('Gold Medals');
    expect(goldLabel.parentElement.textContent).toContain('2');
    const bronzeLabel = screen.getByText('Bronze Medals');
    expect(bronzeLabel.parentElement.textContent).toContain('3');
  });

  it('hides empty level tabs (district has no records)', async () => {
    renderPage();
    await screen.findByText('Gold Medals');
    expect(screen.queryByRole('button', { name: 'DISTRICT' })).toBeNull();
    expect(screen.getByRole('button', { name: 'STATE' })).toBeTruthy();
  });

  it('filters by level', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText('Gold Medals');
    await user.click(screen.getByRole('button', { name: 'NATIONAL' }));
    expect(screen.getByText('[Sample Athlete — National Taolu]')).toBeTruthy();
    expect(screen.queryByText('[Sample Athlete — Taolu]')).toBeNull();
  });
});
