import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Local Google Guide | Front Porch Growth",
  description:
    "Kevin Patrick's 5-step Local Google Guide playbook — land your first $300/month review client with a Gmail account. Powered by Front Porch Growth AEO.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
