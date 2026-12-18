'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Comparison } from '@/lib/comparison-schema';

type HostingComparatorProps = {
  locale?: 'fr' | 'en';
  reviews?: Comparison[];
};

const REPO = 'consolex1/consolex1.com';
const BRANCH = 'main';
const DIR = 'content/comparisons';
const MIN_LENGTH = 300; // taille minimale d'un témoignage
const CLAMP_AT = 650; // au-delà, l'avis est replié avec « Lire la suite »
const MAX_URL_VALUE = 6000; // au-delà, le texte est copié au lieu d'être passé dans l'URL GitHub

const text = {
  fr: {
    stats: { stories: ['témoignage', 'témoignages'], providers: ['hébergeur comparé', 'hébergeurs comparés'] },
    how: {
      title: 'Comment ça marche',
      subtitle: 'Les avis sont publiés via GitHub : tout est public et transparent, rien n’est modifié en coulisses.',
      steps: [
        ['Rédigez', 'Remplissez le formulaire ci-dessous : le fichier du témoignage est généré pour vous.'],
        ['Envoyez sur GitHub', 'Un clic ouvre GitHub avec le fichier prérempli. Il reste à valider « Propose changes » puis « Create pull request » (compte GitHub gratuit).'],
        ['Relecture', 'L’équipe relit votre texte et vérifie votre statut de client avant de décider.'],
        ['Publication', 'Si tout est bon, la demande est acceptée et l’avis apparaît ici. Sinon, la raison est indiquée dans la discussion GitHub.'],
      ],
    },
    list: {
      title: 'Les expériences de la communauté',
      search: 'Rechercher dans les avis',
      all: 'Tous',
      sort: 'Trier',
      recent: 'Plus récents',
      oldest: 'Plus anciens',
      empty: 'Aucun témoignage n’a encore été publié. Soyez le premier à partager votre expérience grâce au formulaire ci-dessous.',
      noResult: 'Aucun avis ne correspond à votre recherche.',
      reset: 'Réinitialiser les filtres',
      readMore: 'Lire la suite',
      readLess: 'Réduire',
      copyLink: 'Copier le lien',
      copied: 'Lien copié',
      verified: 'Client vérifié',
      unverified: 'Non vérifié',
      by: 'Par',
      previous: 'Ancien hébergeur',
      minutes: 'min de lecture',
      disclaimer: 'Ce témoignage reflète l’expérience personnelle de son auteur.',
      locale: 'fr-FR',
    },
    form: {
      title: 'Partagez votre expérience',
      intro: 'Vous avez utilisé d’autres hébergeurs ? Racontez ce que vous avez apprécié, ce qui vous a déçu et pourquoi vous avez choisi consolex1. Les avis honnêtes et nuancés sont les bienvenus.',
      fTitle: 'Titre',
      fTitleHint: 'Ex. : Mon passage de OVH à consolex1',
      fAuthor: 'Pseudo affiché',
      fAuthorHint: 'Ce pseudo sera public',
      fProvider: 'Ancien hébergeur',
      fProviderHint: 'Ex. : OVH, Hostinger, Oracle…',
      fContent: 'Votre témoignage',
      fContentHint: 'Performances, disponibilité, support, prix, facilité d’utilisation, migration… Parlez de ce qui compte pour votre usage.',
      chars: 'caractères',
      missing: 'Encore {n} caractères pour atteindre le minimum.',
      ready: 'Votre témoignage est prêt à être envoyé.',
      github: 'Proposer sur GitHub',
      copy: 'Copier le fichier',
      copiedFile: 'Fichier copié',
      copiedNote: 'Le texte était trop long pour être prérempli : il a été copié. Collez-le dans l’éditeur GitHub qui vient de s’ouvrir.',
      preview: 'Voir le fichier généré',
      note: 'Votre avis est marqué « non vérifié » par défaut : l’équipe le passera en « vérifié » après contrôle de votre statut de client. Seuls le pseudo et le texte saisis ici sont publiés.',
    },
  },
  en: {
    stats: { stories: ['story', 'stories'], providers: ['provider compared', 'providers compared'] },
    how: {
      title: 'How it works',
      subtitle: 'Stories are published through GitHub: everything is public and transparent, nothing is edited behind the scenes.',
      steps: [
        ['Write', 'Fill in the form below: the story file is generated for you.'],
        ['Send on GitHub', 'One click opens GitHub with the file pre-filled. Just confirm “Propose changes” then “Create pull request” (a free GitHub account is enough).'],
        ['Review', 'The team reads your text and checks your customer status before deciding.'],
        ['Publication', 'If everything is fine, the request is accepted and the story appears here. Otherwise the reason is given in the GitHub discussion.'],
      ],
    },
    list: {
      title: 'Community experiences',
      search: 'Search stories',
      all: 'All',
      sort: 'Sort',
      recent: 'Newest first',
      oldest: 'Oldest first',
      empty: 'No customer story has been published yet. Be the first to share your experience with the form below.',
      noResult: 'No story matches your search.',
      reset: 'Reset filters',
      readMore: 'Read more',
      readLess: 'Show less',
      copyLink: 'Copy link',
      copied: 'Link copied',
      verified: 'Verified customer',
      unverified: 'Unverified',
      by: 'By',
      previous: 'Previous provider',
      minutes: 'min read',
      disclaimer: 'This story reflects the personal experience of its author.',
      locale: 'en-GB',
    },
    form: {
      title: 'Share your experience',
      intro: 'Have you used other hosting providers? Tell us what you liked, what disappointed you and why you chose consolex1. Honest, balanced stories are welcome.',
      fTitle: 'Title',
      fTitleHint: 'e.g. Moving from OVH to consolex1',
      fAuthor: 'Display name',
      fAuthorHint: 'This name will be public',
      fProvider: 'Previous provider',
      fProviderHint: 'e.g. OVH, Hostinger, Oracle…',
      fContent: 'Your story',
      fContentHint: 'Performance, uptime, support, price, ease of use, migration… Cover what matters for your use case.',
      chars: 'characters',
      missing: '{n} more characters to reach the minimum.',
      ready: 'Your story is ready to be sent.',
      github: 'Submit on GitHub',
      copy: 'Copy the file',
      copiedFile: 'File copied',
      copiedNote: 'The text was too long to be pre-filled: it has been copied. Paste it into the GitHub editor that just opened.',
      preview: 'Show the generated file',
      note: 'Your story is marked “unverified” by default: the team will switch it to “verified” after checking your customer status. Only the display name and the text entered here are published.',
    },
  },
} as const;

