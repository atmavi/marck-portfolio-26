import "./globals.css";
import { Source_Serif_4, Source_Sans_3, JetBrains_Mono } from 'next/font/google';

const serif = Source_Serif_4({ subsets: ['latin'], variable: '--font-serif' });
const sans = Source_Sans_3({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="bg-parchment text-near-black antialiased font-serif">
        {children}
      </body>
    </html>
  );
}