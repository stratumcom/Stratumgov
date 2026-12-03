# Google Search setup

The public canonical website is **https://www.stratumcorporate.com**. The bare domain redirects there. The website code prepares search metadata; it does not submit or verify a Google account.

## Business and search information

The site describes Stratum Corporate Ltd., its office at Plot 1611/1612 Oka-Akoko Street, Garki, Abuja, Nigeria, and services for businesses operating across Nigeria and international investors entering the Nigerian market. The address comes from the existing published project configuration.

Search titles, descriptions and visible copy cover:

- CAC company registration, business name registration and Nigerian market entry.
- Company restructuring and CAC post-incorporation changes.
- HR consulting, workplace policies and employee handbooks.
- Trademark and patent registration in Nigeria.
- CAC annual returns, SCUML and statutory compliance.
- NAFDAC registration, SON certification and industry licensing.

`LocalBusiness`, `WebSite`, `Service` and breadcrumb JSON-LD connect the office, service catalog and website. Real public phone, email and social profiles are included when configured. Unknown prices, ratings, coordinates and opening hours are not invented.

Google does not use the meta keywords tag for indexing or ranking. Relevant page titles, descriptions and useful visible content are used instead. Sources: [supported meta tags](https://developers.google.com/search/docs/crawling-indexing/special-tags), [local business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business).

## Deploy and check

1. Deploy these changes to the production Vercel project connected to the live domain. Keep its existing HTTPS redirect from `stratumcorporate.com` to `www.stratumcorporate.com`.
2. Leave `SITE_URL` unset to use the default, or set it to `https://www.stratumcorporate.com`. Remove any old override pointing to `stratumgov.vercel.app`.
3. Keep the actual `OWNER_EMAIL`, `OWNER_PHONE_NUMBER`, address and social URLs configured. If the office changes, update `OWNER_OFFICE_ADDRESS`, `OWNER_LOCATION`, `OWNER_CITY`, `OWNER_REGION`, the embedded map and any Abuja-specific page copy.
4. Check the homepage source. The canonical URL should use `www.stratumcorporate.com` and the production robots meta tag should allow indexing.
5. Check [robots.txt](https://www.stratumcorporate.com/robots.txt): allow `/`, disallow `/api/`, and reference the public sitemap. Vercel previews and local development remain excluded.
6. Check [sitemap.xml](https://www.stratumcorporate.com/sitemap.xml). URLs should use the live domain, with confirmed service pages included and sample insights, the draft privacy page and unpublished news excluded.
7. Test the public homepage and a service URL with [Google's Rich Results Test](https://search.google.com/test/rich-results). Local tests cannot prove what Google can fetch from a deployment.

## Google Search Console

Open [Google Search Console](https://search.google.com/search-console/about) using the business owner's Google account.

You can add a **Domain property** for `stratumcorporate.com` and add the exact DNS TXT record supplied by Google at your DNS provider. Domain properties use DNS verification and cover both the bare domain and `www`.

Alternatively, add a **URL-prefix property** for `https://www.stratumcorporate.com/` and select **HTML tag** verification. Google gives you a tag like:

```html
<meta name="google-site-verification" content="YOUR_GOOGLE_TOKEN" />
```

Set `GOOGLE_SITE_VERIFICATION` in Vercel's Production environment to only the **real content value**, not the whole tag. Rebuild/redeploy, confirm the tag in the live homepage source, and click **Verify** in Search Console. Keep the token after verification. This code does not publish a placeholder token.

See [Google's ownership-verification instructions](https://support.google.com/webmasters/answer/9008080).

After verification:

1. In **Sitemaps**, submit `https://www.stratumcorporate.com/sitemap.xml` (or just `sitemap.xml` when the interface already supplies the domain).
2. In **URL inspection**, inspect `https://www.stratumcorporate.com/`, run **Test live URL**, and choose **Request indexing** when the page is accessible and indexable. Repeat for `/services`, `/contact` and priority service pages.
3. Monitor **Page indexing** for exclusions and unexpected canonical URLs. Use **Performance** to track searches for the business name, services and Abuja/Nigeria combinations.
4. Create or claim the business's [Google Business Profile](https://www.google.com/business/) if eligible. Use the same real business name, address, phone, hours and website. Business Profile verification is separate from Search Console.

Submitting a sitemap does not guarantee indexing or a particular ranking. Sources: [sitemap submission](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [requesting a recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), [structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).

## Google Analytics: website visitors

Search Console verification does not create Google Analytics visitor reports. The website now loads the owner-supplied Google tag container **`GTM-PDLT6RBX`** in production. The supplied `gtm.js` / `gtag('js', ...)` snippet matches Google's current unified tag format; no additional legacy container bootstrap or duplicate Analytics script is installed. Use the business owner's Google account to connect this container to Google Analytics:

During setup, the public container script returned HTTP 200 and referenced **`G-DSQ24BH3N1`**. First look for the existing Analytics property with that Web stream; create a property only if needed. This confirms that an Analytics identifier appears in the published script, rather than proving that the deployed website sends events or that a particular Google account has access to the reports.

1. Open [Google Analytics](https://analytics.google.com/) and choose **Start measuring**, or **Admin → Create → Account/Property** if an account already exists.
2. Create a property for **Stratum Corporate**, choose Nigeria's reporting time zone and the business's preferred reporting currency, and complete the business details.
3. Add a **Web** data stream for `https://www.stratumcorporate.com`, named **Stratum Corporate website**.
4. In the stream's **Enhanced measurement → Page views → Advanced settings**, keep page loads and page changes based on browser history enabled. The Google tag handles the initial page and Next.js navigation; this website does not send additional manual page views. Avoid adding a second page-view tag or history trigger for the same destination.
5. In [Google Tag Manager](https://tagmanager.google.com/), select container **`GTM-PDLT6RBX`**. Confirm the website's Analytics destination is already connected. If missing, add a **Google Analytics destination** or **Google tag** using the stream's `G-` Measurement ID, with **Initialization — All Pages** triggering. Preview it and **Submit → Publish**. Follow [Google's container setup instructions](https://support.google.com/tagmanager/answer/9442095). Do not add a separate direct `gtag.js` installation for the same property.
6. Deploy the updated website to Production. The supplied container ID is already configured in the code. To replace it later, set `NEXT_PUBLIC_GOOGLE_TAG_ID` in the hosting environment and rebuild/redeploy. The previous `NEXT_PUBLIC_GA_MEASUREMENT_ID` variable is no longer used.
7. Visit the live site and navigate to a service page. In Google Analytics, open **Reports → Realtime** to confirm activity. If data is missing, check the correct property/stream, published container destination and whether your browser blocks the Google tag. Normal reports can take 24–48 hours to populate. Loading the container successfully does not by itself prove that Analytics receives events.

Use these reports after data starts arriving (their grouping can vary with your property's report collection):

- **Realtime:** recent visitors and pages being viewed.
- **Acquisition → Traffic acquisition:** whether visits came from Google, social media, direct links or other sources.
- **Engagement → Pages and screens:** popular pages and their view counts.
- **Users / demographic and technology reports:** location and device information where available.

Choose a date range to compare activity over time. Users, sessions and page views are different metrics: one person may visit several pages or return for another session. Measurements are estimates and can be reduced by ad blockers, browser settings and consent choices. Visits before activation are not recovered by installing the tag. This integration does not provide a custom admin dashboard on the website; reports remain in Google Analytics.

The bootstrap sets Google signals and advertising personalization to false globally; container-level settings can override global values, so keep these features disabled in the container's Analytics configuration as well. Review the draft privacy notice and the property's data collection settings before activation. Keep personal details out of URLs and do not enable user-provided data collection or send enquiry fields/assessment answers as custom events.

Official guides: [create an Analytics property and Web stream](https://support.google.com/analytics/answer/9304153), [find the Measurement ID](https://support.google.com/analytics/answer/12270356), [measure browser-history navigation](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications), [confirm data collection](https://support.google.com/analytics/answer/9333790).
