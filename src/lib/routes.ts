export type Route = { p: string; n: string; d: string };

// Every REAL page on this site. Add a row here whenever you add a page.
export const ROUTES: Route[] = [
  { p: "/", n: "Home", d: "The working directory. Everything is fine here." },
  { p: "/about", n: "About this machine", d: "The story, credits, and how the real 404 works." },
  { p: "/map", n: "Site map", d: "Every real page on this site." },
];
