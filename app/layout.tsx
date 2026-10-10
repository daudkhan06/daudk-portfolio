
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daud Khan | Software Developer",
  description:
    "Personal portfolio of Daud Khan, a Computer Science student at the University of Manchester.",
  metadataBase: new URL("https://daudk.me"),
  openGraph: {
    title: "Daud Khan | Software Developer",
    description:
      "Projects, experience and technologies.",
    url: "https://daudk.me",
    siteName: "Daud Khan",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
