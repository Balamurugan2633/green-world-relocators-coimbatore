import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { business, faqs } from './content.js';

export { business };

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );

export const structuredData = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MovingCompany',
      '@id': `${business.url}#company`,
      name: business.name,
      url: business.url,
      telephone: `+${business.whatsapp}`,
      image: `${business.url}og-image.jpg`,
      areaServed: { '@type': 'City', name: 'Coimbatore' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
});
