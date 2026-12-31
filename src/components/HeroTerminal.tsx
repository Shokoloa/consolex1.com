'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

type Locale = 'fr' | 'en';

const text = {
  fr: {
    title: '#commandes · consolex1',
    demo: 'démo',
    registered: 'Compte vérifié',
    slashHint: 'Créer un serveur d’hébergement',
    prompt: 'Choisis un environnement',
    deploy: 'Déploiement à Paris (Equinix PA5)',
    logs: [
      'Allocation des ressources',
      'Création du conteneur',
      'Installation des dépendances',
      'Démarrage du serveur',
    ],
    online: 'Serveur en ligne',
    location: 'Paris · Equinix PA5',
    uptime: 'actif depuis',
    ram: 'RAM',
    steps: ['Commande', 'Environnement', 'Déploiement', 'En ligne'],
  },
  en: {
    title: '#commands · consolex1',
    demo: 'demo',
    registered: 'Account verified',
    slashHint: 'Create a hosting server',
    prompt: 'Pick an environment',
    deploy: 'Deploying in Paris (Equinix PA5)',
    logs: [
      'Allocating resources',
      'Creating the container',
      'Installing dependencies',
      'Starting the server',
    ],
    online: 'Server online',
    location: 'Paris · Equinix PA5',
    uptime: 'up for',
    ram: 'RAM',
    steps: ['Command', 'Environment', 'Deploy', 'Online'],
  },
} as const;

const ENVS = [
  { name: 'Node.js', color: '#6cc24a' },
  { name: 'Python', color: '#5aa9ff' },
  { name: 'nginx', color: '#46c08a' },
  { name: 'Java', color: '#ff8f2e' },
  { name: 'Go', color: '#2bc4e0' },
  { name: 'Rust', color: '#e0705a' },
];

// Environnements choisis tour à tour à chaque boucle de la démo
const PICKS = [0, 1, 4];
const SPINNER = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
const CMD = '/server create';

type Frame = {
  typed: string;
  sent: boolean;
  hover: number;
  picked: number | null;
  deploy: number | null;
  online: boolean;
  cpu: number;
  ram: number;
  up: number;
  hist: number[];
};

const EMPTY: Frame = {
  typed: '',
  sent: false,
  hover: 0,
  picked: null,
  deploy: null,
  online: false,
  cpu: 0,
  ram: 0,
  up: 0,
  hist: []
};

