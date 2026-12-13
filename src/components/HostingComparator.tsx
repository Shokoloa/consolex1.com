"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { COMPARISONS_BRANCH, COMPARISONS_DIR, COMPARISONS_REPO, type Comparison, type CriterionKey } from "@/lib/comparison-schema";

type Criterion = { key: CriterionKey; label: string };

const criteria: Criterion[] = [
  { key: "performance", label: "Performances" },
  { key: "uptime", label: "Disponibilité / stabilité" },
  { key: "support", label: "Support client" },
  { key: "ease", label: "Facilité d’utilisation" },
  { key: "value", label: "Rapport qualité / prix" },
  { key: "features", label: "Fonctionnalités" },
];

const slug = (v: string) => v.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "hebergeur";

export default function HostingComparator({ locale = "fr", reviews = [] }: { locale?: "fr" | "en"; reviews?: Comparison[] }) {
  const en = locale === "en";
  const [provider, setProvider] = useState("");
  const [ratings, setRatings] = useState<Record<string, number>>(Object.fromEntries(criteria.map((c) => [c.key, 3])));
  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");
  const [copied, setCopied] = useState(false);

  const average = (values: number[]) => values.length ? values.reduce((sum, n) => sum + n, 0) / values.length : 0;
  const score = useMemo(() => average(criteria.map((c) => ratings[c.key] ?? 3)), [ratings]);

  // Le fichier que l'utilisateur va proposer en PR : même contenu que celui validé au build.
  const file = useMemo(() => {
    const name = provider.trim();
    const date = new Date().toISOString().slice(0, 10);
    const data = {
      provider: name,
      ...(author.trim() && { author: author.trim() }),
      date,
      ratings,
      ...(comment.trim() && { comment: comment.trim() }),
    };
    const json = JSON.stringify(data, null, 2) + "\n";
    const filename = `${date}-${slug(name)}.json`;
    const url = `https://github.com/${COMPARISONS_REPO}/new/${COMPARISONS_BRANCH}/${COMPARISONS_DIR}?filename=${encodeURIComponent(filename)}&value=${encodeURIComponent(json)}`;
    return { json, filename, url };
  }, [provider, author, ratings, comment]);

  const canSubmit = provider.trim().length > 0 && !/https?:\/\/|www\./i.test(`${provider} ${author} ${comment}`);

  async function copyFile() {
    try {
      await navigator.clipboard.writeText(file.json);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const panel = "rounded-xl border border-line bg-panel p-5 sm:p-6";
  const muted = "text-sm leading-relaxed text-mute";

  return (
    <div className="my-10 space-y-8">
      <section className={panel}>
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-wider text-accent">
            {en ? "Community comparison" : "Comparaison d’hébergeurs"}
          </span>
          <h2 className="mt-2 text-2xl">{en ? "Rate another hosting provider" : "Évaluez un autre hébergeur"}</h2>
          <p className={`${muted} mt-2`}>
            {en ? "Compare your experience with another provider against consolex1. Rate each criterion from 1 to 5, then submit your comparison as a file on GitHub: we review it and merge it, or not." : "Comparez votre expérience chez un autre hébergeur avec consolex1. Attribuez une note de 1 à 5 à chaque critère, puis proposez votre comparaison sous forme de fichier sur GitHub : nous la relisons et la fusionnons, ou non."}
          </p>
        </div>

        <div className="space-y-6">
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-ink">{en ? "Provider name" : "Nom de l’hébergeur"}</span>
            <input
              required
              maxLength={70}
              value={provider}
              onChange={(event) => setProvider(event.target.value)}
              placeholder={en ? "e.g. AnotherHost" : "Ex. : MonAutreHébergeur"}
              className="min-h-11 w-full rounded-lg border border-line bg-page px-3 text-ink outline-none focus:border-accent"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-ink">{en ? "Display name (optional)" : "Pseudo affiché (facultatif)"}</span>
            <input
              maxLength={40}
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              className="min-h-11 w-full rounded-lg border border-line bg-page px-3 text-ink outline-none focus:border-accent"
            />
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            {criteria.map((criterion) => (
              <label key={criterion.key} className="rating-control group block rounded-xl border border-line bg-page/60 p-4 transition-colors hover:border-line-strong">
                <span className="mb-4 flex items-center justify-between gap-3 text-sm font-semibold text-ink">
                  <span>{criterion.label}</span>
                  <span className="rating-value" aria-live="polite">
                    <strong>{ratings[criterion.key]}</strong><span>/5</span>
                  </span>
                </span>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={ratings[criterion.key]}
                  onChange={(event) =>
                    setRatings((current) => ({ ...current, [criterion.key]: Number(event.target.value) }))
                  }
                  style={{ "--range-progress": `${((ratings[criterion.key] - 1) / 4) * 100}%` } as CSSProperties}
                  className="rating-slider"
                  aria-label={criterion.label}
                  aria-valuetext={`${ratings[criterion.key]} / 5`}
                />
                <span className="mt-3 flex justify-between font-mono text-[11px] text-mute">
                  <span>1 · {en ? "Poor" : "Faible"}</span>
                  <span>5 · {en ? "Excellent" : "Excellent"}</span>
                </span>
              </label>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-page p-4">
            <div>
              <p className="m-0 text-sm text-mute">{en ? "Your overall rating" : "Votre note globale"}</p>
              <p className="m-0 mt-1 font-display text-3xl font-bold text-ink">{score.toFixed(1)}<span className="text-base text-mute">/5</span></p>
            </div>
            <p className="m-0 max-w-sm text-xs leading-relaxed text-mute">
              {en ? "This is your personal score, not an independently verified provider rating." : "Il s’agit de votre note personnelle, pas d’une note certifiée de l’hébergeur."}
            </p>
          </div>

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-ink">{en ? "Your feedback (optional)" : "Votre avis (facultatif)"}</span>
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              maxLength={600}
              rows={4}
              placeholder={en ? "What worked well? What could be improved?" : "Qu’avez-vous apprécié ? Que faudrait-il améliorer ?"}
              className="w-full resize-y rounded-lg border border-line bg-page px-3 py-2 text-ink outline-none focus:border-accent"
            />
          </label>
          <div className="space-y-3 rounded-lg bg-page p-4">
            <p className="m-0 text-sm font-semibold text-ink">{en ? "Your file" : "Votre fichier"} <span className="font-mono text-xs font-normal text-mute">{COMPARISONS_DIR}/{file.filename}</span></p>
            <pre className="m-0 mb-5 max-h-56 overflow-auto rounded-lg border border-line p-3 font-mono text-xs leading-relaxed text-soft">{file.json}</pre>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={canSubmit ? file.url : undefined}
                aria-disabled={!canSubmit}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 items-center justify-center rounded-lg border border-transparent bg-brand px-4 py-2 text-[.88rem] font-semibold text-on-brand no-underline transition-[translate,box-shadow] duration-200 ease-soft hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_0_var(--c-accent)] ${canSubmit ? "" : "pointer-events-none opacity-50"}`}
              >
                {en ? "Submit on GitHub" : "Proposer sur GitHub"}
              </a>
              <button type="button" onClick={copyFile} className="group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border font-semibold no-underline cursor-pointer transition-[translate,box-shadow,background-color,background-size,border-color,color] duration-200 ease-soft active:translate-x-0 active:translate-y-0 active:shadow-none min-h-11 px-5 py-2.5 text-[.95rem] border-line-strong bg-panel text-ink bg-[linear-gradient(var(--c-line),var(--c-line))] bg-size-[0%_100%] bg-left bg-no-repeat hover:bg-size-[100%_100%] hover:border-ink">
                {copied ? (en ? "Copied" : "Copié") : en ? "Copy the file" : "Copier le fichier"}
              </button>
            </div>
            <p className="m-0 text-xs leading-relaxed text-mute">
              {en ? "A free GitHub account is required. GitHub opens the editor with the file pre-filled; click “Submit on GitHub” to open the pull request. No link or advertising in your feedback." : "Un compte GitHub gratuit est nécessaire. GitHub ouvre l’éditeur avec le fichier prérempli ; cliquez sur « Proposer sur GitHub » pour ouvrir la pull request. Aucun lien ni publicité dans votre avis."}
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl">{en ? "Community comparisons" : "Comparaisons de la communauté"}</h2>
            <p className={`${muted} mt-1`}>{en ? "Each comparison was reviewed and merged on GitHub. Personal opinions, not verified ratings." : "Chaque comparaison a été relue et fusionnée sur GitHub. Avis personnels, pas des notes certifiées."}</p>
          </div>
          <span className="font-mono text-xs text-mute">{reviews.length}</span>
        </div>
        {reviews.length === 0 ? (
          <div className={`${panel} ${muted}`}>{en ? "No comparison published yet. Be the first: submit yours above." : "Aucune comparaison publiée pour le moment. Soyez le premier : proposez la vôtre ci-dessus."}</div>
        ) : (
          <div className="grid gap-3">
            {reviews.map((review) => {
              const providerScore = average(criteria.map((c) => review.ratings[c.key] ?? 0));
              return (
                <article key={review.id} className={panel}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg">{review.provider}</h3>
                      <p className="mt-1 font-mono text-xs text-mute">{new Date(review.date).toLocaleDateString(en ? "en-GB" : "fr-FR")}{review.author ? ` · ${review.author}` : ""}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-2xl font-bold text-ink">{providerScore.toFixed(1)}<span className="text-sm text-mute">/5</span></p>
                      <p className="text-xs text-mute">{en ? "Author’s rating" : "Note de l’auteur"}</p>
                    </div>
                  </div>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {criteria.map((c) => (
                      <div key={c.key} className="flex justify-between gap-3 text-sm">
                        <span className="text-soft">{c.label}</span>
                        <span className="font-mono text-ink">{review.ratings[c.key]}/5</span>
                      </div>
                    ))}
                  </div>
                  {review.comment && <p className="mt-4 border-t border-line pt-3 text-sm leading-relaxed text-soft">{review.comment}</p>}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}