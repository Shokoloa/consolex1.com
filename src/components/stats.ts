import { useEffect, useState } from 'react';

// API publique : GET / → { serverCount, userCount, eggCount, cached } et GET /stats → détail complet.
// Elle doit autoriser le CORS pour https://consolex1.com (et http://localhost:3000 en développement).
export const STATS_URL = 'https://pterobot.consolex1.com';
const TTL = 60_000;
const REFRESH_INTERVAL = 120_000;
const STORAGE_KEY = 'consolex1_stats_cache';

export type Stats = { serverCount: number; userCount: number; eggCount: number };
export type StatsData = { stats: Stats | null; ready: boolean; failed: boolean; updatedAt: number | null; };

const initial: StatsData = { stats: null, ready: false, failed: false, updatedAt: null, };

let cached: { at: number; promise: Promise<StatsData> } | null = null;

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);

function getLocalCache(): StatsData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initial;

    const parsed = JSON.parse(raw);
    const serverCount = num(parsed?.stats?.serverCount);
    const userCount = num(parsed?.stats?.userCount);
    const eggCount = num(parsed?.stats?.eggCount);
    if (serverCount === null || userCount === null || eggCount === null) return initial;

    return { stats: { serverCount, userCount, eggCount }, ready: true, failed: false, updatedAt: num(parsed.updatedAt) };
  } catch {
    return initial;
  }
}

function saveLocalCache(data: StatsData) {
  if (!data.stats) return;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ stats: data.stats, updatedAt: data.updatedAt, })); } catch { }
}

async function request(): Promise<StatsData> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(STATS_URL, { signal: controller.signal, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(String(res.status));
    const json = await res.json();
    const serverCount = num(json?.serverCount);
    const userCount = num(json?.userCount);
    const eggCount = num(json?.eggCount);
    if (serverCount === null || userCount === null || eggCount === null) throw new Error('payload');
    const result: StatsData = { stats: { serverCount, userCount, eggCount }, ready: true, failed: false, updatedAt: Date.now() };
    saveLocalCache(result);
    return result;
  } catch {
    const local = getLocalCache();
    return { ...local, ready: true, failed: true };
  } finally {
    window.clearTimeout(timer);
  }
}

function load(): Promise<StatsData> {
  if (!cached || Date.now() - cached.at > TTL) cached = { at: Date.now(), promise: request() };
  return cached.promise;
}

export function useStats(): StatsData {
  const [data, setData] = useState<StatsData>(initial);

  useEffect(() => {
    let alive = true;
    const run = () => {
      load().then((next) => {
        if (alive) setData(next);
      });
    };
    const first = window.setTimeout(run, 700); // après le premier affichage
    const id = window.setInterval(run, 120_000);
    return () => {
      alive = false;
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  return data;
}