import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Lay's® — Smile That Crunch | Official Snack Framework",
  description:
    'Explore bold seasonings, classic sea-salt perfection, and hearty kettle-cooked waves. Filter flavors by vibe, inspect crunch & heat profiles, and pack your custom snack bundle.',
  icons: {
    icon: '/lays-logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-lays-cream text-lays-dark antialiased font-sans selection:bg-lays-red selection:text-white">
        {children}
      </body>
    </html>
  );
}
