import type { Locale } from '@/lib/hosting-pages';
import FoundersNote from './FoundersNote';
import TeamGrid from './TeamGrid';

const text = {
    fr: { title: 'L’équipe consolex1', kicker: 'Projet indépendant • France', github: 'Le code et les eggs de consolex1 sont publiés sur GitHub.', githubLink: 'github.com/consolex1' },
    en: { title: 'The consolex1 team', kicker: 'Independent project • France', github: 'consolex1 code and eggs are published on GitHub.', githubLink: 'github.com/consolex1' },
};

export default function TeamPage({ locale }: { locale: Locale }) {
    const t = text[locale];

    return (
        <article>
            <section className="my-[clamp(3rem,7vw,5rem)]">
                <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem]" data-reveal="header">
                    <span className="mb-4 inline-flex items-center gap-2 font-mono text-[.72rem] font-medium uppercase tracking-[.08em] text-mute before:size-[.4rem] before:bg-accent">{t.kicker}</span>
                    <h1>{t.title}</h1>
                    <FoundersNote locale={locale} />
                </div>

                <TeamGrid locale={locale} />

                <p className="mt-8 mb-0 max-w-160 text-[.95rem] leading-[1.6] text-mute">
                    {t.github}{' '}
                    <a className="text-ink underline decoration-line-strong underline-offset-[3px] transition-colors hover:decoration-accent" href="https://github.com/consolex1" target="_blank" rel="noopener noreferrer">{t.githubLink}</a>
                </p>
            </section>
        </article>
    );
}