import { NextResponse } from "next/server";

export default function robots() {
  return NextResponse.json({
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard", "/login", "/signup"],
      },
    ],
    sitemap: "https://one-post-zeta.vercel.app/sitemap.xml",
  });
}
