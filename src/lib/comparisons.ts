import fs from 'node:fs';
import path from 'node:path';
import { COMPARISONS_DIR, parseComparison, type Comparison } from './comparison-schema';

// Lu au build (export statique) : une comparaison = un fichier JSON mergé dans le dépôt.
export function loadComparisons(): Comparison[] {
    const dir = path.join(process.cwd(), COMPARISONS_DIR);
    if (!fs.existsSync(dir)) return [];
    return fs
        .readdirSync(dir)
        .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
        .map((f) => {
            const id = f.slice(0, -'.json'.length);
            let raw: unknown;
            try {
                raw = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
            } catch {
                throw new Error(`${COMPARISONS_DIR}/${f} : JSON invalide`);
            }
            return parseComparison(id, raw);
        })
        .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}