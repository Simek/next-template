import './globals.css';

import { type Metadata } from 'next';
import { Google_Sans_Flex, Outfit } from 'next/font/google';
import { type PropsWithChildren } from 'react';

import { THEME_STORAGE_KEY } from '~/utils/theme';

const googleSansFlex = Google_Sans_Flex({
  variable: '--font-google-sans-flex',
  subsets: ['latin'],
  adjustFontFallback: false,
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
});

const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: deploymentHost ? new URL(`https://${deploymentHost}`) : new URL('http://localhost:3000'),
  title: 'Next Template',
  description: '',
  openGraph: {
    title: 'Next Template',
    description: '',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Next Template',
    description: '',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html
      lang="en"
      className={`${googleSansFlex.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning>
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `try {
              const savedMode = localStorage.getItem('${THEME_STORAGE_KEY}');
              const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
              const mode = ['automatic', 'light', 'dark'].includes(savedMode) ? savedMode : 'automatic';
              document.documentElement.dataset.themeMode = mode;
              document.documentElement.dataset.theme = mode === 'automatic' ? (prefersDark ? 'dark' : 'light') : mode;
            } catch {
              document.documentElement.dataset.themeMode = 'automatic';
              document.documentElement.dataset.theme =
                matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            }`,
          }}
        />
      </head>
      <body className="bg-body text-foreground selection:text-foreground selection:bg-accent-muted/45 flex min-h-full flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
