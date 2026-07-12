import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Documentation | Helios Desktop Studio & HeliosCam Mobile Guide',
    description: 'Complete documentation for Helios Pro Camera. Learn to use RAW video recording, color grading, LOG profiles, film emulation LUTs, waveform, histogram, and manual camera controls on Android.',
    keywords: [
        'helios camera documentation',
        'helios camera tutorial',
        'raw video editing guide',
        'LOG profile tutorial',
        'color grading tutorial android',
        'cinema camera app guide',
        'mobile filmmaking tutorial',
        'helios desktop studio',
        'helioscam guide',
    ],
    alternates: {
        canonical: '/docs',
    },
    openGraph: {
        title: 'Helios Pro Camera Documentation',
        description: 'Complete guides for Helios Desktop Studio and HeliosCam mobile application. Master RAW video recording and professional color grading.',
        url: 'https://heliosprocamera.studio/docs',
        type: 'article',
    },
    twitter: {
        card: 'summary',
        title: 'Helios Pro Camera Documentation',
        description: 'Complete guides for Helios Desktop Studio and HeliosCam mobile app.',
    },
}

export default function DocsLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
