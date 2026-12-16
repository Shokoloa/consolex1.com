'use client';

import { useEffect, useRef, useState } from 'react';
import { PLANS, formatPrice, formatSize, periodNote, priceFor, type PlanInfo, type Period } from '@/lib/plans';
import BillingToggle from './BillingToggle';
import { PlanIcon, accents } from './PlanCard';

const text = {
    fr: {
        feature: 'Caractéristique',
        price: 'Prix',
        per: 'mois',
        order: 'Commander',
        available: 'Disponible',
        soon: 'Bientôt',
        unavailable: 'Indisponible',
        note: 'L’engagement s’appliquera aux offres payantes dès leur ouverture. L’offre Free reste gratuite et sans engagement.',
        rows: { cpu: 'CPU', ram: 'RAM', swap: 'Swap', storage: 'Stockage', db: 'Bases de données', io: 'Poids d’E/S disque' },
    },
    en: {
        feature: 'Feature',
        price: 'Price',
        per: 'month',
        order: 'Order',
        available: 'Available',
        soon: 'Soon',
        unavailable: 'Unavailable',
        note: 'The commitment discount will apply to paid plans once they open. The Free plan stays free with no commitment.',
        rows: { cpu: 'CPU', ram: 'RAM', swap: 'Swap', storage: 'Storage', db: 'Databases', io: 'Block IO weight' },
    },
};

const ICONS = {
    cpu: <><rect x="5" y="5" width="14" height="14" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /></>,
    ram: <><rect x="2" y="7" width="20" height="10" rx="2" /><path d="M6 17v2M10 17v2M14 17v2M18 17v2M6 11v2M10 11v2M14 11v2M18 11v2" /></>,
    swap: <path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7" />,
    storage: <><path d="M22 12H2M5.5 5h13l3.5 7v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z" /><path d="M6 16h.01M10 16h.01" /></>,
    db: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
    io: <path d="M4 18a9 9 0 1 1 16 0M12 18l4-6" />,
};

type RowKey = keyof typeof ICONS;

const value = (key: RowKey, p: PlanInfo, locale: 'fr' | 'en') => {
    switch (key) {
        case 'cpu': return `${p.cpu} %`;
        case 'ram': return formatSize(p.ramMb, locale);
        case 'swap': return formatSize(p.swapMb, locale);
        case 'storage': return formatSize(p.storageMb, locale);
        case 'db': return String(p.databases);
        case 'io': return String(p.io);
    }
};

const labelCell = 'sticky left-0 z-1 bg-panel p-4 text-left align-middle font-normal';
const monoLabel = 'font-mono text-[.72rem] tracking-[.08em] text-mute uppercase';

