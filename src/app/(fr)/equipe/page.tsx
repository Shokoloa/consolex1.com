import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import TeamPage from '@/components/TeamPage';

export const metadata: Metadata = withSocial('/equipe', {
    title: 'L’équipe consolex1',
    description: 'Rencontrez l’équipe de consolex1 : le fondateur, les administrateurs et les membres de l\'équipe de cet hébergeur indépendant français.',
    alternates: {
        canonical: 'https://consolex1.com/equipe',
        languages: {
            fr: 'https://consolex1.com/equipe',
            en: 'https://consolex1.com/en/team',
            'x-default': 'https://consolex1.com/en/team',
        },
    },
    robots: { index: true, follow: true },
} as Metadata);

export default function EquipePage() {
    return <TeamPage locale="fr" />;
}