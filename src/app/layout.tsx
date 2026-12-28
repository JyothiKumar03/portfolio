import type { Metadata } from "next"
import { Hanken_Grotesk, Hedvig_Letters_Serif } from "next/font/google"

import { site } from "@/data/content"
import "./globals.css"

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" })
const hedvig = Hedvig_Letters_Serif({ subsets: ["latin"], weight: "400", variable: "--font-hedvig", display: "swap" })

// Pages are rebuilt every six hours, so the season turns with the month without a new deploy.
export const revalidate = 21600

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Jyothi Kumar Dummala, Applied AI Engineer in India",
  description:
    "Applied AI engineer in Hyderabad, India. I build production AI agents, custom agent harnesses, voice AI and Claude Code skills for research, sales and operations teams.",
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image", creator: "@jyothikumar003" },
}

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <html lang="en" className={`${hanken.variable} ${hedvig.variable}`}>
    <body>{children}</body>
  </html>
)

export default RootLayout
