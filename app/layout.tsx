import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Email Audit Tool – Audit Email Lists for Compliance Gaps",
  description: "Scan email lists for missing consent records, flag risky contacts, and generate GDPR compliance reports. Built for marketing teams, email agencies, and SaaS companies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6a7c1fb4-4390-4da8-8c76-7e87ec1f59ee"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
