// Hashes cover the GTM bootstrap, the GA4 bootstrap and the two inline
// snippets inserted by Cloudflare's first-party Google tag gateway. The previous
// GTM hashes keep older HTML functional during the cache transition.
// The build and live checks reject executable inline scripts outside this list.
export const inlineScriptHashes = [
  // Current gateway bootstrap only queues the timestamp. The site checks
  // for that entry before initializing the single GA4 configuration.
  "90ksYemlFvFJpYKBsZxwIGxFbyBQe949S8GhQ8herQI=",
  "NV7SUYP+/8iBgd8ZJXTKiyZl3gpiJhkR51N9Qotw9q8=",
  "6/WvFkca1WTgjk9S3ZEeO7vUZpGJ7Ne8sgyUzUY5jkg=",
  "hZdH2j/X1hcImk7veFLzk+RFUpLl1yWkIdyQ89HIIVk=",
  "dfTyH5DbpBJAUmSvRy3fsGX7pjbi0tDpBWOi9NwOliE=",
  "rp0BTmn3+bSiRxlTD6vBSJCNHgOJ3nIDiKul0zeT284=",
  "mdvH1vor6Dla4d2yspQQvxWVGgLgzBKHYWz4CgxP3BU=",
  "yU1/2lX6VdSM1Kp45Hd8q1UXs7KJGTfkHlbmkbpHiS8=",
  "n8EGvd+f0qUCWGy8Y7UVeKDrBiP6td4UjWKroJeastE=",
  "UYvb5MFZ2QiPhTGGQle4IGV74kAwOF5SapOFapgXUQg="
];

const measurementSources = [
  "'self'",
  ...inlineScriptHashes.map((hash) => `'sha256-${hash}'`),
  "https://www.googletagmanager.com",
  "https://www.clarity.ms",
  "https://scripts.clarity.ms",
  "https://connect.facebook.net",
  "https://cdn.jsdelivr.net/npm/meta-capi-param-builder-clientjs/dist/clientParamBuilder.bundle.js",
  "https://static.cloudflareinsights.com"
];

const tripadvisorSources = [
  "https://www.jscache.com",
  "https://www.tripadvisor.com",
  "https://static.tacdn.com"
];

export const tripadvisorEmbedPath = "/embed/tripadvisor/";
export const strictTransportSecurity = "max-age=31536000";

export function contentSecurityPolicy(pathname, widgetScriptUrl) {
  const scriptSources = pathname === tripadvisorEmbedPath
    // Cloudflare can inject its same-origin Google tag before the iframe's
    // markup. Only the widget's own runtime needs a first-party script here.
    ? [widgetScriptUrl, ...tripadvisorSources].filter(Boolean)
    : measurementSources;
  return [
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'self'",
    `script-src ${scriptSources.join(" ")}`,
    "script-src-attr 'none'",
    "upgrade-insecure-requests"
  ].join("; ");
}
