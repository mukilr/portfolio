'use strict';

const frame = document.getElementById('animation');
const status = document.getElementById('status');
const pageKey = 'sREc0aHldmVAt7H4JIcepcGVm40E_CQJItEpbs_SutM';

async function openTrip() {
  try {
    const keyBytes = Uint8Array.from(
      atob(pageKey.replace(/-/g, '+').replace(/_/g, '/') + '='),
      character => character.charCodeAt(0)
    );
    const key = await crypto.subtle.importKey('raw', keyBytes, 'AES-GCM', false, ['decrypt']);
    const response = await fetch('trip.enc', { cache: 'no-store', credentials: 'omit' });
    if (!response.ok) throw new Error('Trip data unavailable');
    const payload = new Uint8Array(await response.arrayBuffer());
    const html = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: payload.slice(0, 12) }, key, payload.slice(12)
    );
    frame.srcdoc = new TextDecoder('utf-8', { fatal: true }).decode(html);
    frame.hidden = false;
    status.hidden = true;
  } catch (error) {
    status.textContent = 'Unable to load the trip. Please refresh the page.';
  }
}

openTrip();
