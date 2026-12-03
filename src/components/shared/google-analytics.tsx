import Script from "next/script";
import { isProductionSite } from "@/config/site";

export function GoogleAnalytics() {
  const tagId = (
    process.env.NEXT_PUBLIC_GOOGLE_TAG_ID || "GTM-PDLT6RBX"
  ).trim();

  if (!isProductionSite || !/^(GTM|G)-[A-Z0-9]+$/.test(tagId)) {
    return null;
  }

  const isContainer = tagId.startsWith("GTM-");

  return (
    <>
      <Script id="google-analytics-config" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('set', {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
          });
          gtag('js', new Date());
          ${isContainer ? "" : `gtag('config', ${JSON.stringify(tagId)});`}
        `}
      </Script>
      <Script
        id="google-analytics-tag"
        src={`https://www.googletagmanager.com/${isContainer ? "gtm.js" : "gtag/js"}?id=${tagId}`}
        strategy="afterInteractive"
      />
    </>
  );
}
