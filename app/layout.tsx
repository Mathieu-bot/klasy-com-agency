import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Baumans, Poppins } from "next/font/google"
import "./globals.css"

const baumans = Baumans({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-baumans",
})

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "KlasyCom Agency - Agence de communication pensée pour l'éducation",
  description: "Nous valorisons vos projets digitaux par des messages clairs et impactants.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${baumans.variable} ${poppins.variable}`}>
        {children}
      </body>
    </html>
  )
}