export default function PlanComparison({ locale }: { locale: 'fr' | 'en' }) {
    const t = text[locale];
    const [period, setPeriod] = useState<Period>('month');
    // la hauteur du tableau est animée quand elle change (ex. la ligne de prix barré apparaît/disparaît)
    const inner = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState<number>();
    useEffect(() => {
        const el = inner.current;
        if (!el) return;
        const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
        ro.observe(el);
        setHeight(el.offsetHeight);
        return () => ro.disconnect();
    }, []);
    // la colonne de l'offre disponible est teintée, comme la colonne mise en avant d'un tableau de prix
    const cell = (p: PlanInfo) => `p-4 align-middle text-soft tabular-nums ${accents[p.accent]} ${p.available ? 'bg-[color-mix(in_srgb,var(--plan)_8%,transparent)]' : ''}`;

    return (
        <>
            <div className="mb-5 flex flex-col gap-3">
                <BillingToggle value={period} onChange={setPeriod} locale={locale} />
                <p className="m-0 max-w-160 text-[.88rem] leading-[1.55] text-mute">{t.note}</p>
            </div>

            <div data-reveal style={{ height }} className="box-content overflow-hidden rounded-xl border border-line bg-panel transition-[height] duration-300 ease-soft motion-reduce:transition-none">
                <div ref={inner} className="overflow-x-auto">
                    <table className="w-full min-w-176 border-collapse text-left text-[.95rem]">
                        <thead>
                            <tr>
                                <th scope="col" className={`${labelCell} ${monoLabel} align-bottom`}>{t.feature}</th>
                                {PLANS.map((p) => (
                                    <th
                                        key={p.key}
                                        scope="col"
                                        className={`relative p-4 text-left align-bottom ${accents[p.accent]} ${p.available ? 'bg-[color-mix(in_srgb,var(--plan)_8%,transparent)]' : ''} before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-(--plan)`}
                                    >
                                        <span className="flex items-center gap-2 font-display text-[1.05rem] font-semibold text-ink">
                                            <span className="text-(--plan)"><PlanIcon accent={p.accent} /></span>
                                            {p.name}
                                        </span>
                                        <span className={`mt-2 inline-block rounded px-2 py-0.5 text-[.7rem] font-semibold ${p.available ? 'bg-brand text-on-brand' : 'border border-line font-medium text-mute'}`}>
                                            {p.available ? t.available : t.soon}
                                        </span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-line">
                                <th scope="row" className={`${labelCell} ${monoLabel}`}>{t.price}</th>
                                {PLANS.map((p) => (
                                    <td key={p.key} className={cell(p)}>
                                        <div className="flex flex-wrap items-baseline">
                                            <span key={period} className="animate-fade-in font-display text-[1.3rem] font-bold text-ink">
                                                {formatPrice(priceFor(p.cents, period).perMonth, locale)} €
                                            </span>

                                            <span
                                                aria-hidden={!(period !== 'month' && p.cents > 0)}
                                                className={`overflow-hidden text-[.9rem] whitespace-nowrap text-mute line-through transition-[max-width,opacity,margin] duration-300 ease-soft motion-reduce:transition-none ${period !== 'month' && p.cents > 0 ? 'ml-2 max-w-24 opacity-100' : 'ml-0 max-w-0 opacity-0'}`}
                                            >
                                                {formatPrice(p.cents / 100, locale)} €
                                            </span>
                                        </div>
                                        <span className="ml-1.5 font-mono text-[.75rem] text-mute">/{t.per}</span>
                                        <span key={period} className="mt-1 block min-h-5 animate-fade-in text-[.8rem] text-mute">{periodNote(p.cents, period, locale)}</span>
                                    </td>
                                ))}
                            </tr>
                            {(Object.keys(ICONS) as RowKey[]).map((key) => (
                                <tr key={key} className="border-t border-line">
                                    <th scope="row" className={`${labelCell} text-soft`}>
                                        <span className="flex items-center gap-2.5">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-accent">
                                                {ICONS[key]}
                                            </svg>
                                            {t.rows[key]}
                                        </span>
                                    </th>
                                    {PLANS.map((p) => (
                                        <td key={p.key} className={cell(p)}>{value(key, p, locale)}</td>
                                    ))}
                                </tr>
                            ))}
                            <tr className="border-t border-line">
                                <th scope="row" className={`${labelCell} ${monoLabel}`}>{t.order}</th>
                                {PLANS.map((p) => (
                                    <td key={p.key} className={cell(p)}>
                                        {p.available ? (
                                            <a
                                                href="https://discord.consolex1.com"
                                                className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-transparent bg-brand px-3 py-2.5 text-[.9rem] font-semibold text-on-brand no-underline transition-[translate,box-shadow] duration-200 ease-soft hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_0_var(--c-accent)] active:translate-x-0 active:translate-y-0 active:shadow-none"
                                            >
                                                Discord
                                            </a>
                                        ) : (
                                            <span className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-dashed border-line-strong px-3 py-2.5 text-[.88rem] font-semibold text-mute">
                                                {t.unavailable}
                                            </span>
                                        )}
                                    </td>
                                ))}
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}