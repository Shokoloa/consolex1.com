'use client';

import { PERIODS, type Period } from '@/lib/plans';

const labels = {
    fr: { aria: 'Durée d’engagement', month: 'Mensuel', six: '6 mois', year: '12 mois' },
    en: { aria: 'Commitment length', month: 'Monthly', six: '6 months', year: '12 months' },
};

type BillingToggleProps = {
    value: Period;
    onChange: (period: Period) => void;
    locale: 'fr' | 'en';
};

export default function BillingToggle({ value, onChange, locale }: BillingToggleProps) {
    const t = labels[locale];
    return (
        <div role="radiogroup" aria-label={t.aria} className="inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-line bg-panel p-1">
            {(Object.keys(PERIODS) as Period[]).map((p) => {
                const active = p === value;
                const { discount } = PERIODS[p];
                return (
                    <button
                        key={p}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => onChange(p)}
                        className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border-0 px-3.5 text-[.9rem] font-semibold transition-colors duration-200 ${active ? 'bg-brand text-on-brand' : 'bg-transparent text-soft hover:bg-panel-hover hover:text-ink'}`}
                    >
                        {t[p]}
                        {discount > 0 && (
                            <span className={`rounded px-1.5 py-0.5 font-mono text-[.7rem] ${active ? 'bg-on-brand/15' : 'bg-line text-brand'}`}>
                                −{discount}{locale === 'fr' ? ' %' : '%'}
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}