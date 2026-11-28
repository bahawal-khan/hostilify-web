import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppProvider } from "@/lib/store";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CompareBar, DemoGuide } from "@/components/DemoGuide";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: { default: `${BRAND.name} · Verified hostels for students`, template: `%s · ${BRAND.name}` },
  description: "Find verified student hostels in Lahore, Islamabad and Karachi with real photos, honest prices and a 5-15% student discount. No brokers, no haggling.",
};

export const viewport: Viewport = {
  themeColor: "#0b7a5c",
  width: "device-width",
  initialScale: 1,
};

const themeScript = `try{var t=localStorage.getItem('hostilify-theme');if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <AppProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CompareBar />
          <DemoGuide />
        </AppProvider>
      </body>
    </html>
  );
}
