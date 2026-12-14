import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export function ContactLocationCard({ siteConfig }) {
  const [mapStatus, setMapStatus] = useState('loading');
  const mapRef = useRef(null);
  const { lat, lng } = siteConfig.coordinates;

  useEffect(() => {
    let map;
    let tileErrors = 0;
    let usingFallback = false;
    try {
      map = L.map('bdwa-map', { center: [lat, lng], zoom: 16, scrollWheelZoom: false });
      mapRef.current = map;
      const primaryTiles = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 19, attribution: 'Tiles © Esri — OpenStreetMap contributors' }
      );
      const fallbackTiles = L.tileLayer('https://tile.openstreetmap.de/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors',
      });
      const hideStatus = () => setMapStatus('ready');
      primaryTiles.on('tileload', hideStatus);
      primaryTiles.on('load', hideStatus);
      primaryTiles.on('tileerror', () => {
        tileErrors += 1;
        if (tileErrors >= 3 && !usingFallback) {
          usingFallback = true;
          map.removeLayer(primaryTiles);
          fallbackTiles.on('tileload', hideStatus);
          fallbackTiles.on('load', hideStatus);
          fallbackTiles.addTo(map);
        }
      });
      primaryTiles.addTo(map);

      const pinIcon = L.divIcon({
        className: '',
        html: '<div class="bdwa-map-pin"><span class="material-symbols-outlined text-lg" aria-hidden="true">location_on</span></div>',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -30],
      });
      L.marker([lat, lng], { icon: pinIcon })
        .addTo(map)
        .bindPopup(
          `<div style="min-width:190px;line-height:1.45;"><strong style="display:block;font-size:14px;margin-bottom:4px;">${siteConfig.associationName}</strong><span style="font-size:12px;opacity:0.85;">${siteConfig.address}</span></div>`
        );
      const timer = setTimeout(() => map.invalidateSize(), 200);
      return () => {
        clearTimeout(timer);
        map.remove();
      };
    } catch {
      queueMicrotask(() => setMapStatus('error'));
      return undefined;
    }
  }, [lat, lng, siteConfig]);

  return (
    <div className="lg:col-span-6 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between gap-2">
        <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase">
          LOCATION
        </span>
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Plus Code: {siteConfig.plusCode}
        </span>
      </div>
      <h2 className="font-title text-headline-sm">{siteConfig.associationName}</h2>
      <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {siteConfig.address}
      </p>
      <div className="relative w-full h-80 rounded-DEFAULT overflow-hidden border border-light-outline-variant dark:border-dark-outline bg-light-surface dark:bg-dark-surface">
        <div
          id="bdwa-map"
          className="w-full h-full z-0"
          role="region"
          aria-label="Interactive map showing Balangir District Wushu Association at PF38+9GP, Saraswati Nagar, Balangir"
          data-testid="bdwa-map"
        />
        {mapStatus !== 'ready' && (
          <div
            id="bdwa-map-status"
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-light-surface/90 dark:bg-dark-surface/90 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            <span>
              {mapStatus === 'error'
                ? `Interactive map unavailable. Open in Google Maps (${lat}, ${lng}).`
                : 'Loading interactive map…'}
            </span>
          </div>
        )}
      </div>

      <a
        href={siteConfig.mapLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
      >
        <span className="material-symbols-outlined text-lg" aria-hidden="true">
          directions
        </span>
        <span>Get Directions</span>
      </a>
    </div>
  );
}
