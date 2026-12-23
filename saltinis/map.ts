// Interactive map (Leaflet, self-hosted code; map pictures come from openstreetmap.org). Loaded only on the contacts page, when it comes near.
import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { tx } from '../src/lib/i18n';
import { prefersReducedMotion as calm } from '../src/lib/util';

/** The studio is fictional, so the map marks an area of the centre, not somebody's real address. */
const CENTRE: L.LatLngTuple = [54.6872, 25.2797];

export function openMap(box: HTMLElement) {
  box.textContent = '';
  const still = calm();
  const map = L.map(box, { center: CENTRE, zoom: 15, minZoom: 11, maxZoom: 18, zoomControl: false, scrollWheelZoom: false, zoomAnimation: !still, fadeAnimation: !still, inertia: !still });
  map.attributionControl.setPrefix('');
  L.control.zoom({ position: 'topright', zoomInTitle: tx('Priartinti', 'Zoom in'), zoomOutTitle: tx('Atitolinti', 'Zoom out') }).addTo(map);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(map);
  L.circle(CENTRE, { radius: 260, color: '#a2431c', weight: 3, fillColor: '#f5b597', fillOpacity: 0.35, interactive: false }).addTo(map);
  L.marker(CENTRE, { interactive: false, keyboard: false, icon: L.divIcon({ className: 'map-pin', html: '<span class="bars"><i></i><i></i><i></i><i></i></span>', iconSize: [56, 48], iconAnchor: [28, 48] }) }).addTo(map);
  // The wheel scrolls the page until the visitor clicks the map; leaving the map gives the wheel back to the page
  map.on('click focus', () => map.scrollWheelZoom.enable());
  box.addEventListener('pointerleave', () => map.scrollWheelZoom.disable());
  document.querySelector('[data-map-home]')?.addEventListener('click', () => map.setView(CENTRE, 15, { animate: !still }));
}
