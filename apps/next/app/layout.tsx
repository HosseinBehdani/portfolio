import type { Metadata, Viewport } from 'next';

import fa from '@portfolio/translations/fa';

import Providers from './providers/Providers';

import './globals.css';

const siteUrl = 'https://portfolio-one-teal-25.vercel.app';

const siteTitle = fa.meta.title;

const siteDescription = fa.meta.description;

const profileImage = '/assets/images/My%20photo%20hero.webp';

const themeBootScript = `(function(){try{var stored=localStorage.getItem('theme');var dark=stored==='dark'||(stored!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',dark);}catch(e){}})();`;

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },
        { media: '(prefers-color-scheme: dark)', color: '#050816' }
    ],
    colorScheme: 'light dark'
};

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),

    title: siteTitle,

    description: siteDescription,

    keywords: [
        'Hossein Behdani',
        'Front-End Developer',
        'Angular Developer',
        'React Developer',
        'Next.js Developer',
        'Web Developer'
    ],

    authors: [
        {
            name: 'Hossein Behdani'
        }
    ],

    creator: 'Hossein Behdani',

    publisher: 'Hossein Behdani',

    applicationName: 'Hossein Behdani Portfolio',

    alternates: {
        canonical: '/angular/'
    },

    icons: {
        icon: [
            {
                url: '/next/favicon.svg?v=6',
                type: 'image/svg+xml'
            },
            {
                url: '/next/favicon.ico?v=6',
                sizes: '48x48',
                type: 'image/x-icon'
            }
        ],
        apple: '/assets/images/Logo.webp'
    },

    manifest: '/next/site.webmanifest',

    verification: {
        google: 'Tw_KnWBb4yCX3u1_0PHf0nvZ5_Ylrr44g_Ug7VivnNc'
    },

    openGraph: {
        type: 'website',
        locale: 'fa_IR',
        alternateLocale: ['en_US'],
        url: '/next/',
        siteName: fa.meta.siteName,
        title: fa.meta.ogTitle,
        description: fa.meta.ogDescription,
        images: [
            {
                url: profileImage,
                width: 800,
                height: 800,
                alt: fa.meta.ogTitle
            }
        ]
    },

    twitter: {
        card: 'summary_large_image',
        title: siteTitle,
        description: siteDescription,
        images: [profileImage]
    },

    robots: {
        index: true,
        follow: true
    }
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Hossein Behdani',
    alternateName: 'حسین بهدانی',
    url: `${siteUrl}/next/`,
    image: `${siteUrl}${profileImage}`,
    jobTitle: 'Front-End Developer',
    email: 'mailto:behdanihosain@gmail.com',
    sameAs: [
        'https://t.me/Hos3sein_B',
        'https://www.instagram.com/hosein_behdani/',
        'https://www.linkedin.com/in/hossein-behdani',
        'https://github.com/HosseinBehdani'
    ],
    knowsAbout: [
        'Angular',
        'React',
        'Next.js',
        'TypeScript',
        'Front-End Development'
    ]
};

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fa" dir="rtl" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
            </head>

            <body>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(jsonLd)
                    }}
                />

                <Providers>
                    {children}
                </Providers>
            </body>
        </html>
    );
}