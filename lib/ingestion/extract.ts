export type ExtractedArticle = {
  title: string;
  excerpt: string;
  bodyText: string;
};

export function extractArticleFromHtml(html: string): ExtractedArticle {
  const title =
    matchFirst(html, /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) ??
    matchFirst(html, /<title[^>]*>([\s\S]*?)<\/title>/i) ??
    "Untitled article";

  const description =
    matchFirst(
      html,
      /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i
    ) ?? "";

  const bodyText = decodeHtmlEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<\/(p|h1|h2|h3|li|blockquote)>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
      .replace(/[ \t]+/g, " ")
      .replace(/\n\s+/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
  );

  return {
    title: decodeHtmlEntities(stripWhitespace(title)),
    excerpt: decodeHtmlEntities(stripWhitespace(description)).slice(0, 280),
    bodyText
  };
}

function matchFirst(input: string, pattern: RegExp): string | null {
  return input.match(pattern)?.[1]?.trim() ?? null;
}

function stripWhitespace(input: string): string {
  return input.replace(/\s+/g, " ").trim();
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}
