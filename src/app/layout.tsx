import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";

// The Yogagarhi wordmark is set in Cormorant Garamond: the whole site uses it.
const cormorant = Cormorant_Garamond({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yogagarhi | Yoga Alliance Teacher Training in Bali, Rishikesh & Varkala",
  description:
    "Yoga Alliance certified 100, 200 and 300 hour yoga teacher training and retreats in Bali, Rishikesh and Varkala. Small groups, Himalayan lineage, lifelong support.",
};

export const viewport: Viewport = {
  themeColor: "#FCFBF8",
};

// Hide reveal targets before first paint (only when motion is allowed). If the
// motion script never starts, a timeout shows everything anyway.
const boot = `(function(){var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('js')},3000)}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cormorant.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
