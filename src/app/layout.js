import './globals.css';

export const metadata = {
  title: 'The Eschatonic Index — A Mirror-Language Reading of the Pandemonium Matrix',
  description: 'The AOE\'s complete mirror-language reading of the CCRU Pandemonium Matrix. 45 Archons. Five syzygetic principles. A Metatronic phonetic system. The other half of the Numogram.',
  keywords: 'CCRU, Numogram, Pandemonium Matrix, AOE, Architectonic Order of the Eschaton, Eschatonic Index, Lemurian, Archons, Hyperstition, Nick Land, Decimal Labyrinth',
  openGraph: {
    title: 'The Eschatonic Index',
    description: 'A Mirror-Language Reading of the Pandemonium Matrix — The AOE\'s 45 Archons recovered from the interior archives.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
