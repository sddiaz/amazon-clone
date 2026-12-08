import type { Metadata } from "next";
import "./styles/globals.css";
import ProviderWrapper from "./provider";
import Navbar from "./components/Isolated/Navbar/Navbar";
import FirebaseInitializer from "@/lib/firebase/initializer";
import Footer from "./components/Isolated/Footer/Footer";
import DemoBanner from "./components/Shared/DemoBanner";
import { BRAND_NAME } from "./brand";

export const metadata: Metadata = {
  title: BRAND_NAME,
  description: "A portfolio demo store. Not a real shop and not affiliated with Amazon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="min-h-screen flex flex-col">
          <ProviderWrapper>
            <FirebaseInitializer />
            <DemoBanner />
            <Navbar />
            {children}
            <Footer />
          </ProviderWrapper>
        </div>
      </body>
    </html>
  );
}
