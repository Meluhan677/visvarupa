// Link-preview crawlers get the page's own Open Graph tags from /api/meta; everyone else gets the SPA untouched.
// The Netlify twin of vercel.json's user-agent rewrite. As there, files (a dot in the last segment) are served as is.
const CRAWLER =
  /(facebookexternalhit|Facebot|Twitterbot|LinkedInBot|Discordbot|Slackbot|Slack-ImgProxy|TelegramBot|WhatsApp|Pinterestbot|redditbot|Applebot|SkypeUriPreview|Embedly|Iframely|vkShare|Mastodon|Bluesky|Googlebot|bingbot|DuckDuckBot)/;

export default async (request) => {
  if (request.method !== "GET" && request.method !== "HEAD") return;
  if (!CRAWLER.test(request.headers.get("user-agent") ?? "")) return;
  const url = new URL(request.url);
  if (url.pathname.split("/").pop().includes(".")) return;
  const target = new URL("/api/meta", url);
  target.searchParams.set("path", url.pathname);
  for (const [k, v] of url.searchParams) if (k !== "path") target.searchParams.append(k, v);
  return fetch(target, { headers: { accept: "text/html" } });
};

export const config = {
  path: "/*",
  excludedPath: ["/api/*", "/data/*", "/assets/*", "/build/*", "/.netlify/*"],
};
