import Link from 'next/link';
import type { Locale } from '@/lib/hosting-pages';

const linkClass = 'text-ink underline decoration-line-strong underline-offset-[3px] transition-colors hover:decoration-accent';

export default function FoundersNote({ locale, showTeamLink = false }: { locale: Locale; showTeamLink?: boolean }) {
    const fr = locale === 'fr';
    const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

    return (
        <p>
            {fr ? 'consolex1 a été fondé et est financé par ' : 'consolex1 was founded and is funded by '}
            <a className={linkClass} href="https://me.consolex1.com">console-x1</a>
            {fr ? '. L’hébergeur est co-dirigé et co-développé avec ' : '. The hosting provider is co-led and co-developed with '}
            <a className={linkClass} href="https://projet-devogelaere.com/" {...external}>Aubin</a>
            {fr ? ' et ' : ' and '}
            <a className={linkClass} href="https://sakuraishi.xyz/" {...external}>Sakuraishi</a>
            .
            {showTeamLink && (
                <>
                    {' '}
                    <Link className={linkClass} href={fr ? '/equipe' : '/en/team'}>
                        {fr ? 'Découvrir l’équipe →' : 'Meet the team →'}
                    </Link>
                </>
            )}
        </p>
    );
}