const slugify = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);

const oneLine = (value: string) => value.replace(/\s+/g, ' ').trim();
const readingMinutes = (value: string) => Math.max(1, Math.round(value.trim().split(/\s+/).length / 200));

const inputClass = 'w-full rounded-lg border border-line-strong bg-page px-3 py-2.5 text-[.95rem] text-ink outline-none transition-colors placeholder:text-mute/70 focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/30';
const buttonClass = 'inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 text-[.88rem] font-semibold transition-[background-color,border-color,color,opacity] duration-200 disabled:cursor-not-allowed disabled:opacity-45';

export default function HostingComparator({ locale = 'fr', reviews = [] }: HostingComparatorProps) {
  const t = text[locale];
  const panel = 'rounded-2xl border border-line bg-panel p-5 sm:p-7';
  const muted = 'text-sm leading-relaxed text-mute';

  const [query, setQuery] = useState('');
  const [provider, setProvider] = useState('all');
  const [sort, setSort] = useState<'recent' | 'oldest'>('recent');
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [linkCopied, setLinkCopied] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [prov, setProv] = useState('');
  const [content, setContent] = useState('');
  const [today, setToday] = useState('');
  const [formNote, setFormNote] = useState<'copied' | 'long' | null>(null);

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    // ouvre et fait défiler jusqu'à l'avis ciblé par un lien #t-<id>
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (hash.startsWith('t-')) {
      setOpen((prev) => new Set(prev).add(hash.slice(2)));
      window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ block: 'start' }), 150);
    }
  }, []);

  // hébergeurs distincts, triés par nombre d'avis
  const providers = useMemo(() => {
    const map = new Map<string, { label: string; count: number }>();
    for (const r of reviews) {
      const key = r.provider.trim().toLowerCase();
      const entry = map.get(key);
      if (entry) entry.count += 1;
      else map.set(key, { label: r.provider.trim(), count: 1 });
    }
    return [...map.entries()].map(([key, v]) => ({ key, ...v })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  }, [reviews]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = reviews.filter((r) => {
      if (provider !== 'all' && r.provider.trim().toLowerCase() !== provider) return false;
      if (!q) return true;
      return `${r.title} ${r.author} ${r.provider} ${r.content}`.toLowerCase().includes(q);
    });
    return list.sort((a, b) => (sort === 'recent' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)) || a.id.localeCompare(b.id));
  }, [reviews, query, provider, sort]);

  const dateFormat = new Intl.DateTimeFormat(t.list.locale, { day: 'numeric', month: 'long', year: 'numeric' });
  const filtered = query.trim() !== '' || provider !== 'all';

  function toggle(id: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function copyLink(id: string) {
    const url = `${window.location.href.split('#')[0]}#t-${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(id);
      window.setTimeout(() => setLinkCopied((current) => (current === id ? null : current)), 2000);
    } catch {
      /* presse-papiers indisponible : rien à faire */
    }
  }

  // --- formulaire de contribution ---
  const trimmed = content.trim();
  const missing = Math.max(0, MIN_LENGTH - trimmed.length);
  const valid = oneLine(title) !== '' && oneLine(author) !== '' && oneLine(prov) !== '' && missing === 0;
  const fileName = `${today || 'date'}-${slugify(prov) || 'hebergeur'}-${slugify(author) || 'pseudo'}.txt`;
  const fileBody = `Title: ${oneLine(title)}\nAuthor: ${oneLine(author)}\nProvider: ${oneLine(prov)}\nDate: ${today || 'AAAA-MM-JJ'}\nVerified: false\n---\n\n${trimmed}\n`;

  async function submit() {
    if (!valid) return;
    const base = `https://github.com/${REPO}/new/${BRANCH}?filename=${encodeURIComponent(`${DIR}/${fileName}`)}`;
    const encoded = encodeURIComponent(fileBody);
    if (encoded.length <= MAX_URL_VALUE) {
      window.open(`${base}&value=${encoded}`, '_blank', 'noopener,noreferrer');
      setFormNote(null);
      return;
    }
    try {
      await navigator.clipboard.writeText(fileBody);
    } catch {
      /* copie impossible : l'utilisateur peut utiliser « Copier le fichier » */
    }
    window.open(base, '_blank', 'noopener,noreferrer');
    setFormNote('long');
  }

  async function copyFile() {
    if (!valid) return;
    try {
      await navigator.clipboard.writeText(fileBody);
      setFormNote('copied');
    } catch {
      /* presse-papiers indisponible */
    }
  }

  const plural = (n: number, [one, many]: readonly [string, string]) => `${n} ${n === 1 ? one : many}`;

  return (
    <div className="my-10 space-y-14">
      {/* chiffres clés */}
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full border border-line px-3 py-1 font-mono text-[.7rem] uppercase tracking-wider text-mute">{plural(reviews.length, t.stats.stories)}</span>
        {providers.length > 0 && (
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[.7rem] uppercase tracking-wider text-mute">{plural(providers.length, t.stats.providers)}</span>
        )}
      </div>

      {/* comment ça marche */}
      <section aria-labelledby="how-title">
        <h2 id="how-title" className="text-2xl">{t.how.title}</h2>
        <p className={`${muted} mt-1 max-w-2xl`}>{t.how.subtitle}</p>
        <ol className="m-0 mt-5 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {t.how.steps.map(([name, desc], i) => (
            <li key={name} className="rounded-xl border border-line bg-panel p-4">
              <span className="grid size-7 place-items-center rounded-full border border-accent/40 bg-accent/10 font-mono text-xs font-semibold text-accent">{i + 1}</span>
              <p className="mt-3 mb-1 font-semibold text-ink">{name}</p>
              <p className={`${muted} m-0`}>{desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* liste des avis */}
      <section aria-labelledby="list-title">
        <h2 id="list-title" className="text-2xl">{t.list.title}</h2>

        {reviews.length > 0 && (
          <div className="mt-4 space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.list.search}
                aria-label={t.list.search}
                className={`${inputClass} sm:max-w-sm`}
              />
              <select value={sort} onChange={(e) => setSort(e.target.value as 'recent' | 'oldest')} aria-label={t.list.sort} className={`${inputClass} sm:w-auto`}>
                <option value="recent">{t.list.recent}</option>
                <option value="oldest">{t.list.oldest}</option>
              </select>
            </div>
            {providers.length > 1 && (
              <div className="flex flex-wrap gap-2" role="group" aria-label={t.list.previous}>
                {[{ key: 'all', label: t.list.all, count: reviews.length }, ...providers].map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    aria-pressed={provider === p.key}
                    onClick={() => setProvider(p.key)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-[.8rem] transition-colors duration-200 ${provider === p.key ? 'border-accent bg-accent/10 text-accent' : 'border-line text-mute hover:border-line-strong hover:text-ink'}`}
                  >
                    {p.label} <span className="font-mono text-[.7rem] opacity-70">{p.count}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="mt-5 space-y-5" aria-live="polite">
          {reviews.length === 0 ? (
            <div className={`${panel} ${muted}`}>{t.list.empty}</div>
          ) : visible.length === 0 ? (
            <div className={`${panel} ${muted}`}>
              {t.list.noResult}{' '}
              {filtered && (
                <button type="button" className="cursor-pointer text-accent underline underline-offset-4" onClick={() => { setQuery(''); setProvider('all'); }}>
                  {t.list.reset}
                </button>
              )}
            </div>
          ) : (
            visible.map((review) => {
              const long = review.content.length > CLAMP_AT;
              const expanded = open.has(review.id);
              return (
                <article key={review.id} id={`t-${review.id}`} className={`${panel} scroll-mt-24`}>
                  <header className="mb-5 border-b border-line pb-5">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${review.verified ? 'border-accent/30 bg-accent/10 text-accent' : 'border-line text-mute'}`}>
                        {review.verified && (
                          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none">
                            <path d="m3 8 3.1 3.1L13 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                        {review.verified ? t.list.verified : t.list.unverified}
                      </span>
                      <span className="font-mono text-xs text-mute">{dateFormat.format(new Date(`${review.date}T12:00:00`))}</span>
                      <span className="font-mono text-xs text-mute">· {readingMinutes(review.content)} {t.list.minutes}</span>
                    </div>
                    <h3 className="text-xl leading-snug sm:text-2xl">{review.title}</h3>
                    <p className="mt-2 text-sm text-mute">
                      {t.list.by} <span className="font-semibold text-ink">{review.author}</span>
                      <span aria-hidden="true"> · </span>
                      {t.list.previous} : <span className="font-semibold text-ink">{review.provider}</span>
                    </p>
                  </header>

                  <div className="relative">
                    <div className={`whitespace-pre-line wrap-break-word text-[.95rem] leading-[1.85] text-soft ${long && !expanded ? 'max-h-60 overflow-hidden' : ''}`}>
                      {review.content}
                    </div>
                    {long && !expanded && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-panel to-transparent" />}
                  </div>
                  <footer className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
                    {long && (
                      <button type="button" aria-expanded={expanded} onClick={() => toggle(review.id)} className={`${buttonClass} border-line-strong text-ink hover:border-ink`}>
                        {expanded ? t.list.readLess : t.list.readMore}
                      </button>
                    )}
                    <button type="button" onClick={() => copyLink(review.id)} className="cursor-pointer text-xs text-mute underline-offset-4 transition-colors hover:text-ink hover:underline">
                      {linkCopied === review.id ? t.list.copied : t.list.copyLink}
                    </button>
                    <span className="ml-auto text-xs text-mute">{t.list.disclaimer}</span>
                  </footer>
                </article>
              );
            })
          )}
        </div>
      </section>

      {/* formulaire de contribution */}
      <section id="contribuer" className={`${panel} scroll-mt-24`} aria-labelledby="form-title">
        <div className="max-w-2xl">
          <h2 id="form-title" className="text-2xl sm:text-3xl">{t.form.title}</h2>
          <p className={`${muted} mt-3`}>{t.form.intro}</p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-sm font-semibold text-ink">{t.form.fTitle}</span>
            <input className={inputClass} value={title} maxLength={120} onChange={(e) => setTitle(e.target.value)} placeholder={t.form.fTitleHint} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink">{t.form.fAuthor}</span>
            <input className={inputClass} value={author} maxLength={40} onChange={(e) => setAuthor(e.target.value)} placeholder={t.form.fAuthorHint} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink">{t.form.fProvider}</span>
            <input className={inputClass} value={prov} maxLength={60} onChange={(e) => setProv(e.target.value)} placeholder={t.form.fProviderHint} />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-sm font-semibold text-ink">{t.form.fContent}</span>
            <textarea className={`${inputClass} min-h-48 resize-y leading-[1.7]`} value={content} onChange={(e) => setContent(e.target.value)} placeholder={t.form.fContentHint} />
            <span className="mt-1.5 flex flex-wrap justify-between gap-2 text-xs text-mute">
              <span className={missing === 0 && trimmed ? 'text-accent' : ''}>
                {trimmed.length === 0 ? '' : missing > 0 ? t.form.missing.replace('{n}', String(missing)) : t.form.ready}
              </span>
              <span className="font-mono">{trimmed.length} {t.form.chars}</span>
            </span>
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" disabled={!valid} onClick={submit} className={`${buttonClass} border-transparent bg-brand text-on-brand hover:opacity-90`}>
            {t.form.github} <span aria-hidden="true">↗</span>
          </button>
          <button type="button" disabled={!valid} onClick={copyFile} className={`${buttonClass} border-line-strong text-ink hover:border-ink`}>
            {formNote === 'copied' ? t.form.copiedFile : t.form.copy}
          </button>
        </div>
        {formNote === 'long' && <p role="status" className="mt-3 text-sm text-accent">{t.form.copiedNote}</p>}

        <details className="mt-5 rounded-xl border border-line bg-page p-4">
          <summary className="cursor-pointer text-sm font-semibold text-ink">{t.form.preview}</summary>
          <p className="mt-3 mb-1 font-mono text-xs text-mute">{DIR}/{fileName}</p>
          <pre className="m-0 max-h-64 overflow-auto whitespace-pre-wrap wrap-break-word font-mono text-xs leading-relaxed text-soft">{fileBody}</pre>
        </details>

        <p className="mt-4 max-w-2xl text-xs leading-relaxed text-mute">{t.form.note}</p>
      </section>
    </div>
  );
}