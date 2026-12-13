import { useEffect, useState } from 'react';

// GET → { guildId, roleId, roleName, count, members: [{ id, username, displayName, avatar, bot, joinedAt }] }
// Le site est en HTTPS : l'API doit l'être aussi (sinon le navigateur bloque l'appel, « mixed content »)
// et autoriser le CORS pour https://consolex1.com (et http://localhost:3000 en développement).
export const STAFF_URL = 'http://node-1.consolex1.com:3004/api/staff';
export type StaffMember = { id: string; username: string; displayName: string; avatar: string | null };

// Les pseudos Discord portent un suffixe de série (« Pseudo | 17 🔥 ») qu'on n'affiche pas.
export const cleanName = (value: string) => value.replace(/\s*\|\s*\d+\s*🔥.*$/u, '').trim();
const str = (v: unknown) => (typeof v === 'string' ? v : '');

export function useStaff(): StaffMember[] | null {
    const [members, setMembers] = useState<StaffMember[] | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 8000);
        fetch(STAFF_URL, { signal: controller.signal, headers: { Accept: 'application/json' } })
            .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
            .then((json) => {
                if (!Array.isArray(json?.members)) throw new Error('payload');
                const list: StaffMember[] = json.members
                    .filter((m: { bot?: unknown; id?: unknown }) => m && !m.bot && str(m.id))
                    .map((m: Record<string, unknown>) => ({
                        id: str(m.id),
                        username: str(m.username),
                        displayName: cleanName(str(m.displayName)) || str(m.username),
                        avatar: str(m.avatar) || null,
                    }));
                if (list.length) setMembers(list);
            })
            .catch(() => { }) // on garde la liste statique de team.ts
            .finally(() => window.clearTimeout(timer));
        return () => {
            controller.abort();
            window.clearTimeout(timer);
        };
    }, []);

    return members;
}