import type { Comparison } from '@/lib/comparison-schema';

type HostingComparatorProps = {
  locale?: 'fr' | 'en';
  reviews?: Comparison[];
};

const dateOptions: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
};

export default function HostingComparator({ locale = 'fr', reviews = [] }: HostingComparatorProps) {
  const en = locale === 'en';
  const panel = 'rounded-2xl border border-line bg-panel p-5 sm:p-7';
  const muted = 'text-sm leading-relaxed text-mute';

  return (
    <div className="my-10 space-y-12">
      <section className="max-w-3xl">
        <div className="mb-5 flex flex-wrap gap-2">
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[.68rem] uppercase tracking-wider text-mute">
            {en ? 'Real customer stories' : 'Retours d’expérience réels'}
          </span>
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[.68rem] uppercase tracking-wider text-mute">
            {en ? 'Manually reviewed' : 'Avis vérifiés manuellement'}
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl">
          {en ? 'Experiences, without the marketing talk.' : 'Des expériences vécues, sans langue de bois.'}
        </h2>
        <p className={`${muted} mt-3 max-w-2xl`}>
          {en ? 'Read detailed stories from people who have used consolex1 alongside other hosting providers. They share what worked, what did not, and why they made the switch.' : 'Découvrez les témoignages de personnes qui ont utilisé consolex1 et d’autres hébergeurs. Elles racontent ce qui a fonctionné, ce qui a moins bien fonctionné et pourquoi elles ont fait leur choix.'}
        </p>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl">{en ? 'Community experiences' : 'Les expériences de la communauté'}</h2>
            <p className={`${muted} mt-1`}>
              {en ? 'Every story is reviewed by the consolex1 team before publication.' : 'Chaque témoignage est relu par l’équipe consolex1 avant sa publication.'}
            </p>
          </div>
          <span className="font-mono text-xs text-mute">
            {reviews.length} {en ? (reviews.length === 1 ? 'story' : 'stories') : (reviews.length === 1 ? 'témoignage' : 'témoignages')}
          </span>
        </div>

        {reviews.length === 0 ? (
          <div className={`${panel} ${muted}`}>
            {en ? 'No customer story has been published yet. Be the first to share your experience through our Discord support.' : 'Aucun témoignage n’a encore été publié. Soyez parmi les premiers à partager votre expérience via le support Discord.'}
          </div>
        ) : (
          <div className="space-y-5">
            {reviews.map((review) => (
              <article key={review.id} className={panel}>
                <header className="mb-5 border-b border-line pb-5">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    {review.verified && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
                        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none">
                          <path d="m3 8 3.1 3.1L13 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {en ? 'Verified customer' : 'Client vérifié'}
                      </span>
                    )}
                    <span className="font-mono text-xs text-mute">
                      {new Intl.DateTimeFormat(en ? 'en-GB' : 'fr-FR', dateOptions).format(new Date(`${review.date}T12:00:00`))}
                    </span>
                  </div>
                  <h3 className="text-xl leading-snug sm:text-2xl">{review.title}</h3>
                  <p className="mt-2 text-sm text-mute">
                    {en ? 'Written by' : 'Par'} <span className="font-semibold text-ink">{review.author}</span>
                    <span aria-hidden="true"> · </span>
                    {en ? 'Previous provider:' : 'Ancien hébergeur :'} <span className="font-semibold text-ink">{review.provider}</span>
                  </p>
                </header>

                <div className="whitespace-pre-line wrap-break-word text-[.95rem] leading-[1.85] text-soft">
                  {review.content}
                </div>

                <footer className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-mute">
                  {en ? `Story written by ${review.author}, a ${review.verified ? 'verified' : 'unverified'} customer of consolex1.com. The content reflects the author's personal experience.` : `Avis écrit par ${review.author}, client ${review.verified ? 'vérifié' : 'non vérifié'} de consolex1.com. Ce témoignage reflète l’expérience personnelle de son auteur.`}
                </footer>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className={`${panel} relative overflow-hidden`}>
        <div className="relative max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-wider text-accent">
            {en ? 'Your turn' : 'À votre tour'}
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl">
            {en ? 'Share your own experience.' : 'Vous aussi, partagez votre expérience.'}
          </h2>
          <p className={`${muted} mt-3`}>
            {en ? 'Have you used several hosting providers? Tell us what you liked, what disappointed you, and why you chose consolex1. Long, honest and balanced stories are welcome.' : 'Vous avez utilisé plusieurs hébergeurs ? Racontez-nous ce que vous avez apprécié, ce qui vous a déçu et pourquoi vous avez choisi consolex1. Les témoignages longs, honnêtes et nuancés sont les bienvenus.'}
          </p>
          <div className="mt-5 rounded-xl border border-line bg-page p-4 sm:p-5">
            <p className="font-semibold text-ink">
              {en ? 'How to submit your story' : 'Comment proposer votre témoignage'}
            </p>
            <p className={`${muted} mt-2`}>
              {en ? 'Open a ticket on the consolex1 Discord support server and send us your text. Our team will review it and, after checking your customer status, may publish it here.' : 'Ouvrez un ticket sur le serveur Discord support de consolex1 et envoyez-nous votre texte. Notre équipe le relira et, après vérification de votre statut de client, pourra le publier ici.'}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-mute">
              {en ? 'No form, rating scale or public submission is required. Your story is added manually by our team.' : 'Aucun formulaire, aucune note et aucune publication publique : votre témoignage est ajouté manuellement par notre équipe.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}