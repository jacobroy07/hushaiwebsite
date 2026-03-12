import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, DM_Sans } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Hushai Consultants LLP – Corporate Compliance Excellence",
  description:
    "Your strategic legal partner for business growth in India. Expert services in corporate compliance, FDI, SEBI, XBRL, and company incorporation with 15+ years of experience.",
  keywords: "corporate compliance, SEBI compliance, FDI, FEMA, company incorporation, XBRL services, private equity, India business advisory, Hushai Consultants",
  authors: [{ name: "Hushai Consultants LLP" }],
  openGraph: {
    title: "Hushai Consultants LLP – Corporate Compliance Excellence",
    description: "Your strategic legal partner for business growth in India.",
    type: "website",
    locale: "en_IN",
    siteName: "Hushai Consultants LLP",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`scroll-smooth ${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        <div className="min-h-screen bg-white">{children}</div>
      </body>
    </html>
  )
}
