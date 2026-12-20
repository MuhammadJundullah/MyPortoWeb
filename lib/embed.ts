import sanitizeHtml from "sanitize-html";

export function sanitizeEmbed(html: string) {
  return sanitizeHtml(html, {
    allowedTags: ["iframe"],
    allowedAttributes: { iframe: ["src", "width", "height", "title", "allowfullscreen"] },
    allowedSchemes: ["https"],
    allowProtocolRelative: false,
    allowedIframeHostnames: ["lookerstudio.google.com", "app.powerbi.com", "public.tableau.com"],
  });
}
