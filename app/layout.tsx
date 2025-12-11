import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "गुप्त पुस्तक सारांश",
  description: "हिंदी में द सीक्रेट पुस्तक का सारांश और सुंदर पीडीएफ डिज़ाइन",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
