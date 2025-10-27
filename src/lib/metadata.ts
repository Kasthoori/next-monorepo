import type { Metadata } from 'next';

export const SITE_URL = 'https://localhost:3000';

export const defaultMetadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: 'AEO Next Starter',
        template: 's% - AEO Next Starter',
    },
    description: 'Concise Answers  + JSON-LD (FAQ/HowTo/QAPage) for AI answer engines.',
    alternates: {canonical: '/'},
    openGraph: {
        type: 'website',
        url: SITE_URL,
        title: 'AEO Next Starter',
        description: 'Concise Answers with server-rendered HTML.',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'AEO Next Starter',
        description: 'Concise Answers with server-rendered HTML.',
    },
};