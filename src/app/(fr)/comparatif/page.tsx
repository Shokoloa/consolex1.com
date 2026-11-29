import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import PlanAdvisor from '@/components/PlanAdvisor';
import PlanComparison from '@/components/PlanComparison';

export const metadata: Metadata = withSocial('/comparatif', {
    alternates: {
        canonical: 'https://consolex1.com/comparatif',
        languages: {
            fr: 'https://consolex1.com/comparatif',
            en: 'https://consolex1.com/en/compare',
        },
    },
    title: 'Comparatif des offres',
    description: 'Comparez côte à côte les offres Free, Basic, Pro et Premium de consolex1 : ressources, prix et engagement 6 ou 12 mois.',
} as Metadata);

export default function ComparatifPage() {
    return (
        <>
            <section id="comparatif" className="my-[clamp(3rem,7vw,5rem)]">
                <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem]" data-reveal="header">
                    <h1>Comparatif des offres</h1>
                    <p>Toutes les offres côte à côte. Engagez-vous 6 mois pour économiser 5 %, ou 12 mois pour économiser 12 %.</p>
                </div>
                <PlanComparison locale="fr" />
            </section>

            <PlanAdvisor locale="fr" />
        </>
    );
}