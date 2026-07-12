import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Mobile LOG Color Profiles | S-Log, LogC, V-Log on Android',
    description: 'Shoot with mobile LOG color profiles on Android, including S-Log2, S-Log3, LogC3, LogC4, V-Log, C-Log, and D-Log. Flat, low-contrast capture built for professional color grading.',
    keywords: [
        'mobile log color profiles',
        'log profile video android',
        's-log android',
        'logc android',
        'v-log mobile',
        'log video recording',
        'flat profile video android',
        '10-bit log video android',
        'log color grading mobile',
    ],
    alternates: {
        canonical: '/log-profiles-mobile',
    },
    openGraph: {
        title: 'Mobile LOG Color Profiles | Helios Pro Camera',
        description: 'Shoot flat, low-contrast LOG footage on Android with S-Log2, S-Log3, LogC3, LogC4, V-Log, C-Log, and D-Log profiles, then grade it like a cinema camera.',
        url: 'https://heliosprocamera.studio/log-profiles-mobile',
        type: 'article',
    },
    twitter: {
        card: 'summary',
        title: 'Mobile LOG Color Profiles | Helios Pro Camera',
        description: 'Shoot LOG on Android and grade it like a cinema camera.',
    },
}

export default function LogProfilesMobileLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
