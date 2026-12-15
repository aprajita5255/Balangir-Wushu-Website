import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi, beforeEach } from 'vitest';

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

vi.mock('../services/site', () => ({
  siteConfig: {
    associationName: 'Balangir District Wushu Association',
    address: 'Sample Address, Balangir',
    phone: '+91 98XXX XXXXX',
    email: 'info@bdwa.org',
    officeHours: '10 AM - 6 PM',
    coordinates: { lat: 20.703463, lng: 83.466328 },
    plusCode: 'PF38+9GP',
    mapLink: 'https://www.google.com/maps/dir/?api=1&destination=20.703463,83.466328',
    logo: '/assets/images/logo/bdwa-logo-256.webp',
    footerDescription: 'Sample footer description.',
    copyrightText: '© 2026 BDWA. All rights reserved.',
  },
  getSiteConfig: vi.fn(() => ({
    associationName: 'Balangir District Wushu Association',
    address: 'Sample Address, Balangir',
    phone: '+91 98XXX XXXXX',
    email: 'info@bdwa.org',
    officeHours: '10 AM - 6 PM',
    coordinates: { lat: 20.703463, lng: 83.466328 },
    plusCode: 'PF38+9GP',
    mapLink: 'https://www.google.com/maps/dir/?api=1&destination=20.703463,83.466328',
  })),
  submitEnquiry: vi.fn(),
  getSocialLinks: vi.fn(() => ({})),
  getValidSocialUrl: vi.fn((url) => url),
}));

vi.mock('../services/community', () => ({
  getEnquiryTopics: vi.fn(() => [
    'General',
    'Dojo Information',
    'Training',
    'Events',
    'Membership',
  ]),
  getFaqs: vi.fn(() => ({
    faqs: [
      {
        id: 'faq-1',
        question: 'What is the difference between Taolu and Sanda?',
        answer: 'Taolu focuses on forms; Sanda is sparring.',
        category: 'Technical',
      },
      {
        id: 'faq-2',
        question: 'How can beginners or children join Wushu?',
        answer: 'Join any registered dojo.',
        category: 'General',
      },
    ],
  })),
  submitQuestion: vi.fn(),
}));

vi.mock('../config/publicApiFlag', () => ({
  isPublicApiEnabled: vi.fn(() => true),
}));

import ContactPage from '../pages/ContactPage.jsx';
import FaqsPage from '../pages/FaqsPage.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';
import { submitEnquiry } from '../services/site';
import { submitQuestion } from '../services/community';
import { isPublicApiEnabled } from '../config/publicApiFlag';

function wrap(ui, route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>{ui}</ThemeProvider>
    </MemoryRouter>
  );
}

const validContactValues = {
  fullName: 'Test Visitor',
  email: 'visitor@example.com',
  phone: '+91 9876543210',
  topic: 'General',
  subject: 'Training enquiry',
  message: 'I would like to know about training timings.',
};

const validFaqValues = {
  name: 'Test Visitor',
  email: 'visitor@example.com',
  topic: 'General',
  question: 'What are the dojo timings in Balangir?',
};

async function fillContactForm(user, { includePhone = false } = {}) {
  await user.type(screen.getByLabelText(/Full Name/i), validContactValues.fullName);
  await user.type(screen.getByLabelText(/Email Address/i), validContactValues.email);
  if (includePhone) {
    await user.type(screen.getByLabelText(/Phone Number/i), validContactValues.phone);
  }
  await user.type(screen.getByLabelText(/Subject/i), validContactValues.subject);
  await user.type(screen.getByLabelText(/Message/i), validContactValues.message);
}

async function fillFaqForm(user) {
  await user.type(screen.getByLabelText(/Full Name/i), validFaqValues.name);
  await user.type(screen.getByLabelText(/Email Address/i), validFaqValues.email);
  await user.type(screen.getByLabelText(/Your Question/i), validFaqValues.question);
}

beforeEach(() => {
  vi.mocked(isPublicApiEnabled).mockReturnValue(true);
  submitEnquiry.mockClear();
  submitQuestion.mockClear();
  submitEnquiry.mockResolvedValue({});
  submitQuestion.mockResolvedValue({});
});

