
import "./globals.css";

export const metadata = {
  title: "ONE POST | One Upload. Multiple Platforms.",
  description:
    "Manage and publish your social media content from one powerful dashboard.",
  applicationName: "ONE POST",
  keywords: [
    "ONE POST",
    "Social Media Publisher",
    "Multi Platform Publishing",
    "Social Media Management"
  ],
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
    