const FINAL: Frame = {
  typed: CMD,
  sent: true,
  hover: 0,
  picked: 0,
  deploy: 100,
  online: true,
  cpu: 14,
  ram: 92,
  up: 6,
  hist: [9, 12, 8, 17, 11, 20, 14, 10, 16, 14]
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function HeroTerminal({ locale }: { locale: Locale }) {
  const t = text[locale];
  const [f, setF] = useState<Frame>(EMPTY);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const element = contentRef.current;
    if (!element) return;

    const updateHeight = () => setContentHeight(element.scrollHeight);
    updateHeight();

    const observer = new ResizeObserver(() => updateHeight());
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    const set = (patch: Partial<Frame>) => setF((prev) => ({ ...prev, ...patch }));

    (async () => {
      if (reduce) {
        await sleep(0);
        if (!cancelled) setF(FINAL);
        return;
      }
      let round = 0;
      while (!cancelled) {
        const pick = PICKS[round++ % PICKS.length];
        setF(EMPTY);
        await sleep(600);
        for (let i = 1; i <= CMD.length; i++) {
          if (cancelled) return;
          set({ typed: CMD.slice(0, i) });
          await sleep(55);
        }
        await sleep(550);
        if (cancelled) return;
        set({ sent: true, hover: 0 });
        await sleep(500);
        const path = pick === 0 ? [2, 1, 0] : Array.from({ length: pick + 1 }, (_, i) => i);
        for (const idx of path) {
          if (cancelled) return;
          set({ hover: idx });
          await sleep(260);
        }
        await sleep(350);
        if (cancelled) return;
        set({ picked: pick });
        await sleep(550);
        for (let p = 0; p <= 100; p += 4) {
          if (cancelled) return;
          set({ deploy: p });
          await sleep(p < 70 ? 50 : 80);
        }
        await sleep(300);
        if (cancelled) return;
        set({ online: true, cpu: 9, ram: 88, up: 0, hist: [9] });
        for (let k = 0; k < 8; k++) {
          await sleep(650);
          if (cancelled) return;
          const cpu = 8 + Math.round(Math.abs(Math.sin(k * 1.7)) * 14);
          const ram = 88 + Math.round(Math.abs(Math.cos(k * 1.3)) * 14);
          setF((prev) => ({ ...prev, cpu, ram, up: prev.up + 1, hist: [...prev.hist, cpu].slice(-14) }));
        }
        await sleep(2400);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [locale]);

  const typing = f.typed.length > 0 && !f.sent;
  const step = f.online ? 3 : f.deploy !== null ? 2 : f.sent ? 1 : 0;
  const env = f.picked !== null ? ENVS[f.picked] : null;
  const logCount = f.deploy === null ? 0 : Math.min(t.logs.length, Math.floor(f.deploy / 25) + 1);
  const spinner = SPINNER[Math.floor((f.deploy ?? 0) / 4) % SPINNER.length];

  return (
    <div
      aria-hidden="true"
      className="min-w-0 animate-rise overflow-hidden rounded-xl border border-[#2b2e35] bg-[#0b0c0f] font-mono text-[.74rem] text-[#c9c7c1] shadow-[8px_8px_0_0_rgba(255,143,46,.18)] [animation-delay:200ms] sm:text-[.8rem]"
    >
      {/* Barre supérieure */}
      <div className="flex items-center gap-1.5 border-b border-[#23262c] px-4 py-2.5 text-[.72rem] text-[#8d8c87]">
        <i className="size-2.5 rounded-full bg-[#3a3d44]" />
        <i className="size-2.5 rounded-full bg-[#3a3d44]" />
        <i className="size-2.5 rounded-full bg-[#3a3d44]" />

        <span className="ml-2 truncate">{t.title}</span>

        <span className="ml-auto rounded border border-[#33363d] px-1.5 py-px text-[.64rem] tracking-[.08em] uppercase">
          {t.demo}
        </span>
      </div>

      {/* Progression globale */}
      <div className="grid grid-cols-4 gap-1.5 px-4 pt-3 sm:px-5">
        {t.steps.map((label, i) => (
          <div key={label} className="min-w-0">
            <div className={`h-0.5 rounded-full transition-colors duration-500 ${i < step ? 'bg-[#46c08a]' : i === step ? 'bg-[#5aa9ff]' : 'bg-[#1d2025]'}`} />

            <div className={`mt-1 truncate text-[.62rem] tracking-[.06em] uppercase transition-colors duration-500 ${i <= step ? 'text-[#c9c7c1]' : 'text-[#5b5d63]'}`}>
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="overflow-hidden [overflow-anchor:none] transition-[height] duration-700 ease-in-out motion-reduce:transition-none max-sm:transition-none" style={{ height: contentHeight !== null ? `${contentHeight}px` : 'auto' }}>
        <div ref={contentRef} className="px-4 pt-3 pb-5 leading-[1.7] sm:px-5">
          <div className="truncate text-[#8d8c87]">
            <span className="text-[#5aa9ff]">› </span>
            /account register{' '}
            <span className="text-[#46c08a]">
              ✓ {t.registered}
            </span>
          </div>

          {/* Saisie de la commande */}
          <div className={`mt-3 flex items-center rounded-md border px-3 py-1.5 transition-colors duration-300 ${f.sent ? 'border-[#23262c] bg-[#0f1115]' : 'border-[#33363d] bg-[#101216]'}`}>
            <span className="text-[#5aa9ff]">› </span>

            <span>{f.typed}</span>

            {!f.sent && (
              <span className="ml-0.5 inline-block h-[1.05em] w-[.55em] animate-blink bg-[#c9c7c1] align-[-.15em]" />
            )}

            {f.sent && (
              <span className="ml-auto text-[#46c08a]">↵</span>
            )}
          </div>

          {typing && (
            <div className="flex animate-fade-in items-center gap-2 rounded-md border border-[#23262c] bg-[#101216] px-3 py-1.5">
              <span className="shrink-0 rounded bg-[#5aa9ff]/15 px-1.5 text-[#5aa9ff]">
                {CMD}
              </span>

              <span className="truncate text-[#8d8c87]">
                {t.slashHint}
              </span>
            </div>
          )}

          <div className="my-5"></div>

          {/* Réponse du bot : choix de l'environnement */}
          {f.sent && f.deploy === null && (
            <div className="flex animate-fade-in gap-2.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#5aa9ff] text-[.7rem] font-bold text-[#06101c]">
                C
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[#c9c7c1]">
                  <b className="font-semibold">consolex1</b>

                  <span className="rounded bg-[#5aa9ff] px-1 text-[.58rem] font-semibold text-[#06101c]">
                    BOT
                  </span>
                </div>

                <div className="truncate text-[#8d8c87]">
                  {t.prompt}
                </div>

                <ul className="m-0 mt-1.5 grid list-none grid-cols-3 gap-1.5 p-0">
                  {ENVS.map((e, i) => {
                    const picked = f.picked === i;
                    const hovered = f.picked === null && f.hover === i;

                    return (
                      <li key={e.name} className={`flex items-center gap-1.5 truncate rounded-md border px-2 py-1 transition-[background-color,border-color,color,opacity] duration-200 ${picked ? 'border-[#46c08a]/50 bg-[#46c08a]/10 text-[#46c08a]' : hovered ? 'border-[#5aa9ff]/50 bg-[#5aa9ff]/10 text-[#c9c7c1]' : `border-[#23262c] text-[#8d8c87] ${f.picked !== null ? 'opacity-40' : ''}`}`}>
                        <i className="size-1.5 shrink-0 rounded-full" style={{ background: e.color }} />

                        <span className="truncate">{e.name}</span>

                        {picked && <span className="ml-auto">✓</span>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}

          {/* Déploiement */}
          {f.deploy !== null && !f.online && (
            <div className="animate-fade-in">
              <div className="flex items-center justify-between gap-3 text-[#8d8c87]">
                <span className="min-w-0 truncate">
                  {f.deploy < 100 ? (
                    <span className="text-[#5aa9ff]">{spinner} </span>
                  ) : (
                    <span className="text-[#46c08a]">✓ </span>
                  )}

                  {t.deploy}
                </span>

                <span className="tabular-nums">{f.deploy}%</span>
              </div>

              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#1d2025]">
                <div className={`h-full rounded-full transition-[width] duration-100 ease-linear ${f.deploy < 100 ? 'bg-[#5aa9ff]' : 'bg-[#46c08a]'}`} style={{ width: `${f.deploy}%` }} />
              </div>

              <ul className="m-0 mt-2 grid list-none gap-0.5 p-0 text-[.92em]">
                {t.logs.slice(0, logCount).map((line, i) => {
                  const done = f.deploy === 100 || i < logCount - 1;

                  return (
                    <li key={line} className="flex animate-fade-in gap-2 text-[#8d8c87]">
                      <span className={done ? 'text-[#46c08a]' : 'text-[#5aa9ff]'}>
                        {done ? '✓' : spinner}
                      </span>

                      <span className="truncate">{line}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Serveur en ligne */}
          {f.online && env && (
            <div className="animate-fade-in rounded-lg border border-[#23262c] bg-[#101216] p-3">
              <div className="flex items-center gap-2 text-[#46c08a]">
                <span className="size-1.5 animate-pulse-dot rounded-full bg-current shadow-[0_0_0_0_currentColor]" />

                <span className="truncate">{t.online}</span>

                <span className="ml-auto flex shrink-0 items-center gap-1.5 text-[#c9c7c1]">
                  <i className="size-1.5 rounded-full" style={{ background: env.color }} />

                  {env.name}
                </span>
              </div>

              <div className="mt-0.5 flex justify-between gap-3 text-[.9em] text-[#5b5d63]">
                <span className="truncate">{t.location}</span>

                <span className="shrink-0 tabular-nums">
                  {t.uptime} {f.up}s
                </span>
              </div>

              <div className="mt-2 grid gap-1.5">
                <div className="grid grid-cols-[2.2rem_1fr_4.6rem] items-center gap-2 text-[#8d8c87]">
                  <span>CPU</span>

                  <span className="h-1 overflow-hidden rounded-full bg-[#1d2025]">
                    <span className="block h-full rounded-full bg-[#ff8f2e] transition-[width] duration-500 ease-out" style={{ width: `${(f.cpu / 40) * 100}%` }} />
                  </span>

                  <span className="text-right tabular-nums">
                    {f.cpu} / 40%
                  </span>
                </div>

                <div className="grid grid-cols-[2.2rem_1fr_4.6rem] items-center gap-2 text-[#8d8c87]">
                  <span>{t.ram}</span>

                  <span className="h-1 overflow-hidden rounded-full bg-[#1d2025]">
                    <span className="block h-full rounded-full bg-[#5aa9ff] transition-[width] duration-500 ease-out" style={{ width: `${(f.ram / 256) * 100}%` }} />
                  </span>

                  <span className="text-right tabular-nums">
                    {f.ram} / 256
                  </span>
                </div>
              </div>

              {/* Activité CPU récente */}
              <div className="mt-2.5 flex h-6 items-end gap-0.5">
                {f.hist.map((v, i) => (
                  <span key={i} className="flex-1 rounded-t-sm bg-[#ff8f2e]/60 transition-[height] duration-500 ease-out" style={{ height: `${Math.max(12, (v / 40) * 100)}%`, }} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}