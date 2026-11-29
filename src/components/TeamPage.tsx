import type { Locale } from '@/lib/hosting-pages';
import { TEAM, type TeamMember } from '@/lib/team';
import FoundersNote from './FoundersNote';

const text = {
    fr: { title: 'L’équipe consolex1', kicker: 'Projet indépendant • France', speciality: 'Spécialité', github: 'Le code et les eggs de consolex1 sont publiés sur GitHub.', githubLink: 'github.com/consolex1' },
    en: { title: 'The consolex1 team', kicker: 'Independent project • France', speciality: 'Speciality', github: 'consolex1 code and eggs are published on GitHub.', githubLink: 'github.com/consolex1' },
};

function Avatar({ member }: { member: TeamMember }) {
    const base = 'size-16 shrink-0 rounded-full border border-line-strong';
    if (member.avatar) {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={member.avatar} alt="" width={64} height={64} loading="lazy" className={`${base} object-cover`} />;
    }
    return (
        <span aria-hidden="true" className={`${base} grid place-items-center bg-panel-hover font-display text-[1.4rem] font-bold text-ink`}>
            {member.name.charAt(0).toUpperCase()}
        </span>
    );
}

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

                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,19rem),1fr))] gap-3 sm:gap-4">
                    {TEAM.map((member) => (
                        <section key={member.id} data-reveal className="flex flex-col rounded-xl border border-line bg-panel p-5 sm:p-6" aria-labelledby={`team-${member.id}`}>
                            <div className="flex items-center gap-4">
                                <Avatar member={member} />
                                <div className="min-w-0">
                                    <h2 id={`team-${member.id}`} className="m-0 text-[1.2rem] leading-[1.2] text-ink">
                                        <a className="text-inherit no-underline hover:underline hover:decoration-accent hover:underline-offset-[3px]" href={member.url} target="_blank" rel="noopener noreferrer">{member.name}</a>
                                    </h2>
                                    <p className="m-0 mt-1.5 font-mono text-[.72rem] tracking-[.08em] text-accent uppercase">{member.role[locale]}</p>
                                </div>
                            </div>
                            <p className="mt-4 mb-0 text-[.95rem] leading-[1.6] text-mute">{member.bio[locale]}</p>
                            <p className="mt-auto mb-0 border-t border-line pt-4 text-[.9rem] leading-normal text-soft">
                                <span className="mb-1 block font-mono text-[.72rem] tracking-[.08em] text-mute uppercase">{t.speciality}</span>
                                {member.speciality[locale]}
                            </p>
                        </section>
                    ))}
                </div>

                <p className="mt-8 mb-0 max-w-160 text-[.95rem] leading-[1.6] text-mute">
                    {t.github}{' '}
                    <a className="text-ink underline decoration-line-strong underline-offset-[3px] transition-colors hover:decoration-accent" href="https://github.com/consolex1" target="_blank" rel="noopener noreferrer">{t.githubLink}</a>
                </p>
            </section>
        </article>
    );
}