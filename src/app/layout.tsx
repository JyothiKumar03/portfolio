import type { Metadata } from "next"
import { Chivo } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { site } from "@/data/content"
import "./globals.css"

const chivo = Chivo({ subsets: ["latin"], variable: "--font-chivo", display: "swap" })

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t='light';var d=document.documentElement;d.classList.toggle('dark',t==='dark');d.style.colorScheme=t;}catch(e){}})();`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Jyothi Kumar Dummala — Applied AI Engineer in India",
  description:
    "Applied AI engineer in Hyderabad, India. I build production AI agents, custom agent harnesses, voice AI and Claude Code skills for research, sales and operations teams.",
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image", creator: "@jyothikumar003" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-type="software"
      className={chivo.variable}
      style={{ colorScheme: "light" }}
      suppressHydrationWarning
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="page-type" content="software" />
        <meta name="site-kind" content="software" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
