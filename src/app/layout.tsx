import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/context/auth-provider";
import { WatchlistProvider } from "@/context/watchlist-provider";
import Header from "@/components/header";
import { cn } from "@/lib/utils";
import { SearchProvider } from "@/context/search-provider";

const SITE_URL = "https://web-platform-xi-inky.vercel.app";
const DESCRIPTION =
  "Your universe of streaming. An open source movie streaming web app.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "StreamVerse",
  applicationName: "StreamVerse",
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon-32.png", type: "image/png", sizes: "32x32" }],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "StreamVerse",
    locale: "en_US",
    url: "/",
    title: "StreamVerse",
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "StreamVerse: your universe of streaming",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "StreamVerse",
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "StreamVerse",
  url: `${SITE_URL}/`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn("font-body antialiased")}>
        <SearchProvider>
          <AuthProvider>
            <WatchlistProvider>
              <div className="relative flex min-h-screen w-full flex-col">
                <Header />
                <main className="flex-1">{children}</main>
              </div>
              <Toaster />
            </WatchlistProvider>
          </AuthProvider>
        </SearchProvider>
      </body>
    </html>
  );
}
