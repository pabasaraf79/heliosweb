import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'HeliosCam Pro vs FiLMiC Pro vs MotionCam Pro | Cinema App Comparison',
    description: 'Compare HeliosCam Pro, FiLMiC Pro, and MotionCam Pro features. See why Helios offers the best RAW video recording, log profiles, film emulation LUTs, and manual camera controls for Android filmmaking without subscriptions.',
    keywords: [
        'helioscam pro vs filmic pro',
        'helioscam pro vs motioncam pro',
        'android cinema camera comparison',
        'best raw video recording app android',
        'log profile camera comparison',
        'mobile filmmaking app comparison',
    ],
    openGraph: {
        title: 'HeliosCam Pro vs FiLMiC Pro vs MotionCam Pro',
        description: 'See the feature comparison between the best Android cinema camera apps. Discover HeliosCam features: RAW recording, film emulation LUTs, and wireless monitoring.',
        url: 'https://heliosprocamera.studio/compare',
        type: 'article',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'HeliosCam Pro vs FiLMiC Pro vs MotionCam Pro',
        description: 'Comprehensive features and pricing comparison of mobile cinema camera applications.',
    },
}

export default function CompareLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
