import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: 'Privacy Policy for HeliosProCam - Learn how we collect, use, and protect your personal data when you use our professional cinema camera app.',
    keywords: [
        'helios privacy policy',
        'heliosprocam privacy',
        'mobile app privacy',
        'data protection',
        'privacy rights',
    ],
    alternates: {
        canonical: '/privacy',
    },
    openGraph: {
        title: 'Privacy Policy | Helios Pro Camera',
        description: 'Learn how Helios Pro Camera collects, uses, and protects your personal data.',
        url: 'https://heliosprocamera.studio/privacy',
        type: 'article',
    },
    twitter: {
        card: 'summary',
        title: 'Privacy Policy | Helios Pro Camera',
        description: 'Learn how Helios Pro Camera protects your privacy.',
    },
}

export default function PrivacyLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
