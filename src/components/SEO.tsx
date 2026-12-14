import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../hooks/useLanguage';
import { LANGUAGES } from '../constants/languages';

const BASE_URL = 'https://humanaise.com';
const OG_IMAGE = `${BASE_URL}/og-image.png`;
const LOGO = `${BASE_URL}/icon-512.png`;

const LOCALE_MAP: Record<string, string> = {
  en: 'en_US',
  it: 'it_IT',
  es: 'es_ES',
  fr: 'fr_FR',
};

function getRouteSuffix(pathname: string) {
  if (pathname === '/') {
    return '';
  }

  const segments = pathname.split('/').filter(Boolean);
  const [first, ...rest] = segments;

  if (first && first in LOCALE_MAP) {
    return rest.length ? `/${rest.join('/')}` : '';
  }

  return pathname;
}

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  keywords?: string;
  author?: string;
  ogImage?: string;
  // Describes ogImage for og:image:alt / twitter:image:alt; only meaningful with a page-specific image.
  ogImageAlt?: string;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
  noindex?: boolean;
  // Languages the page really exists in (default: all). A single-language page gets only its own
  // hreflang, x-default pointing to it, and no og:locale:alternate.
  languages?: Array<keyof typeof LANGUAGES>;
}

export function SEO({
  title,
  description,
  canonical,
  keywords = 'Making AI feel Human. AI automation, business automation, artificial intelligence, workflow optimization, AI solutions',
  author = 'HumanAIse',
  ogImage,
  ogImageAlt,
  structuredData,
  noindex = false,
  languages
}: SEOProps) {
  const t = useTranslation();
  const { language } = useLanguage();

  const defaultTitle = 'HumanAIse - AI Automation Solutions';
  const defaultDescription = t.home.hero.subtitle;
  const { pathname } = useLocation();
  const routeSuffix = getRouteSuffix(pathname);
  const currentPath = `/${language}${routeSuffix}`;

  const seoTitle = title || defaultTitle;
  const seoDescription = description || defaultDescription;
  const seoCanonical = canonical || `${BASE_URL}${currentPath}`;
  const seoOgImage = ogImage ? `${BASE_URL}${ogImage}` : OG_IMAGE;
  const ogLocale = LOCALE_MAP[language] || 'en_US';
  const alternateLanguages = languages ?? (Object.keys(LANGUAGES) as Array<keyof typeof LANGUAGES>);
  const defaultLanguage = alternateLanguages.includes('en') ? 'en' : alternateLanguages[0];
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "HumanAIse",
    "url": BASE_URL,
    "logo": LOGO,
    "description": seoDescription,
    "sameAs": [
      "https://twitter.com/HumanaiseAI",
      "https://linkedin.com/company/humanaise-ai"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+39-392-866-5301",
      "contactType": "customer service",
      "email": "info@humanaise.com",
      "areaServed": "Worldwide",
      "availableLanguage": ["English", "Italian", "Spanish", "French"]
    }
  };
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Humanaise",
    "url": BASE_URL,
    "logo": LOGO,
    "image": OG_IMAGE,
    "description": "Business process automation for SMEs. Email, document, WhatsApp and workflow automation.",
    "telephone": "+39-353-493-2019",
    "email": "info@humanaise.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Via Calagonone 29",
      "addressLocality": "Monserrato",
      "addressRegion": "CA",
      "postalCode": "09042",
      "addressCountry": "IT"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 39.2459,
      "longitude": 9.1382
    },
    "areaServed": [
      { "@type": "City", "name": "Cagliari" },
      { "@type": "AdministrativeArea", "name": "Sardegna" },
      { "@type": "Country", "name": "Italia" }
    ],
    // knowsAbout, not serviceType: serviceType belongs to Service, and on ProfessionalService
    // the schema.org validator flags every value as an unknown property.
    "knowsAbout": [
      "AI Automation",
      "Business Process Automation",
      "Email Automation",
      "Document Automation",
      "WhatsApp Automation",
      "Workflow Automation"
    ],
    "priceRange": "$$",
    "sameAs": [
      "https://twitter.com/HumanaiseAI",
      "https://linkedin.com/company/humanaise-ai"
    ]
  };
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "HumanAIse",
    "url": BASE_URL,
    "inLanguage": language
  };
  const structuredDataNodes = [
    organizationSchema,
    localBusinessSchema,
    websiteSchema,
    ...(structuredData
      ? Array.isArray(structuredData)
        ? structuredData
        : [structuredData]
      : []),
  ];

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{seoTitle}</title>
      <meta name="title" content={seoTitle} />
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={seoCanonical} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoOgImage} />
      {ogImageAlt && <meta property="og:image:alt" content={ogImageAlt} />}
      <meta property="og:locale" content={ogLocale} />
      {alternateLanguages
        .filter((lang) => lang !== language)
        .map((lang) => (
          <meta key={lang} property="og:locale:alternate" content={LOCALE_MAP[lang]} />
        ))}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@HumanaiseAI" />
      <meta name="twitter:creator" content="@HumanaiseAI" />
      <meta name="twitter:url" content={seoCanonical} />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoOgImage} />
      {ogImageAlt && <meta name="twitter:image:alt" content={ogImageAlt} />}

      {/* Additional Meta Tags */}
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      <meta name="theme-color" content="#0B1033" />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow'} />
      <meta name="revisit-after" content="7 days" />
      <meta name="geo.region" content="IT-CA" />
      <meta name="geo.placename" content="Cagliari" />
      <meta name="geo.position" content="39.2459;9.1382" />
      <meta name="ICBM" content="39.2459, 9.1382" />

      {/* Canonical */}
      <link rel="canonical" href={seoCanonical} />
      {alternateLanguages.map((lang) => (
        <link
          key={lang}
          rel="alternate"
          hrefLang={lang}
          href={`${BASE_URL}/${lang}${routeSuffix}`}
        />
      ))}
      <link rel="alternate" hrefLang="x-default" href={`${BASE_URL}/${defaultLanguage}${routeSuffix}`} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredDataNodes)}
      </script>
    </Helmet>
  );
}
