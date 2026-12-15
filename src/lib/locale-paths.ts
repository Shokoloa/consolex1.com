// Correspondance FR <-> EN de chaque page, pour que le sélecteur de langue reste sur la même page.
// (fichier volontairement léger : il est embarqué côté client par le Header)

const PAIRS: [fr: string, en: string][] = [
    ['/', '/en'],
    ['/tarif', '/en/pricing'],
    ['/faq', '/en/faq'],
    ['/guides', '/en/guides'],
    ['/a-propos', '/en/about'],
    ['/stats', '/en/stats'],
    ['/comparateur-hebergeurs', '/en/hosting-comparison'],
    ['/comparatif', '/en/compare'],
    ['/equipe', '/en/team'],
    ['/cgu', '/en/terms'],
    ['/mentions', '/en/legal-notice'],
    ['/politique-de-confidentialite', '/en/privacy-policy'],
    ['/hebergement-bot-discord', '/en/discord-bot-hosting'],
    ['/hebergement-bot-discord', '/en/bot-discord-hosting'],
    ['/hebergement-bot-discord-nodejs', '/en/discord-bot-nodejs-hosting'],
    ['/hebergement-bot-discord-python', '/en/discord-bot-python-hosting'],
    ['/hebergement-france', '/en/france-hosting'],
    ['/hebergement-nodejs', '/en/nodejs-hosting'],
    ['/hebergement-python', '/en/python-hosting'],
    ['/hebergement-pterodactyl', '/en/pterodactyl-hosting'],
    ['/hebergement-gratuit', '/en/free-hosting'],
    ['/hebergement-gratuit-france', '/en/free-hosting-france'],
    ['/hebergement-gratuit-sans-carte-bancaire', '/en/free-hosting-without-credit-card'],
];

// Guides : même ordre dans les deux langues (cf. src/lib/guides.ts)
const GUIDES: [fr: string, en: string][] = [
    ['heberger-bot-discord-gratuitement', 'host-discord-bot-for-free'],
    ['heberger-application-nodejs-gratuitement', 'host-nodejs-app-for-free'],
    ['heberger-bot-python-gratuitement', 'host-python-bot-for-free'],
    ['deployer-bot-discordjs', 'deploy-discordjs-bot'],
    ['deployer-bot-discord-py', 'deploy-discord-py-bot'],
    ['creer-un-serveur-consolex1', 'create-consolex1-server'],
    ['guide-complet-panel-pterodactyl', 'pterodactyl-panel-guide'],
    ['depanner-deploiement-nodejs', 'troubleshoot-nodejs-deployment'],
    ['depanner-deploiement-python', 'troubleshoot-python-deployment'],
    ['sauvegardes-et-persistance-applications', 'backups-and-data-persistence'],
    ['hebergement-gratuit-ou-vps', 'free-hosting-vs-vps'],
    ['pterodactyl-ou-vps-autogere', 'pterodactyl-vs-self-managed-vps'],
    ['discordjs-ou-discordpy', 'discordjs-vs-discordpy'],
];

const toEn = new Map<string, string>();
const toFr = new Map<string, string>();
const add = (fr: string, en: string) => {
    if (!toEn.has(fr)) toEn.set(fr, en);
    if (!toFr.has(en)) toFr.set(en, fr);
};
PAIRS.forEach(([fr, en]) => add(fr, en));
GUIDES.forEach(([fr, en]) => add(`/guides/${fr}`, `/en/guides/${en}`));

/** Chemin équivalent dans l'autre langue (accueil de l'autre langue si aucune correspondance). */
export function getAlternatePath(pathname: string | null, locale: 'fr' | 'en'): string {
    const path = (pathname ?? '/').replace(/\/+$/, '') || '/';
    if (locale === 'fr') return toEn.get(path) ?? '/en';
    return toFr.get(path) ?? '/';
}