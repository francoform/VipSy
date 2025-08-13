import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from 'next/font/google';
import "./globals.css";
import { AppProvider } from '@/lib/context/app-context';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: "VipSy - Expériences VIP Événements Sportifs",
  description: "Plateforme premium pour des expériences VIP lors d'événements sportifs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <meta
          name="format-detection"
          content="telephone=no, date=no, email=no, address=no"
        />
      </head>
      <body 
        className={`${inter.variable} ${jetbrainsMono.variable} ${playfair.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
