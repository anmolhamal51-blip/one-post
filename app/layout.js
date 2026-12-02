import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://one-post-zeta.vercel.app"),
  title: {
    default: "ONE POST | One Upload. Multiple Platforms.",
    template: "%s | ONE POST",
  },
  description:
    "Prepare, organize and manage your social media content from one workspace with ONE POST.",
  applicationName: "ONE POST",
  keywords: [
    "ONE POST",
    "social media management",
    "multi-platform content planning",
    "social media content workspace",
    "post scheduling",
  ],
  openGraph: {
    type: "website",
    url: "https://one-post-zeta.vercel.app",
    siteName: "ONE POST",
    title: "ONE POST | One Upload. Multiple Platforms.",
    description:
      "Prepare, organize and manage your social media content from one powerful workspace.",
  },
  twitter: {
    card: "summary",
    title: "ONE POST | One Upload. Multiple Platforms.",
    description:
      "Prepare, organize and manage your social media content from one powerful workspace.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050816",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
