import { Helmet } from "react-helmet";
import { defaultSeo, businessSchema } from "@/lib/seo-data";

interface SeoProps {
  title?: string;
  description?: string;
  keywords?: string[];
  canonical?: string;
  type?: "website" | "article";
  image?: string;
  schema?: object;
}

export function Seo({
  title = defaultSeo.title,
  description = defaultSeo.description,
  keywords = defaultSeo.keywords,
  canonical = defaultSeo.url,
  type = "website",
  image = defaultSeo.image,
  schema,
}: SeoProps) {
  const fullTitle = title === defaultSeo.title ? title : `${title} | A to Z Home Décor`;
  
  const structuredData = schema ? [businessSchema, schema] : [businessSchema];

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(", ")} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonical} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* Structured Data (JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
}
