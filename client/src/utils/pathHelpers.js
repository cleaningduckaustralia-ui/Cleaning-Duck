const useCdn = import.meta.env.VITE_IMAGE_CDN === 'netlify';

// Public file URL. On Netlify, photos are resized to `width` and sent as WebP/AVIF.
export const publicAsset = (path, width = 1000) => {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL ?? '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const url = encodeURI(`${normalizedBase}${path.replace(/^\/+/, '')}`);
  if (!useCdn || !/\.(jpe?g|png|webp)$/i.test(path)) return url;
  return `/.netlify/images?url=${encodeURIComponent(decodeURI(url))}&w=${width}&q=70`;
};

// srcSet for large hero photos, so phones download a smaller file.
export const publicSrcSet = (path) =>
  (useCdn ? [640, 1024, 1600].map((w) => `${publicAsset(path, w)} ${w}w`).join(', ') : undefined);

// The original file behind a resized URL, for social previews and structured data.
export const originalAsset = (url) => {
  const match = /^\/\.netlify\/images\?url=([^&]+)/.exec(url || '');
  return match ? encodeURI(decodeURIComponent(match[1])) : url;
};
