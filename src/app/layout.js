import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import '../index.css';
import '../App.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata = {
  metadataBase: new URL('https://luminacrystal.in'),
  title: {
    default:
      'Lumina Crystal Art Hyderabad — Crystal Trophies, 3D Laser Art & Awards in Gachibowli, HITEC City & Financial District',
    template: '%s | Lumina Crystal Art Hyderabad',
  },
  description:
    'Bespoke Grade-A K9 optical crystal trophies, 3D laser-engraved cubes, corporate awards & luxury gifts in Gachibowli, Financial District, HITEC City, Mokila, Hyderabad. Custom engraving & fast local delivery.',
  keywords: [
    '3D crystal antique piece Hyderabad',
    '3D laser crystal showpiece',
    'antique crystal sculpture Gachibowli',
    '3D engraved crystal gift Hyderabad',
    'crystal trophies Hyderabad',
    'crystal awards near me Hyderabad',
    'crystal art Gachibowli',
    'corporate gifts Financial District Hyderabad',
    '3D laser crystal HITEC City',
    'crystal trophy maker Mokila',
    'custom crystal mementos Hyderabad',
    'K9 optical crystal awards Hyderabad',
    'luxury crystal showpiece Hyderabad',
    'crystal home decor near me Hyderabad',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://luminacrystal.in',
    siteName: 'Lumina Crystal Art Hyderabad',
    title:
      'Lumina Crystal Art — Crystal Trophies & 3D Laser Art in Gachibowli, HITEC City & Hyderabad',
    description:
      'Handcrafted Grade-A K9 optical crystal trophies, 3D laser-engraved keepsakes, and corporate gifts serving Gachibowli, Financial District, HITEC City, Mokila & Hyderabad.',
    images: [
      {
        url: '/images/hero-crystal.jpg',
        width: 1200,
        height: 675,
        alt: 'Lumina Crystal Art — K9 Optical Crystal Trophy & Sculpture Hyderabad',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumina Crystal Art — Crystal Trophies & 3D Laser Art in Hyderabad',
    description:
      'Serving Gachibowli, Financial District, HITEC City, Mokila & Hyderabad with bespoke K9 crystal awards.',
    images: ['/images/hero-crystal.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
