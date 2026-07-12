import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Tutorials | Learn Helios Pro Camera & Mobile Filmmaking',
    description: 'Watch video tutorials to master Helios Pro Camera. Learn RAW video recording, color grading, LOG profiles, film emulation, and professional mobile cinematography techniques.',
    keywords: [
        'helios camera tutorial',
        'mobile filmmaking tutorial',
        'raw video recording tutorial',
        'LOG profile video guide',
        'color grading android tutorial',
        'cinema camera app tutorial',
        'professional video recording guide',
        'film emulation tutorial',
    ],
    alternates: {
        canonical: '/tutorial',
    },
    openGraph: {
        title: 'Helios Pro Camera Tutorials',
        description: 'Master mobile cinematography with Helios. Watch video tutorials on RAW recording, color grading, and professional filmmaking.',
        url: 'https://heliosprocamera.studio/tutorial',
        type: 'article',
    },
    twitter: {
        card: 'summary',
        title: 'Helios Pro Camera Tutorials',
        description: 'Master mobile cinematography with Helios video tutorials.',
    },
}

export default function TutorialLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
