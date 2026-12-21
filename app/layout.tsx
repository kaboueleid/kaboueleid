import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import { TopbarButton } from "@/app/components/TopbarButton";
import "@/app/globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: "700",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kareem Aboueleid",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <div className="flex min-h-screen flex-col items-center px-4">
          <div className="flex w-[min(100%,calc(18rem+22vw),52rem)] flex-1 flex-col">
            <nav className="sticky top-0 z-10 flex items-center justify-center gap-8 bg-background px-12 py-5 text-sm text-neutral-400">
              <TopbarButton href="/" label="Home" />
              <TopbarButton href="/projects" label="Projects" />
              <TopbarButton href="/gallery" label="Gallery" />
            </nav>
            <main className="flex flex-1 flex-col">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
