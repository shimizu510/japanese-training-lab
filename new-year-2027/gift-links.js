'use strict';

// A fresh key never leaves the fragment. Only its digest and sealed gift go to storage.
const giftLinks = (() => {
  const endpoint = 'https://us-central1-poketquest-3a73d.cloudfunctions.net/newYearGift';
  const encode = bytes => btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  const decode = value => Uint8Array.from(atob(value.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));

  async function credentials(secret) {
    const hash = await crypto.subtle.digest('SHA-256', secret);
    const id = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
    const key = await crypto.subtle.importKey('raw', secret, 'AES-GCM', false, ['encrypt', 'decrypt']);
    return { id, key };
  }

  async function request(path, options) {
    const controller = new AbortController();
    const deadline = setTimeout(() => controller.abort(), 7000);
    try {
      const response = await fetch(endpoint + path, {
        ...options, credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal,
      });
      if (!response.ok) throw new Error(response.status === 404 ? 'expired' : 'unavailable');
      return await response.json();
    } finally {
      clearTimeout(deadline);
    }
  }

  async function shorten(original) {
    const url = new URL(original);
    const secret = crypto.getRandomValues(new Uint8Array(16));
    const { id, key } = await credentials(secret);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const gift = Object.fromEntries(new URLSearchParams(url.hash.slice(1)));
    const bytes = new TextEncoder().encode(JSON.stringify(gift));
    const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes);
    const box = encode(new Uint8Array([...iv, ...new Uint8Array(encrypted)]));
    const saved = await request('', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, box }),
    });
    if (saved.id !== id || !Number.isFinite(saved.expiresAt)) throw new Error('not saved');
    url.search = '?v=7';
    url.hash = '2.' + encode(secret);
    return { url: url.href, expiresAt: saved.expiresAt };
  }

  async function expand(fragment) {
    if (!/^2\.[a-zA-Z0-9_-]{22}$/.test(fragment)) throw new Error('invalid');
    const { id, key } = await credentials(decode(fragment.slice(2)));
    const { box } = await request('?id=' + id);
    const bytes = decode(box);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, key, bytes.slice(12));
    const fields = JSON.parse(new TextDecoder().decode(plain));
    if (fields.gift !== '1' || !['sheep', 'sakura', 'moon'].includes(fields.theme)) throw new Error('invalid');
    const params = new URLSearchParams({ theme: fields.theme, gift: '1' });
    for (const field of ['from', 'wish', 'share-lang']) {
      if (typeof fields[field] === 'string') params.set(field, fields[field]);
    }
    return params.toString();
  }
  return { shorten, expand };
})();
