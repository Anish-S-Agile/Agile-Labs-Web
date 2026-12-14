import type { ParsedArticle } from "./developerGuideArticles";

export function htmlToPlainText(html: string): string {
  return html
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<\/li>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<h[23][^>]*>/gi, "\n\n")
    .replace(/<\/h[23]>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function buildArticleMarkdown(
  title: string,
  description: string,
  article: ParsedArticle,
): string {
  const lines = [`# ${title}`, "", description, ""];

  if (article.lead) {
    lines.push(htmlToPlainText(article.lead), "");
  }

  article.sections.forEach((section, index) => {
    lines.push(`## ${index + 1}. ${section.title}`, "");
    lines.push(htmlToPlainText(section.html), "");
  });

  return `${lines.join("\n").trim()}\n`;
}
