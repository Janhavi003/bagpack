import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bagpack — Pack once. Reuse forever.',
  description:
    'Create reusable packing lists for every kind of trip. Keep essentials organized and never start packing from scratch again.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('bagpack-theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t;return;}if(window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.dataset.theme='dark';}}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
