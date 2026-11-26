import "./globals.css";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Bici compartidas',
    description: 'En esta web podras ver distintas estaciones y retar bicis electricas y normales:D',
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
