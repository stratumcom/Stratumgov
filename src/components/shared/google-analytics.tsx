import { isProductionSite } from "@/config/site";

export function GoogleAnalytics() {
  const tagId = (
    process.env.NEXT_PUBLIC_GOOGLE_TAG_ID || "G-DSQ24BH3N1"
  ).trim();

  if (!isProductionSite || !/^(GTM|G)-[A-Z0-9]+$/.test(tagId)) {
    return null;
  }

  const isContainer = tagId.startsWith("GTM-");

  return (
    <>
      <script
        id="google-analytics-config"
        dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('set', {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
          });
          gtag('js', new Date());
          ${isContainer ? "" : `gtag('config', ${JSON.stringify(tagId)});`}
        ` }}
      />
      <script
        id="google-analytics-tag"
        src={`https://www.googletagmanager.com/${isContainer ? "gtm.js" : "gtag/js"}?id=${tagId}`}
        async
      />
    </>
  );
}
