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

import ContactPage from '../pages/ContactPage.jsx';
import FaqsPage from '../pages/FaqsPage.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';

function wrap(ui, route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>{ui}</ThemeProvider>
    </MemoryRouter>
  );
}

describe('Contact form validation and map', () => {
  it('shows validation errors for an empty submission', async () => {
    const user = userEvent.setup();
    wrap(<ContactPage />, '/contact-us');
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByText('Please enter your full name.')).toBeTruthy();
    expect(screen.getByText('Please enter a valid email address.')).toBeTruthy();
    expect(screen.getByText('Please enter a subject.')).toBeTruthy();
    expect(screen.getByText(/at least 10 characters/)).toBeTruthy();
  });

  it('rejects an invalid email address', async () => {
    const user = userEvent.setup();
    wrap(<ContactPage />, '/contact-us');
    await user.type(screen.getByLabelText(/Full Name/i), 'Test Visitor');
    await user.type(screen.getByLabelText(/Email Address/i), 'not-an-email');
    await user.type(screen.getByLabelText(/Subject/i), 'Training enquiry');
    await user.type(
      screen.getByLabelText(/Message/i),
      'I would like to know about training timings.'
    );
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByText('Please enter a valid email address.')).toBeTruthy();
    expect(screen.queryByText(/Your enquiry has been recorded/)).toBeNull();
  });

  it('accepts a valid enquiry and preselects the topic from the URL', async () => {
    const user = userEvent.setup();
    wrap(<ContactPage />, '/contact-us?topic=Dojo%20Information');
    expect(screen.getByLabelText(/Enquiry topic/i)).toHaveValue('Dojo Information');
    await user.type(screen.getByLabelText(/Full Name/i), 'Test Visitor');
    await user.type(screen.getByLabelText(/Email Address/i), 'visitor@example.com');
    await user.type(screen.getByLabelText(/Subject/i), 'Training enquiry');
    await user.type(
      screen.getByLabelText(/Message/i),
      'I would like to know about training timings.'
    );
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByText('Thank you! Your enquiry has been recorded.')).toBeTruthy();
  });

  it('renders the Leaflet map region and Google Maps directions link', () => {
    wrap(<ContactPage />, '/contact-us');
    expect(screen.getByTestId('bdwa-map')).toBeTruthy();
    const directions = screen.getByRole('link', { name: /Get Directions/i });
    expect(directions).toHaveAttribute(
      'href',
      'https://www.google.com/maps/dir/?api=1&destination=20.703463,83.466328'
    );
  });
});

describe('FAQ accordion and Ask a Question form', () => {
  it('expands accordion items on click', async () => {
    const user = userEvent.setup();
    wrap(<FaqsPage />, '/faqs');
    const summaries = await screen.findAllByText(/How can beginners or children join/);
    const details = summaries[0].closest('details');
    expect(details.open).toBe(false);
    await user.click(summaries[0]);
    expect(details.open).toBe(true);
  });

  it('validates the Ask a Question form', async () => {
    const user = userEvent.setup();
    wrap(<FaqsPage />, '/faqs');
    await screen.findByText(/What is the difference between Taolu and Sanda/);
    await user.click(screen.getByRole('button', { name: /Submit Question/i }));
    expect(screen.getByText('Please enter your name.')).toBeTruthy();
    expect(screen.getByText('Please enter a valid email address.')).toBeTruthy();
  });

  it('accepts a valid question submission', async () => {
    const user = userEvent.setup();
    wrap(<FaqsPage />, '/faqs');
    await screen.findByText(/What is the difference between Taolu and Sanda/);
    await user.type(screen.getByLabelText(/Full Name/i), 'Test Visitor');
    await user.type(screen.getByLabelText(/Email Address/i), 'visitor@example.com');
    await user.type(
      screen.getByLabelText(/Your Question/i),
      'What are the dojo timings in Balangir?'
    );
    await user.click(screen.getByRole('button', { name: /Submit Question/i }));
    expect(screen.getByText('Thank you! Your question has been recorded.')).toBeTruthy();
  });
});
