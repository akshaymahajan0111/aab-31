import { Helmet } from '@dr.pogodin/react-helmet';
import { type ReactElement } from 'react';
import { ScrollRestoration } from 'react-router';

import Website from '@/layouts/Website';

interface RootLayoutProps {
  children: ReactElement;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <Website>
      <Helmet>
        <title>Hello World | System Ready</title>
        <meta name="description" content="A friendly terminal-inspired welcome." />
      </Helmet>
      <ScrollRestoration />
      {children}
    </Website>
  );
}
