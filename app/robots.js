export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard", "/login", "/signup"],
    },
    sitemap: "https://one-post-zeta.vercel.app/sitemap.xml",
  };
}
