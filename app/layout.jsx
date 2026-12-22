import '@fontsource-variable/inter/wght.css';
import './globals.css';
import app from '@/app.config.json';

const base = process.env.__NEXT_ROUTER_BASEPATH || '';
export const metadata = {
  title: app.name,
  description: 'Daily tasks, prayers, sleep and habits in one calm checklist.',
  icons: { icon: `${base}/icon-192.png`, apple: `${base}/icon-192.png` },
  appleWebApp: { capable: true, title: app.shortName }
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: app.splashBackground };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
