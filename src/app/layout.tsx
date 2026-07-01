import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PinVault — Pin products from Amazon & Walmart',
  description:
    'Connect your Amazon and Walmart accounts to discover, save, and share your favourite products on beautiful Pinterest-like boards.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
