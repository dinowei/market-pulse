import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Market Pulse",
  description: "Terminal financeiro informativo — inicialização do beta.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        {/* Analytics anônimo (PostHog, sem cookies): public/posthog-init.js */}
        <Script src="/posthog-init.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
