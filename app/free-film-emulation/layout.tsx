import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Free Film Emulation App for Android | Kodak, CineStill LUTs',
    description: 'Free film emulation app for Android with built-in Kodak Vision3, CineStill 800T, and Fujifilm Eterna looks, plus real-time film grain and halation effects. No subscription required.',
    keywords: [
        'free film emulation app android',
        'film emulation android',
        'film grain camera app',
        'kodak vision3 lut free',
        'cinestill 800t android',
        'halation effect camera app',
        'film look camera app android',
        'analog film simulator android',
    ],
    alternates: {
        canonical: '/free-film-emulation',
    },
    openGraph: {
        title: 'Free Film Emulation App for Android | Helios Pro Camera',
        description: 'Shoot with Kodak Vision3, CineStill 800T, and Fujifilm Eterna film emulation, plus real-time grain and halation &mdash; free on Android.',
        url: 'https://heliosprocamera.studio/free-film-emulation',
        type: 'article',
    },
    twitter: {
        card: 'summary',
        title: 'Free Film Emulation App for Android | Helios Pro Camera',
        description: 'Real film stock looks, grain, and halation, free on Android.',
    },
}

export default function FreeFilmEmulationLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
