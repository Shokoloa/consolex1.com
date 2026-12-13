import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import HostingComparator from '@/components/HostingComparator';
import { loadComparisons } from '@/lib/comparisons';

export const metadata: Metadata = withSocial('/en/hosting-comparison', {
  title: 'Hosting Provider Comparison | consolex1',
  description: 'Compare your experience with consolex1 and other hosting providers across performance, uptime, support and features.',
  alternates: { canonical: 'https://consolex1.com/en/hosting-comparison', languages: { fr: 'https://consolex1.com/comparateur-hebergeurs', en: 'https://consolex1.com/en/hosting-comparison' } },
});

export default function HostingComparisonPage() {
  return <section className="my-[clamp(3rem,7vw,5rem)]">
    <div className="mb-8 max-w-176" data-reveal="header">
      <span className="mb-4 inline-flex items-center gap-2 font-mono text-[.72rem] uppercase tracking-[.08em] text-mute before:size-[.4rem] before:bg-accent">Comparison tool</span>
      <h1 className="text-[clamp(1.9rem,5.2vw,3.1rem)]">Compare hosting providers</h1>
      <p className="mt-4 max-w-160 text-base leading-[1.7] text-soft sm:text-[1.05rem]">Rate a hosting provider you have used and compare it with your experience of consolex1 across several criteria.</p>
    </div>
    <HostingComparator locale="en" reviews={loadComparisons()} />
  </section>;
}
