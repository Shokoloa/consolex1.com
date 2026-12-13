'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/hosting-pages';
import { TEAM, TEAM_PLACEHOLDER, type TeamMember } from '@/lib/team';
import { useStaff } from './staff';

const text = {
    fr: { speciality: 'Spécialité' },
    en: { speciality: 'Speciality' },
};

type Card = { id: string; name: string; url?: string; avatar?: string | null; role: string; speciality: string; bio: string };

const fromProfile = (p: TeamMember, locale: Locale): Card => ({
    id: p.id, name: p.name, url: p.url, avatar: p.avatar,
    role: p.role[locale], speciality: p.speciality[locale], bio: p.bio[locale],
});

// Profil connu (par ID Discord) → ses textes ; sinon → placeholder.
const fromStaff = (m: { id: string; displayName: string; avatar: string | null }, locale: Locale): Card => {
    const profile = TEAM.find((p) => p.discordId === m.id);
    if (profile) return { ...fromProfile(profile, locale), avatar: m.avatar ?? profile.avatar };
    return {
        id: m.id, name: m.displayName, avatar: m.avatar,
        role: TEAM_PLACEHOLDER.role[locale], speciality: TEAM_PLACEHOLDER.speciality[locale], bio: TEAM_PLACEHOLDER.bio[locale],
    };
};

function Avatar({ card }: { card: Card }) {
    const [broken, setBroken] = useState(false);
    const base = 'size-16 shrink-0 rounded-full border border-line-strong';
    if (card.avatar && !broken) {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={card.avatar} alt="" width={64} height={64} loading="lazy" onError={() => setBroken(true)} className={`${base} object-cover`} />;
    }
    return (
        <span aria-hidden="true" className={`${base} grid place-items-center bg-panel-hover font-display text-[1.4rem] font-bold text-ink`}>
            {card.name.charAt(0).toUpperCase()}
        </span>
    );
}

export default function TeamGrid({ locale }: { locale: Locale }) {
    const t = text[locale];
    const staff = useStaff();
    const cards = staff ? staff.map((m) => fromStaff(m, locale)) : TEAM.map((p) => fromProfile(p, locale));

    return (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,19rem),1fr))] gap-3 sm:gap-4">
            {cards.map((member) => (
                <section key={member.id} data-reveal className="flex flex-col rounded-xl border border-line bg-panel p-5 sm:p-6" aria-labelledby={`team-${member.id}`}>
                    <div className="flex items-center gap-4">
                        <Avatar card={member} />
                        <div className="min-w-0">
                            <h2 id={`team-${member.id}`} className="m-0 text-[1.2rem] leading-[1.2] text-ink">
                                {member.url ? (
                                    <a className="text-inherit no-underline hover:underline hover:decoration-accent hover:underline-offset-[3px]" href={member.url} target="_blank" rel="noopener noreferrer">{member.name}</a>
                                ) : (
                                    member.name
                                )}
                            </h2>
                            <p className="m-0 mt-1.5 font-mono text-[.72rem] tracking-[.08em] text-accent uppercase">{member.role}</p>
                        </div>
                    </div>
                    <p className="mt-4 mb-0 text-[.95rem] leading-[1.6] text-mute">{member.bio}</p>
                    <p className="mt-auto mb-0 border-t border-line pt-4 text-[.9rem] leading-normal text-soft">
                        <span className="mb-1 block font-mono text-[.72rem] tracking-[.08em] text-mute uppercase">{t.speciality}</span>
                        {member.speciality}
                    </p>
                </section>
            ))}
        </div>
    );
}