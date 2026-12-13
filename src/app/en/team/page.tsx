import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import TeamPage from '@/components/TeamPage';

export const metadata: Metadata = withSocial('/en/team', {
    title: 'The consolex1 team',
    description: 'Meet the consolex1 team: the founder, the directors, and the team members behind this independent French hosting provider.',
    alternates: {
        canonical: 'https://consolex1.com/en/team',
        languages: {
            fr: 'https://consolex1.com/equipe',
            en: 'https://consolex1.com/en/team',
            'x-default': 'https://consolex1.com/en/team',
        },
    },
    robots: { index: true, follow: true },
} as Metadata);

export default function TeamPageEn() {
    return <TeamPage locale="en" />;
}