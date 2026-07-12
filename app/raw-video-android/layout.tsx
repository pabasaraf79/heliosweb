import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'RAW Video Capture for Android | True RAW Recording',
    description: 'Capture true RAW video on Android with Helios. Record uncompressed 8/10-bit YUV .helios RAW files at up to 500Mbps with full manual controls, then grade them in Helios Desktop Studio.',
    keywords: [
        'raw video capture android',
        'raw video recording android',
        'android raw video app',
        'uncompressed video android',
        '10-bit raw video android',
        'raw video converter',
        'cinema camera raw android',
        'manual video controls android',
    ],
    alternates: {
        canonical: '/raw-video-android',
    },
    openGraph: {
        title: 'RAW Video Capture for Android | Helios Pro Camera',
        description: 'Record true RAW video on Android — uncompressed 8/10-bit YUV at up to 500Mbps, with full manual controls and a desktop grading suite.',
        url: 'https://heliosprocamera.studio/raw-video-android',
        type: 'article',
    },
    twitter: {
        card: 'summary',
        title: 'RAW Video Capture for Android | Helios Pro Camera',
        description: 'Record true RAW video on Android with full manual controls, then grade it in Helios Desktop Studio.',
    },
}

export default function RawVideoAndroidLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
