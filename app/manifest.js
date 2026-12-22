import app from '@/app.config.json';

export const dynamic = 'force-static';
export default function manifest() {
  return {
    name: app.name, short_name: app.shortName, start_url: './', scope: './', display: 'standalone',
    background_color: app.splashBackground, theme_color: app.splashBackground,
    icons: [192, 512].map(s => ({ src: `icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: 'any' }))
  };
}
