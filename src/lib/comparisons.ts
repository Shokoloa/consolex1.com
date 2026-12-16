import fs from 'node:fs';
import path from 'node:path';
import { COMPARISONS_DIR, parseComparison, type Comparison } from './comparison-schema';

// Les témoignages sont des fichiers TXT ajoutés manuellement par l'équipe.
export function loadComparisons(): Comparison[] {
    const dir = path.join(process.cwd(), COMPARISONS_DIR);
    if (!fs.existsSync(dir)) return [];
    const templateFiles = new Set(['template.txt', '_template.txt', 'example.txt', '_example.txt']);
    return fs
        .readdirSync(dir)
        .filter((file) => {
            const normalized = file.toLowerCase();
            return normalized.endsWith('.txt')
                && !normalized.startsWith('_')
                && !templateFiles.has(normalized);
        })
        .map((file) => {
            const id = file.slice(0, -'.txt'.length);
            const raw = fs.readFileSync(path.join(dir, file), 'utf8');
            return parseComparison(id, raw);
        })
        .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}