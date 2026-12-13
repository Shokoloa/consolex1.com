// Format d'un fichier content/comparisons/*.json (une comparaison par fichier, proposée via PR).
export const CRITERIA_KEYS = ['performance', 'uptime', 'support', 'ease', 'value', 'features'] as const;
export type CriterionKey = (typeof CRITERIA_KEYS)[number];

export type Comparison = {
    id: string; // nom du fichier, sans .json
    provider: string;
    author?: string;
    date: string; // YYYY-MM-DD
    ratings: Record<CriterionKey, number>;
    comment?: string;
};

// Dépôt ciblé par le bouton « Proposer sur GitHub » (ouvre l'éditeur web, qui fork + crée la PR tout seul).
export const COMPARISONS_REPO = 'consolex1/consolex1.com';
export const COMPARISONS_BRANCH = 'main';
export const COMPARISONS_DIR = 'content/comparisons';

const LINK = /https?:\/\/|www\./i;
const KEYS = ['provider', 'author', 'date', 'ratings', 'comment'];

// Lève une erreur claire : elle fait échouer le build, donc la vérification de la PR.
export function parseComparison(id: string, raw: unknown): Comparison {
    const fail = (msg: string): never => {
        throw new Error(`${COMPARISONS_DIR}/${id}.json : ${msg}`);
    };
    if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return fail('objet JSON attendu');
    const o = raw as Record<string, unknown>;

    for (const k of Object.keys(o)) if (!KEYS.includes(k)) fail(`champ inconnu « ${k} »`);

    const text = (k: string, max: number, required: boolean) => {
        const v = o[k];
        if (v === undefined && !required) return undefined;
        if (typeof v !== 'string' || !v.trim() || v.length > max) return fail(`« ${k} » doit être un texte de 1 à ${max} caractères`);
        if (LINK.test(v)) return fail(`« ${k} » ne doit pas contenir de lien`);
        return v.trim();
    };

    const provider = text('provider', 70, true) as string;
    const author = text('author', 40, false);
    const comment = text('comment', 600, false);

    const date = o.date;
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) fail('« date » doit être au format AAAA-MM-JJ');

    const r = o.ratings as Record<string, unknown> | undefined;
    if (typeof r !== 'object' || r === null) return fail('« ratings » manquant');
    for (const k of Object.keys(r)) if (!(CRITERIA_KEYS as readonly string[]).includes(k)) fail(`critère inconnu « ${k} »`);
    const ratings = {} as Record<CriterionKey, number>;
    for (const k of CRITERIA_KEYS) {
        const n = r[k];
        if (typeof n !== 'number' || !Number.isInteger(n) || n < 1 || n > 5) fail(`« ratings.${k} » doit être un entier de 1 à 5`);
        ratings[k] = n as number;
    }

    return { id, provider, author, date: date as string, ratings, comment };
}