import "@/styles/global.css"
import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { siteUrl } from "@/consts"

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    icons: { icon: { url: "/favicon.png", type: "image/png" } },
}

export const viewport: Viewport = {
    themeColor: "#04A4EC",
}

const themeScript = `try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';localStorage.setItem('theme',t)}document.documentElement.setAttribute('data-theme',t)}catch(e){}`

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
                <link
                    rel="preload"
                    href="/assets/fonts/InterVariable.woff2"
                    as="font"
                    type="font/woff2"
                    crossOrigin="anonymous"
                />
                <script
                    async
                    src="https://offen.atums.world/script.js"
                    data-account-id="85da7054-684c-4cdd-a821-cc018ff1da30"
                />
            </head>
            <body>{children}</body>
        </html>
    )
}
