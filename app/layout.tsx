import type { Metadata } from "next";
import { JetBrains_Mono, Chakra_Petch, Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra-petch",
  weight: ['400', '600', '700'],
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "DEVHORIZON 2026",
  description: "DEVHORIZON_26 tech conference site built from a challenge from Frontend Mentor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", jetBrainsMono.variable, chakraPetch.variable, "font-sans", geist.variable)}
    >
      <body className="bg-neutral-900 p-4 pt-0 md:p-5 md:pt-0 lg:p-10 lg:pt-0" >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
