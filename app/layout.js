import "./globals.css";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";

export const metadata = {
  title: {
    default: "Ultimate Florida Real Estate | Jupiter, Florida",
    template: "%s | Ultimate Florida Real Estate"
  },
  description: "Personal real estate guidance in Jupiter and the surrounding South Florida communities with Susanna Grubb.",
  metadataBase: new URL("https://www.uflrealestate.com"),
  openGraph: {
    title: "Ultimate Florida Real Estate",
    description: "Find your place in Florida with thoughtful, personal real estate guidance.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
