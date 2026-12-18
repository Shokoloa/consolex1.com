import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import HostingComparator from '@/components/HostingComparator';
import { loadComparisons } from '@/lib/comparisons';

export const metadata: Metadata = withSocial('/en/hosting-comparison', {
  title: 'Customer Hosting Reviews and Comparisons | consolex1',
  description: 'Read customer stories about switching to consolex1 and comparing their previous hosting providers.',
  alternates: { canonical: 'https://consolex1.com/en/hosting-comparison', languages: { fr: 'https://consolex1.com/comparateur-hebergeurs', en: 'https://consolex1.com/en/hosting-comparison' } },
});

export default function HostingComparisonPage() {
  return (
    <section className="my-[clamp(3rem,7vw,5rem)]">
      <div className="mb-8 max-w-3xl" data-reveal="header">
        <span className="mb-4 inline-flex items-center gap-2 font-mono text-[.72rem] uppercase tracking-[.08em] text-mute before:size-[.4rem] before:bg-accent">
          Customer stories
        </span>
        <h1 className="text-[clamp(1.9rem,5.2vw,3.1rem)]">They compared. Here’s what they learned.</h1>
        <p className="mt-4 max-w-2xl text-base leading-[1.7] text-soft sm:text-[1.05rem]">
          Detailed experiences from customers who have used different hosting providers. Honest, balanced personal stories to help you make up your own mind.
        </p>
      </div>
      <HostingComparator locale="en" reviews={loadComparisons()} />
    </section>
  );
}