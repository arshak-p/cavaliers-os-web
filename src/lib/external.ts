/** True for absolute http(s) links that leave the site. */
export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

/** Links that are not plain in-app paths: mailto, tel, hash-only, or external. */
export function isPlainPath(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}