describe('Contact form validation and submission', () => {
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

  it('uses submitEnquiry service on valid submission and clears fields on success', async () => {
    const user = userEvent.setup();
    wrap(<ContactPage />, '/contact-us');
    await fillContactForm(user, { includePhone: true });
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(await screen.findByText('Thank you! Your enquiry has been recorded.')).toBeTruthy();
    expect(submitEnquiry).toHaveBeenCalledWith(validContactValues);
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('');
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue('');
    expect(screen.getByLabelText(/Message/i)).toHaveValue('');
  });

  it('displays preview message when API is disabled and keeps entered values', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(false);
    const user = userEvent.setup();
    wrap(<ContactPage />, '/contact-us');
    await fillContactForm(user);
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(
      await screen.findByText(
        "Preview only: this form doesn't send messages yet. Please contact the association directly."
      )
    ).toBeTruthy();
    expect(screen.queryByText(/Your enquiry has been recorded/)).toBeNull();
    expect(submitEnquiry).not.toHaveBeenCalled();
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue(validContactValues.fullName);
  });

  it('shows error message, preserves entered values, and allows retry', async () => {
    submitEnquiry.mockRejectedValueOnce(new Error('Server error')).mockResolvedValueOnce({});
    const user = userEvent.setup();
    wrap(<ContactPage />, '/contact-us');
    await fillContactForm(user);
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(await screen.findByText(/Server error/)).toBeTruthy();
    expect(screen.queryByText(/Your enquiry has been recorded/)).toBeNull();
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue(validContactValues.fullName);
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue(validContactValues.email);
    expect(screen.getByLabelText(/Subject/i)).toHaveValue(validContactValues.subject);
    expect(screen.getByLabelText(/Message/i)).toHaveValue(validContactValues.message);

    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(await screen.findByText('Thank you! Your enquiry has been recorded.')).toBeTruthy();
    expect(submitEnquiry).toHaveBeenCalledTimes(2);
  });

  it('shows loading state and prevents duplicate submission while sending', async () => {
    let resolvePromise;
    const pendingPromise = new Promise((resolve) => {
      resolvePromise = resolve;
    });
    submitEnquiry.mockReturnValueOnce(pendingPromise);
    const user = userEvent.setup();
    wrap(<ContactPage />, '/contact-us');
    await fillContactForm(user);
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    const sendingBtn = screen.getByRole('button', { name: /Sending/ });
    expect(sendingBtn).toBeDisabled();
    await user.click(sendingBtn);
    expect(submitEnquiry).toHaveBeenCalledTimes(1);
    resolvePromise();
    await screen.findByText('Thank you! Your enquiry has been recorded.');
  });

  it('preselects the topic from the URL', () => {
    wrap(<ContactPage />, '/contact-us?topic=Dojo%20Information');
    expect(screen.getByLabelText(/Enquiry topic/i)).toHaveValue('Dojo Information');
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

  it('uses submitQuestion service on valid submission and clears fields on success', async () => {
    const user = userEvent.setup();
    wrap(<FaqsPage />, '/faqs');
    await screen.findByText(/What is the difference between Taolu and Sanda/);
    await fillFaqForm(user);
    await user.click(screen.getByRole('button', { name: /Submit Question/i }));
    expect(await screen.findByText('Thank you! Your question has been recorded.')).toBeTruthy();
    expect(submitQuestion).toHaveBeenCalledWith(validFaqValues);
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('');
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue('');
    expect(screen.getByLabelText(/Your Question/i)).toHaveValue('');
  });

  it('displays preview message when API is disabled and keeps entered values', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(false);
    const user = userEvent.setup();
    wrap(<FaqsPage />, '/faqs');
    await screen.findByText(/What is the difference between Taolu and Sanda/);
    await fillFaqForm(user);
    await user.click(screen.getByRole('button', { name: /Submit Question/i }));
    expect(
      await screen.findByText(
        "Preview only: this form doesn't send messages yet. Please contact the association directly."
      )
    ).toBeTruthy();
    expect(screen.queryByText(/Your question has been recorded/)).toBeNull();
    expect(submitQuestion).not.toHaveBeenCalled();
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue(validFaqValues.name);
  });

  it('shows error message, preserves entered values, and allows retry on FAQ failure', async () => {
    submitQuestion.mockRejectedValueOnce(new Error('Server error')).mockResolvedValueOnce({});
    const user = userEvent.setup();
    wrap(<FaqsPage />, '/faqs');
    await screen.findByText(/What is the difference between Taolu and Sanda/);
    await fillFaqForm(user);
    await user.click(screen.getByRole('button', { name: /Submit Question/i }));
    expect(await screen.findByText(/Server error/)).toBeTruthy();
    expect(screen.queryByText(/Your question has been recorded/)).toBeNull();
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue(validFaqValues.name);
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue(validFaqValues.email);
    expect(screen.getByLabelText(/Your Question/i)).toHaveValue(validFaqValues.question);

    await user.click(screen.getByRole('button', { name: /Submit Question/i }));
    expect(await screen.findByText('Thank you! Your question has been recorded.')).toBeTruthy();
    expect(submitQuestion).toHaveBeenCalledTimes(2);
  });

  it('shows loading state and prevents duplicate FAQ submission while sending', async () => {
    let resolvePromise;
    const pendingPromise = new Promise((resolve) => {
      resolvePromise = resolve;
    });
    submitQuestion.mockReturnValueOnce(pendingPromise);
    const user = userEvent.setup();
    wrap(<FaqsPage />, '/faqs');
    await screen.findByText(/What is the difference between Taolu and Sanda/);
    await fillFaqForm(user);
    await user.click(screen.getByRole('button', { name: /Submit Question/i }));
    const sendingBtn = screen.getByRole('button', { name: /Sending/ });
    expect(sendingBtn).toBeDisabled();
    await user.click(sendingBtn);
    expect(submitQuestion).toHaveBeenCalledTimes(1);
    resolvePromise();
    await screen.findByText('Thank you! Your question has been recorded.');
  });
});

describe('Field maximum lengths', () => {
  it('enforces maxLength on contact form fields', () => {
    wrap(<ContactPage />, '/contact-us');
    expect(screen.getByLabelText(/Full Name/i)).toHaveAttribute('maxlength', '100');
    expect(screen.getByLabelText(/Email Address/i)).toHaveAttribute('maxlength', '254');
    expect(screen.getByLabelText(/Phone Number/i)).toHaveAttribute('maxlength', '20');
    expect(screen.getByLabelText(/Subject/i)).toHaveAttribute('maxlength', '150');
    expect(screen.getByLabelText(/Message/i)).toHaveAttribute('maxlength', '2000');
  });

  it('enforces maxLength on FAQ form fields', async () => {
    wrap(<FaqsPage />, '/faqs');
    await screen.findByText(/What is the difference between Taolu and Sanda/);
    expect(await screen.findByLabelText(/Full Name/i)).toHaveAttribute('maxlength', '100');
    expect(await screen.findByLabelText(/Email Address/i)).toHaveAttribute('maxlength', '254');
    expect(await screen.findByLabelText(/Your Question/i)).toHaveAttribute('maxlength', '2000');
  });
});
