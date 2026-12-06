// Every internal link goes through url() so the site works under any base path (/goode-ds on GitHub Pages).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path = '') => `${BASE}/${path.replace(/^\//, '')}`;

/** Compare two paths ignoring a trailing slash. */
export const samePath = (a: string, b: string) => a.replace(/\/$/, '') === b.replace(/\/$/, '');
