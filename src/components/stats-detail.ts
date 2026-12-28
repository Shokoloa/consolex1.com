import { useEffect, useState } from 'react';
import { STATS_URL } from './stats';

const STATS_DETAIL_URL = `${STATS_URL}/stats`;
const STORAGE_KEY = 'consolex1_stats_detail_cache';

export type StatsDetail = {
    serverCount: number | null;
    userCount: number | null;
    eggCount: number | null;
    ramAverage: number | null; // octets utilisés en moyenne par serveur
    diskAverage: number | null; // octets utilisés en moyenne par serveur
};

export type StatsDetailState = { data: StatsDetail | null; ready: boolean; failed: boolean; updatedAt: number | null; };

const initial: StatsDetailState = { data: null, ready: false, failed: false, updatedAt: null };

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);

function getLocalCache(): StatsDetailState {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return initial;
        const parsed = JSON.parse(raw);

        return {
            data: {
                serverCount: num(parsed?.data?.serverCount),
                userCount: num(parsed?.data?.userCount),
                eggCount: num(parsed?.data?.eggCount),
                ramAverage: num(parsed?.data?.ramAverage),
                diskAverage: num(parsed?.data?.diskAverage),
            },
            ready: true,
            failed: false,
            updatedAt: num(parsed.updatedAt),
        };
    } catch {
        return initial;
    }
}

function saveLocalCache(state: StatsDetailState) {
    if (!state.data) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ data: state.data, updatedAt: state.updatedAt })); } catch { }
}

// Lit GET /stats une seule fois au chargement de la page
export function useStatsDetail(): StatsDetailState {
    const [state, setState] = useState(initial);

    useEffect(() => {
        let alive = true;
        const local = getLocalCache();
        if (local.data) setState(local);
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 8000);

        (async () => {
            try {
                const res = await fetch(STATS_DETAIL_URL, { signal: controller.signal, headers: { Accept: 'application/json' } });
                if (!res.ok) throw new Error(String(res.status));
                const json = await res.json();
                const data: StatsDetail = {
                    serverCount: num(json?.serverCount),
                    userCount: num(json?.userCount),
                    eggCount: num(json?.eggCount),
                    ramAverage: num(json?.global?.ram?.average),
                    diskAverage: num(json?.global?.disk?.average),
                };
                if (!Object.values(data).some(v => v !== null)) throw new Error('Invalid API payload');
                const next: StatsDetailState = { data, ready: true, failed: false, updatedAt: Date.now() };
                saveLocalCache(next);
                if (alive) setState(next);
            } catch {
                if (alive) setState({ ...getLocalCache(), ready: true, failed: true });
            } finally {
                window.clearTimeout(timer);
            }
        })();
        return () => {
            alive = false;
            controller.abort();
            window.clearTimeout(timer);
        };
    }, []);

    return state;
}