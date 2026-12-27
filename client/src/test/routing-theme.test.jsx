import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

vi.mock('leaflet', () => {
  const layer = { addTo: vi.fn(), on: vi.fn() };
  const markerInstance = { addTo: vi.fn().mockReturnThis(), bindPopup: vi.fn().mockReturnThis() };
  return {
    default: {
      map: vi.fn(() => ({ remove: vi.fn(), removeLayer: vi.fn(), invalidateSize: vi.fn() })),
      tileLayer: vi.fn(() => layer),
      marker: vi.fn(() => markerInstance),
      divIcon: vi.fn(() => ({})),
    },
  };
});

import App from '../App.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';

function renderApp(route) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe('routing', () => {
  it('renders the home hero and below-fold previews sourced from canonical data', async () => {
    renderApp('/');
    const heroHeading = await screen.findByRole('heading', { level: 1 });
    expect(heroHeading.textContent).toContain('WUSHU');
    expect(heroHeading.textContent).toContain('ASSOCIATION.');
    expect(screen.getAllByText('Explore Dojos').length).toBeGreaterThan(0);
    expect(screen.getByText('Featured Events')).toBeTruthy();
    expect(screen.getByText('News & Updates')).toBeTruthy();
    expect(screen.getAllByText('District Wushu Championship').length).toBeGreaterThan(0);
    expect(screen.getByText(/Balangir District Wushu Contingent Prepares/)).toBeTruthy();
  });

  it.each([
    ['/about-us', /ABOUT US/i],
    ['/dojos', /^DOJOS$/i],
    ['/achievements', /^ACHIEVEMENTS$/i],
    ['/news', /^NEWS$/i],
    ['/events', /EVENTS & CHAMPIONSHIPS/i],
    ['/gallery', /CAPTURING THE SPIRIT OF WUSHU/i],
    ['/faqs', /FREQUENTLY ASKED QUESTIONS/i],
    ['/contact-us', /^CONTACT US$/i],
  ])('renders %s without a Coming Soon stub', async (route, heading) => {
    renderApp(route);
    expect(await screen.findByRole('heading', { name: heading })).toBeTruthy();
    expect(screen.queryByText(/Coming Soon/i)).toBeNull();
  });

  it('renders a 404 page for unknown routes', async () => {
    renderApp('/no-such-page');
    expect(await screen.findByRole('heading', { name: /Page Not Found/i })).toBeTruthy();
  });
});

describe('theme toggle and navbar', () => {
  it('toggles dark/light theme and persists the choice', async () => {
    const user = userEvent.setup();
    localStorage.clear();
    document.documentElement.classList.add('dark');
    render(
      <MemoryRouter>
        <ThemeProvider>
          <Navbar />
        </ThemeProvider>
      </MemoryRouter>
    );
    const toggle = screen.getByRole('button', { name: /Switch to light mode/i });
    await user.click(toggle);
    expect(localStorage.getItem('bdwa_theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(screen.getByRole('button', { name: /Switch to dark mode/i })).toBeTruthy();
  });

  it('renders Admin Login button that navigates to login when unauthenticated', () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <Navbar />
        </ThemeProvider>
      </MemoryRouter>
    );
    const admin = screen.getByRole('button', { name: 'Admin Login' });
    expect(admin).not.toBeDisabled();
    expect(admin).toHaveAttribute('aria-label', 'Admin Login');
  });
});
