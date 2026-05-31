import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Remote Onboarding Progress Tracker",
  description: "Track new hire onboarding completion rates. Dashboard for HR managers and remote team leads."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b48bbe14-77fb-43bc-be54-388c2b0453ee"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
