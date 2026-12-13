import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import PlanAdvisor from '@/components/PlanAdvisor';
import PlanComparison from '@/components/PlanComparison';

export const metadata: Metadata = withSocial('/en/compare', {
    alternates: {
        canonical: 'https://consolex1.com/en/compare',
        languages: {
            fr: 'https://consolex1.com/comparatif',
            en: 'https://consolex1.com/en/compare',
        },
    },
    title: 'Plan comparison',
    description: 'Compare consolex1 Free, Basic, Pro and Premium plans side by side: resources, price and 6 or 12-month commitment.',
} as Metadata);

export default function EnComparePage() {
    return (
        <>
            <section id="compare" className="my-[clamp(3rem,7vw,5rem)]">
                <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem]" data-reveal="header">
                    <h1>Plan comparison</h1>
                    <p>All plans side by side. Commit for 6 months and save 5%, or for 12 months and save 12%.</p>
                </div>
                <PlanComparison locale="en" />
            </section>

            <PlanAdvisor locale="en" />
        </>
    );
}