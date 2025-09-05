import { Helmet } from "react-helmet-async";

export function SEO({ title, description }: { title: string; description?: string }) {
  return (
    <Helmet>
      <title>{title ? `${title} · Ladder of Lies` : "Ladder of Lies"}</title>
      {description && <meta name="description" content={description} />}
      {/* Optional OG/Twitter */}
      {title && <meta property="og:title" content={title} />}
      {description && <meta property="og:description" content={description} />}
    </Helmet>
  );
}