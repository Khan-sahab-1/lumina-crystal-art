import StorefrontClient from '../components/StorefrontClient';
import { INITIAL_PRODUCTS } from '../data/products';

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'Store'],
    name: 'Lumina Crystal Art',
    description:
      'Bespoke Grade-A K9 optical crystal trophies, 3D laser-engraved cubes, corporate gifts, and luxury home decor in Gachibowli, Financial District, HITEC City, Mokila, Hyderabad.',
    url: 'https://luminacrystal.in',
    telephone: '+919266472817',
    email: 'glassstudiowork@gmail.com',
    image: 'https://luminacrystal.in/images/hero-crystal.jpg',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Gachibowli, Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Hyderabad' },
      { '@type': 'Place', name: 'Gachibowli, Hyderabad' },
      { '@type': 'Place', name: 'Financial District, Hyderabad' },
      { '@type': 'Place', name: 'HITEC City, Hyderabad' },
      { '@type': 'Place', name: 'Mokila, Hyderabad' },
      { '@type': 'Place', name: 'Banjara Hills, Hyderabad' },
      { '@type': 'Place', name: 'Jubilee Hills, Hyderabad' },
      { '@type': 'Place', name: 'Madhapur, Hyderabad' },
      { '@type': 'Place', name: 'Kondapur, Hyderabad' },
      { '@type': 'Place', name: 'Secunderabad' },
      { '@type': 'Place', name: 'Kukatpally, Hyderabad' },
      { '@type': 'Place', name: 'Begumpet, Hyderabad' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Crystal Art & Awards',
      itemListElement: INITIAL_PRODUCTS.map((p) => ({
        '@type': 'Product',
        name: p.name,
        description: p.description,
        image: `https://luminacrystal.in${p.image}`,
        category: p.category,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: p.rating,
          reviewCount: p.reviews,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StorefrontClient />
    </>
  );
}
