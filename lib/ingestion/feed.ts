export type FeedItem = {
  title: string;
  url: string;
  publishedAt?: string;
  excerpt?: string;
};

export function parseRssItems(xml: string): FeedItem[] {
  const itemBlocks = [...xml.matchAll(/<item\b[\s\S]*?<\/item>/gi)].map(
    (match) => match[0]
  );

  return itemBlocks
    .map((item) => ({
      title: readXmlTag(item, "title") ?? "Untitled item",
      url: readXmlTag(item, "link") ?? readXmlTag(item, "guid") ?? "",
      publishedAt: readXmlTag(item, "pubDate") ?? undefined,
      excerpt: readXmlTag(item, "description") ?? undefined
    }))
    .filter((item) => item.url.length > 0);
}

function readXmlTag(block: string, tagName: string): string | null {
  const pattern = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, "i");
  const raw = block.match(pattern)?.[1]?.trim();

  if (!raw) {
    return null;
  }

  return raw
    .replace(/^<!\[CDATA\[/, "")
    .replace(/\]\]>$/, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

