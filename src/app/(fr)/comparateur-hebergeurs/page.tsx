import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import HostingComparator from '@/components/HostingComparator';
import { loadComparisons } from '@/lib/comparisons';

export const metadata: Metadata = withSocial('/comparateur-hebergeurs', {
  title: 'Avis et comparatifs d’hébergeurs par les clients | consolex1',
  description: 'Découvrez les retours d’expérience de clients qui racontent leur passage chez consolex1 et comparent leurs anciens hébergeurs.',
  alternates: { canonical: 'https://consolex1.com/comparateur-hebergeurs', languages: { fr: 'https://consolex1.com/comparateur-hebergeurs', en: 'https://consolex1.com/en/hosting-comparison' } },
});

export default function HostingComparisonPage() {
  return (
    <section className="my-[clamp(3rem,7vw,5rem)]">
      <div className="mb-8 max-w-3xl" data-reveal="header">
        <span className="mb-4 inline-flex items-center gap-2 font-mono text-[.72rem] uppercase tracking-[.08em] text-mute before:size-[.4rem] before:bg-accent">
          Témoignages clients
        </span>
        <h1 className="text-[clamp(1.9rem,5.2vw,3.1rem)]">Ils ont comparé. Ils racontent.</h1>
        <p className="mt-4 max-w-2xl text-base leading-[1.7] text-soft sm:text-[1.05rem]">
          Des retours d’expérience détaillés de clients qui ont utilisé différents hébergeurs. Des avis personnels, honnêtes et nuancés pour vous aider à vous faire votre propre idée.
        </p>
      </div>
      <HostingComparator locale="fr" reviews={loadComparisons()} />
    </section>
  );
}