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
    {
        id: 'luox',
        discordId: '652920553866526780',
        name: 'Luox',
        url: 'https://guns.lol/luox',
        role: { fr: 'Associé Fondateur', en: 'Founding Partner' },
        speciality: { fr: 'Full-stack web, bots Discord', en: 'Full-stack web, Discord bots' },
        bio: {
            fr: 'Partenaire fondateur de consolex1. J\'ai déjà géré plusieurs hébergeurs avant, comme SilverHost ou Unixsys (c\'est sûrement de là que vous venez 👀). Aussi, allez voir mon github (j\'ai plus d\'inspi)',
            en: 'Founding partner of consolex1. I’ve managed several hosting providers in the past, such as SilverHost or Unixsys (which is likely where you’re coming from 👀). Also, check out my GitHub (I’ve run out of inspiration for this bio).'
        },
    },
    {
        id: 'isaia',
        discordId: '1437870991266287728',
        name: 'Isaïa',
        url: undefined,
        role: { fr: 'Équipe de support', en: 'Support Team' },
        speciality: { fr: 'Développement web, applications web et bots Discord.', en: 'Web development, web applications, and Discord bots.' },
        bio: {
            fr: 'Développeur full-stack, il participe au développement de consolex1. Spécialisé principalement dans le développement web et la création d\'applications, il maîtrise notamment HTML, CSS, JavaScript, React, Node.js et Python. Il possède également de l\'expérience dans le développement de bots Discord.',
            en: 'As a full-stack developer, he contributes to the development of consolex1. Specializing primarily in web development and application creation, he is proficient in technologies including HTML, CSS, JavaScript, React, Node.js, and Python. He also has experience in developing Discord bots.',
        },
    },
    {
        id: 'mrkiller',
        discordId: '1297621565717872832',
        name: 'MR.YAGAMI60',
        url: undefined,
        role: { fr: 'Équipe de support', en: 'Support Team' },
        speciality: { fr: 'Développeur Python, équipe « Staff & Support » chez consolex1', en: 'Python programmer, Staff & Support at consolex1' },
        bio: {
            fr: 'Membre de l\'équipe et du support chez consolex1, doté de solides compétences en Python, d\'une expérience pratique dans l\'hébergement de bots Discord et de jeux, ainsi que de connaissances en développement frontend (HTML, CSS et JavaScript) - avec pour priorité d\'aider les utilisateurs de manière rapide et efficace.',
            en: 'Staff and support member at consolex1 with strong Python skills, practical knowledge in hosting Discord bots and games, and some frontend experience alongside HTML, CSS, and JavaScript-focused on helping users quickly and effectively.',
        },
    },
    {
        id: 'melodixxx.6_88517',
        discordId: '1251583427136716835',
        name: 'Mélodixxx.6',
        url: undefined,
        role: { fr: 'Équipe de modération', en: 'Moderation Team' },
        speciality: { fr: 'Équipe « Modération » chez consolex1', en: 'Moderation at consolex1' },
        bio: {
            fr: 'Modératrice Discord depuis décembre 2026. Fondatrice de serveur Discord depuis juin 2024',
            en: 'Discord moderator since December 2026. Discord server founder since June 2024.',
        },
    },
    {
        id: 'mr_lyess_officiel',
        discordId: '977652795199074394',
        name: 'Mr_Lyess_Officiel',
        url: undefined,
        role: { fr: 'Équipe de support', en: 'Support Team' },
        speciality: { fr: 'Développement de bots discord et de site internet', en: 'Development of Discord bots and websites' },
        bio: {
            fr: 'Je fait parti de l\'équipe de consolex1 en tant que Support Junior. Mon rôle consiste de vous accompagnez dans l\'utilisation de vos services, répondre à vos question et de vous aidez lorsque vous rencontré des difficultés. Je suis une personne patient et à l\'écoute.',
            en: 'I am part of the consolex1 team as a Junior Support Specialist. My role is to assist you in using your services, answer your questions, and provide help whenever you encounter any difficulties. I am a patient person who truly listens.',
        },
    },
];

export const TEAM_PLACEHOLDER = {
    role: { fr: 'Membre du staff', en: 'Staff member' },
    speciality: { fr: 'À venir', en: 'Coming soon' },
    bio: { fr: 'La présentation de ce membre arrive bientôt.', en: 'This member’s bio is coming soon.' },
} satisfies Pick<TeamMember, 'role' | 'speciality' | 'bio'>;