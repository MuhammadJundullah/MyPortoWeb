export const siteUrl = "https://myporfolioo.vercel.app";
export const blogDirectory = "/jelajah-blog";

export function blogPath(username: string, id?: string) {
  const base = `/${encodeURIComponent(username)}/blog`;
  return id ? `${base}/${encodeURIComponent(id)}` : base;
}
