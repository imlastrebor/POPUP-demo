/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Voiceflow Widget Demo",
  description: "Placeholder page to host a Voiceflow chat widget.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <nav className="site-nav">
          <a href="/">Etusivu</a>
          <a href="/hakija">Hakija</a>
          <a href="/asukas">Asukas</a>
          <a href="/info">Info</a>
        </nav>
        {children}
        {/* Upseller Embed Script - left unchanged per vendor snippet */ }
        <script src="https://embed.upseller.cloud/plugin-v5/embed.js" async />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window['_Up'] = window['_Up'] || {};
              window['_Up']._UpCId = 'popup-demo';
            `,
          }}
        />
        {/* End Upseller Embed Script */}
      </body>
    </html>
  );
}
