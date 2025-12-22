import { Helmet } from "react-helmet-async";

interface MetaTagsProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
  twitterHandle?: string;
}

export const MetaTags = ({
  title = "Andrake General Contractors | Home Cleanouts, Tree Removal & Demolition",
  description = "Andrake General Contractors provides reliable home cleanouts, construction debris removal, tree trimming & removal, and demolition services in Bucks County, Philadelphia and surrounding areas. Weekend availability.",
  image = "https://andrakecontractors.com/favicon.png",
  url = "https://andrakecontractors.com",
  type = "website",
  twitterHandle = "@andrake",
}: MetaTagsProps) => {
  return (
    <Helmet>
      {/* Page Title */}
      <title>{title}</title>
      <meta name="description" content={description} />

      {/* Open Graph Meta Tags - for Facebook, LinkedIn, Google Business, etc. */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Andrake General Contractors" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:site" content={twitterHandle} />

      {/* Favicon Meta Tags */}
      <link rel="icon" type="image/png" href="/favicon.png" sizes="32x32" />
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="shortcut icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/favicon.png" sizes="180x180" />
      <meta name="theme-color" content="#ffffff" />
    </Helmet>
  );
};

export default MetaTags;
