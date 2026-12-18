export type Comparison = {
    id: string;
    title: string;
    author: string;
    provider: string;
    date: string;
    verified: boolean;
    content: string;
};

export const COMPARISONS_DIR = 'content/comparisons';

/**
 * Format d'un témoignage .txt : métadonnées simples, séparateur ---, puis texte libre.
 * Les témoignages sont ajoutés manuellement par l'équipe après vérification.
 */
export function parseComparison(id: string, raw: string): Comparison {
    const fail = (message: string): never => {
        throw new Error(`${COMPARISONS_DIR}/${id}.txt : ${message}`);
    };

    const separator = raw.match(/^\s*---\s*$/m);
    if (!separator || separator.index === undefined) return fail('séparateur --- manquant entre les informations et le témoignage');

    const metadataText = raw.slice(0, separator.index);
    const content = raw.slice(separator.index + separator[0].length).trim();
    const metadata: Record<string, string> = {};

    for (const line of metadataText.split(/\r?\n/)) {
        if (!line.trim()) continue;
        const match = line.match(/^([A-Za-z]+)\s*:\s*(.*)$/);
        if (!match) return fail(`métadonnée invalide : « ${line} »`);
        const [, key, value] = match;
        if (!['Title', 'Author', 'Provider', 'Date', 'Verified'].includes(key)) return fail(`métadonnée inconnue « ${key} »`);
        metadata[key] = value.trim();
    }

    for (const key of ['Title', 'Author', 'Provider', 'Date', 'Verified']) {
        if (!metadata[key]) return fail(`métadonnée « ${key} » manquante`);
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(metadata.Date) || Number.isNaN(Date.parse(metadata.Date))) return fail('« Date » doit être au format AAAA-MM-JJ');
    if (!['true', 'false'].includes(metadata.Verified.toLowerCase())) return fail('« Verified » doit être true ou false');
    if (!content) return fail('le texte du témoignage est vide');

    return {
        id,
        title: metadata.Title,
        author: metadata.Author,
        provider: metadata.Provider,
        date: metadata.Date,
        verified: metadata.Verified.toLowerCase() === 'true',
        content,
    };
}