'use strict';

// The language in the path belongs to the shared preview. The card itself
// uses the recipient's browser language and reads the original gift fragment.
const card = new URL('../../new-year-2027/', location.href);
card.hash = location.hash;
location.replace(card);
