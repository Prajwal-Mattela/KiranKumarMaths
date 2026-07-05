import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../config/site';

interface SEOProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
}

export default function SEO({ title, description, canonicalUrl }: SEOProps) {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  const metaDescription = description || siteConfig.description;
  const url = canonicalUrl ? `${siteConfig.url}${canonicalUrl}` : siteConfig.url;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={url} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={siteConfig.ogImage} />
      <meta property="og:site_name" content={siteConfig.name} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={siteConfig.ogImage} />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${siteConfig.url}/#website`,
              "url": siteConfig.url,
              "name": siteConfig.name,
              "description": siteConfig.description,
              "publisher": {
                "@id": `${siteConfig.url}/#person`
              }
            },
            {
              "@type": "Person",
              "@id": `${siteConfig.url}/#person`,
              "name": siteConfig.author,
              "url": siteConfig.url
            },
            {
              "@type": "EducationalOrganization",
              "@id": `${siteConfig.url}/#organization`,
              "name": siteConfig.name,
              "url": siteConfig.url,
              "logo": siteConfig.ogImage,
              "telephone": siteConfig.business.telephone,
              "email": siteConfig.business.email,
              "address": {
                "@type": "PostalAddress",
                ...siteConfig.business.address
              }
            },
            {
              "@type": "LocalBusiness",
              "name": siteConfig.name,
              "image": siteConfig.ogImage,
              "@id": `${siteConfig.url}/#localbusiness`,
              "url": siteConfig.url,
              "telephone": siteConfig.business.telephone,
              "address": {
                "@type": "PostalAddress",
                ...siteConfig.business.address
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "09:00",
                "closes": "20:00"
              }
            }
          ]
        })}
      </script>
    </Helmet>
  );
}
