import type { Locale } from '@/lib/hosting-pages';

type Localized = Record<Locale, string>;

export type TeamMember = {
    id: string;
    // ID Discord : relie le profil au membre renvoyé par l'API staff (/api/staff).
    discordId?: string;
    name: string;
    url?: string;
    // Photo : URL absolue ou fichier dans /public (ex. '/team/aubin.png'). Sans photo, l'initiale est affichée.
    avatar?: string;
    role: Localized;
    speciality: Localized;
    bio: Localized;
};

export const TEAM: TeamMember[] = [
    {
        id: 'console-x1',
        discordId: '1066067393123733595',
        name: 'console-x1',
        url: 'https://me.consolex1.com',
        avatar: 'https://github.com/console-x1.png',
        role: { fr: 'Fondateur & financeur', en: 'Founder & funder' },
        speciality: { fr: 'Infrastructure d’hébergement, Pterodactyl, eggs Node.js et Python', en: 'Hosting infrastructure, Pterodactyl, Node.js and Python eggs' },
        bio: {
            fr: 'Fondateur de consolex1, qu’il finance et dirige. Parti de la création de bots Discord, il a voulu comprendre et construire l’infrastructure derrière un hébergeur : serveurs, panel Pterodactyl et eggs Node.js et Python Universal.',
            en: 'Founder of consolex1, which he funds and leads. Starting from Discord bots, he set out to understand and build the infrastructure behind a hosting provider: servers, the Pterodactyl panel and the Node.js and Python Universal eggs.',
        },
    },
    {
        id: 'aubin',
        discordId: '693034688327057428',
        name: 'Aubin',
        url: 'https://projet-devogelaere.com/',
        role: { fr: 'Co-direction & développement', en: 'Co-lead & development' },
        speciality: { fr: 'Développement web', en: 'Web development' },
        bio: {
            fr: 'Co-dirige consolex1 avec le fondateur et participe à son développement, du site vitrine aux outils qui font tourner le service.',
            en: 'Co-leads consolex1 with the founder and takes part in its development, from the public website to the tools that keep the service running.',
        },
    },
    {
        id: 'sakuraishi',
        discordId: '822874698312318976',
        name: 'Sakuraishi',
        url: 'https://sakuraishi.xyz/',
        role: { fr: 'Co-direction & développement', en: 'Co-lead & development' },
        speciality: { fr: 'Full-stack web, bots Discord', en: 'Full-stack web, Discord bots' },
        bio: {
            fr: 'Développeur full-stack, il co-dirige et co-développe consolex1. À l’aise côté serveur (Node.js, Express, MySQL) comme côté interface (React, Vite, Tailwind CSS), avec une solide expérience des bots Discord.',
            en: 'Full-stack developer who co-leads and co-develops consolex1. Comfortable on the server side (Node.js, Express, MySQL) and on the interface side (React, Vite, Tailwind CSS), with solid Discord bot experience.',
        },
    },
];

export const TEAM_PLACEHOLDER = {
    role: { fr: 'Membre du staff', en: 'Staff member' },
    speciality: { fr: 'À venir', en: 'Coming soon' },
    bio: { fr: 'La présentation de ce membre arrive bientôt.', en: 'This member’s bio is coming soon.' },
} satisfies Pick<TeamMember, 'role' | 'speciality' | 'bio'>;