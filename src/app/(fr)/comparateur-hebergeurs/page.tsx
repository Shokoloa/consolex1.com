import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import HostingComparator from '@/components/HostingComparator';
import { loadComparisons } from '@/lib/comparisons';

export const metadata: Metadata = withSocial('/comparateur-hebergeurs', {
  title: 'Comparateur d’hébergeurs | consolex1',
  description: 'Comparez votre expérience chez consolex1 et d’autres hébergeurs selon les performances, la stabilité, le support et les fonctionnalités.',
  alternates: { canonical: 'https://consolex1.com/comparateur-hebergeurs', languages: { fr: 'https://consolex1.com/comparateur-hebergeurs', en: 'https://consolex1.com/en/hosting-comparison' } },
});

export default function HostingComparisonPage() {
  return <section className="my-[clamp(3rem,7vw,5rem)]">
    <div className="mb-8 max-w-176" data-reveal="header">
      <span className="mb-4 inline-flex items-center gap-2 font-mono text-[.72rem] uppercase tracking-[.08em] text-mute before:size-[.4rem] before:bg-accent">Comparateur</span>
      <h1 className="text-[clamp(1.9rem,5.2vw,3.1rem)]">Comparez les hébergeurs</h1>
      <p className="mt-4 max-w-160 text-base leading-[1.7] text-soft sm:text-[1.05rem]">Évaluez un hébergeur que vous avez utilisé et comparez-le à votre expérience de consolex1 sur plusieurs critères.</p>
    </div>
    <HostingComparator locale="fr" reviews={loadComparisons()} />
  </section>;
}
