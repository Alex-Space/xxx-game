import IconSprite from '@/components/ui/atoms/IconSprite';
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "XXX Game",
  description: "Multiplayer game",
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`dark-theme`}>
        <IconSprite />
        {children}
      </body>
    </html>
  );
}
