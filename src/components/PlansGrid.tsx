'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PLANS, formatPrice, periodNote, priceFor, type Period } from '@/lib/plans';
import BillingToggle from './BillingToggle';
import PlanCard, { type PlanCardProps } from './PlanCard';

type PlansGridProps = {
    plans: Omit<PlanCardProps, 'price' | 'note' | 'locale'>[];
    locale: 'fr' | 'en';
};

export default function PlansGrid({ plans, locale }: PlansGridProps) {
    const [period, setPeriod] = useState<Period>('month');
    const fr = locale === 'fr';

    return (
        <>
            <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <BillingToggle value={period} onChange={setPeriod} locale={locale} />
                <Link
                    href={fr ? '/comparatif' : '/en/compare'}
                    className="text-[.92rem] font-medium text-soft underline decoration-line-strong underline-offset-[3px] transition-colors hover:text-ink hover:decoration-accent"
                >
                    {fr ? 'Comparer les offres en détail →' : 'Compare plans in detail →'}
                </Link>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-3 sm:gap-4">
                {plans.map((plan) => {
                    const info = PLANS.find((p) => p.accent === plan.accent)!;
                    const { perMonth } = priceFor(info.cents, period);
                    return (
                        <PlanCard
                            key={plan.title}
                            {...plan}
                            locale={locale}
                            price={`${formatPrice(perMonth, locale)} €/${fr ? 'mois' : 'month'}`}
                            showOriginalPrice={period === 'year'}
                            originalPrice={`${formatPrice(info.cents, locale)} €`}
                            note={periodNote(info.cents, period, locale)}
                        />
                    );
                })}
            </div>
        </>
    );
}