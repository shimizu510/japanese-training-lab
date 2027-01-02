'use strict';

// The preview language belongs to this page. Preserve the recipient's language
// unless the person sending the greeting explicitly selected one.
async function openGift() {
  const card = new URL('../../new-year-2027/', location.href);
  if (!location.hash.startsWith('#2.')) {
    card.hash = location.hash;
    location.replace(card);
    return;
  }

  const ja = document.documentElement.lang === 'ja';
  const link = document.querySelector('a');
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.textContent = ja ? '年賀状を開いています…' : 'Opening your card…';
  link.before(status);
  link.hidden = true;
  try {
    card.hash = await giftLinks.expand(location.hash.slice(1));
    location.replace(card);
  } catch (error) {
    // Never silently replace an unavailable personal message with the standard greeting.
    if (error.message === 'expired') {
      status.textContent = ja ? 'この年賀状は期限切れか、リンクが不完全です。' : 'This card has expired or the link is incomplete.';
      link.hidden = false;
      link.textContent = ja ? 'おみくじを引く' : 'Draw a fortune';
    } else {
      status.textContent = ja ? '年賀状を読み込めませんでした。' : 'Could not load this card.';
      const retry = document.createElement('button');
      retry.textContent = ja ? 'もう一度開く' : 'Try again';
      retry.onclick = () => location.reload();
      status.after(retry);
    }
  }
}
openGift();
