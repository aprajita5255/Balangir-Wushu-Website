import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import GalleryPage from '../pages/GalleryPage.jsx';
import AlbumDetailPage from '../pages/AlbumDetailPage.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';

function renderGallery() {
  return render(
    <MemoryRouter initialEntries={['/gallery']}>
      <ThemeProvider>
        <GalleryPage />
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe('Gallery 3D carousel, albums and video modal', () => {
  it('navigates the curved carousel with prev/next controls', async () => {
    const user = userEvent.setup();
    renderGallery();
    expect(await screen.findByText('Sanda Free-Fighting Bout on Lei Tai Platform')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Next photograph' }));
    expect(screen.getByText('Balangir District Medalists & Podium Ceremony')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Previous photograph' }));
    expect(screen.getByText('Sanda Free-Fighting Bout on Lei Tai Platform')).toBeTruthy();
  });

  it('opens the lightbox when the active carousel card is clicked', async () => {
    const user = userEvent.setup();
    renderGallery();
    const activeCard = await screen.findByRole('button', {
      name: /Open Sanda Free-Fighting Bout/,
    });
    await user.click(activeCard);
    const dialog = await screen.findByRole('dialog', { name: /Featured photograph viewer/i });
    expect(dialog.textContent).toContain('03 / 07');
  });

  it('links albums to their detail pages', async () => {
    renderGallery();
    const links = await screen.findAllByRole('link', { name: 'View Album' });
    expect(links.length).toBeGreaterThan(0);
    expect(links[0]).toHaveAttribute('href', '/gallery/championships');
  });

  it('opens the video modal from a video card', async () => {
    const user = userEvent.setup();
    renderGallery();
    const watchButtons = await screen.findAllByRole('button', { name: /Watch Video/i });
    await user.click(watchButtons[0]);
    const dialog = await screen.findByRole('dialog', { name: /Video player/i });
    expect(dialog.textContent).toContain('District Championship Highlights [Sample]');
  });
});

describe('Album detail grid and lightbox', () => {
  it('renders the album grid and opens photos in the lightbox', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/gallery/taolu']}>
        <ThemeProvider>
          <Routes>
            <Route path="/gallery/:slug" element={<AlbumDetailPage />} />
          </Routes>
        </ThemeProvider>
      </MemoryRouter>
    );
    expect(await screen.findByRole('heading', { name: 'Taolu' })).toBeTruthy();
    const photo = screen.getByRole('button', { name: /Open Aerial Changquan Jump Kick/ });
    await user.click(photo);
    const dialog = await screen.findByRole('dialog', { name: /Taolu photo viewer/i });
    expect(dialog.textContent).toContain('Aerial Changquan Jump Kick — Taolu Finals');
  });
});
