import type { Metadata } from "next";

import "@/styles.css";

import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Smart Health Mongolia",
  description:
    "AI-powered bilingual healthcare platform UI for Mongolia with assistant, analytics, and admin workflows.",
  authors: [{ name: "Lovable" }],
  openGraph: {
    title: "Smart Health Mongolia",
    description:
      "Production-style healthcare SaaS interface with an AI assistant, dashboards, and medical workflows.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@Lovable",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
