import {Cormorant_Garamond, DM_Sans} from 'next/font/google'

import {Providers} from '@/app/providers'
import {Layout} from '@/components/Layout'
import {
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_TITLE,
    SITE_URL,
    personJsonLd,
    websiteJsonLd,
} from '@/lib/seo'

import '@/styles/tailwind.css'

const fontSans = DM_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-body',
    display: 'swap',
})

const fontDisplay = Cormorant_Garamond({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-display',
    display: 'swap',
})

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        template: '%s - Christian Nicolussi (geb. Bernhard)',
        default: SITE_TITLE,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    authors: [{name: 'Christian Nicolussi', url: SITE_URL}],
    creator: 'Christian Nicolussi',
    publisher: 'Christian Nicolussi',
    keywords: [
        'Christian Nicolussi',
        'Christian Bernhard',
        'Artificial Intelligence',
        'Agentic AI',
        'Enterprise AI',
        'LLM',
        'RAG',
        'AI keynote speaker',
    ],
    alternates: {
        canonical: '/',
        types: {
            'application/rss+xml': '/feed.xml',
        },
    },
    openGraph: {
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        url: '/',
        siteName: SITE_NAME,
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
        },
    },
}

export default function RootLayout({children}) {
    return (
        <html
            lang="en"
            className={`${fontSans.variable} ${fontDisplay.variable} h-full antialiased`}
            suppressHydrationWarning
        >
        <body className="flex h-full bg-stone-200/90 font-sans dark:bg-zinc-950">
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify([personJsonLd, websiteJsonLd]).replace(/</g, '\\u003c'),
            }}
        />
        <Providers>
            <div className="flex w-full">
                <Layout>{children}</Layout>
            </div>
        </Providers>
        </body>
        </html>
    )
}
