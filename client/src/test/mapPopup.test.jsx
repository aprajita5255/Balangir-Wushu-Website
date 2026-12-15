import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render } from '@testing-library/react';
import { ContactLocationCard } from '../components/contact/ContactLocationCard';

const capturedPopup = vi.hoisted(() => ({ value: null }));

const markerObj = vi.hoisted(() => ({
  addTo: () => markerObj,
  bindPopup: (content) => {
    capturedPopup.value = content;
    return { addTo: () => {} };
  },
}));

vi.mock('leaflet', () => ({
  __esModule: true,
  default: {
    map: () => ({
      addTo: () => {},
      remove: () => {},
      invalidateSize: () => {},
      on: () => {},
    }),
    marker: () => markerObj,
    tileLayer: () => ({ on: () => {}, addTo: () => {} }),
    divIcon: () => ({}),
  },
}));

vi.mock('leaflet/dist/leaflet.css', () => ({ __esModule: true, default: {} }));

const baseSiteConfig = {
  associationName: 'Balangir District Wushu Association',
  address: 'PF38+9GP, Saraswati Nagar, Balangir, Odisha 767002, India',
  plusCode: 'PF38+9GP',
  coordinates: { lat: 20.703463, lng: 83.466328 },
  mapLink: 'https://www.google.com/maps/dir/?api=1&destination=20.703463,83.466328',
};

describe('ContactLocationCard map popup XSS', () => {
  beforeEach(() => {
    capturedPopup.value = null;
  });

  it('renders association name and address as literal text, not HTML', () => {
    render(
      <ContactLocationCard
        siteConfig={{
          ...baseSiteConfig,
          associationName: '<b>hello</b>',
          address: '<b>hello</b>',
        }}
      />
    );

    expect(capturedPopup.value).not.toBeNull();
    expect(typeof capturedPopup.value).toBe('object');
    expect(capturedPopup.value.nodeType).toBe(1);

    expect(capturedPopup.value.textContent).toContain('<b>hello</b>');
    expect(capturedPopup.value.textContent).toBe('<b>hello</b><b>hello</b>');

    expect(capturedPopup.value.querySelector('b')).toBeNull();
    expect(capturedPopup.value.innerHTML).not.toContain('<b>');
  });

  it('renders normal association name and address as text', () => {
    render(<ContactLocationCard siteConfig={baseSiteConfig} />);

    expect(capturedPopup.value).not.toBeNull();
    expect(capturedPopup.value.textContent).toContain('Balangir District Wushu Association');
    expect(capturedPopup.value.textContent).toContain(
      'PF38+9GP, Saraswati Nagar, Balangir, Odisha 767002, India'
    );
  });

  it('does not use innerHTML for popup content', () => {
    const spy = vi.spyOn(Element.prototype, 'innerHTML', 'set');
    render(<ContactLocationCard siteConfig={baseSiteConfig} />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it('renders Get Directions link for safe mapLink', () => {
    const { getByText } = render(<ContactLocationCard siteConfig={baseSiteConfig} />);
    expect(getByText('Get Directions')).toBeTruthy();
  });

  it('does not render Get Directions link for unsafe mapLink', () => {
    const { queryByText } = render(
      <ContactLocationCard
        siteConfig={{
          ...baseSiteConfig,
          mapLink: 'javascript:alert(1)',
        }}
      />
    );
    expect(queryByText('Get Directions')).toBeNull();
  });
});
