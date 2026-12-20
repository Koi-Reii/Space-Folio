const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const u = (p = "/") => base + (p.startsWith("/") ? p : "/" + p);
export const fmtDate = (d: Date) =>
  d.toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).toLowerCase();
