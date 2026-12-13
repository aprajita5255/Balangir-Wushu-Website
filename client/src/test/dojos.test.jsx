import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import DojosPage from '../pages/DojosPage.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/dojos']}>
      <ThemeProvider>
        <DojosPage />
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe('Dojos search and location filter', () => {
  it('filters by search text', async () => {
    const user = userEvent.setup();
    renderPage();
    expect(await screen.findByText('BDWA Central Training Hall')).toBeTruthy();
    await user.type(screen.getByLabelText(/Search by dojo name/i), 'Patnagarh');
    expect(screen.getByText(/Patnagarh Wushu Academy/)).toBeTruthy();
    expect(screen.queryByText('BDWA Central Training Hall')).toBeNull();
  });

  it('filters by location dropdown', async () => {
    const user = userEvent.setup();
    renderPage();
    expect(await screen.findByText('BDWA Central Training Hall')).toBeTruthy();
    await user.selectOptions(screen.getByLabelText(/Search by location/i), 'Rugudipada');
    expect(screen.getByText(/District Sanda Combat Unit/)).toBeTruthy();
    expect(screen.queryByText('BDWA Central Training Hall')).toBeNull();
  });

  it('shows an empty state when nothing matches', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText('BDWA Central Training Hall');
    await user.type(screen.getByLabelText(/Search by dojo name/i), 'NoSuchDojoXYZ');
    expect(screen.getByText(/No dojos found in this location yet/i)).toBeTruthy();
  });
});
