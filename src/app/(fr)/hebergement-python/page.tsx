import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import Link from 'next/link';

export const metadata: Metadata = withSocial('/hebergement-python', {
  alternates: {
    canonical: 'https://consolex1.com/hebergement-python',
    languages: {
      fr: 'https://consolex1.com/hebergement-python',
      en: 'https://consolex1.com/en/python-hosting',
    },
  },
  title: 'Hébergement gratuit Python en France | consolex1',
  description:
    'Découvrez les versions Python, l’environnement .venv et l’installation des dépendances uv dans l’Egg Universal public de consolex1.',
  keywords: [
    'hébergement python',
    'python hosting',
    'hosting python',
    'python france',
    'serveur python',
    'application python',
    'bot python discord',
    'hébergement applications python',
    'pterodactyl hosting',
    'consolex1',
  ],
} as Metadata);

const useCases = [
  {
    title: 'Versions Python et compatibilité',
    description:
      'L’Egg Python Universal propose Python 3.9, 3.10, 3.11, 3.12, 3.13, 3.14 et 3.15. Les anciennes générations restent disponibles pour les projets existants ; pour un nouveau projet, retenez la version compatible la plus récente. La version active correspond à l’image Python configurée pour l’instance Pterodactyl.',
  },
  {
    title: 'Environnement virtuel',
    description:
      'Les dépendances sont installées dans un environnement isolé .venv. Si la version Python de l’instance change, l’environnement est recréé.',
  },
  {
    title: 'Fichier principal et arguments',
    description:
      'Configurez le fichier d’entrée avec PY_FILE (main.py par défaut) et transmettez des arguments optionnels avec PY_ARGS.',
  },
];

const notes = [
  'uv sync --frozen est utilisé lorsque pyproject.toml et uv.lock sont présents ; sinon l’Egg utilise le fichier requirements.txt configuré ou installe le projet depuis pyproject.toml.',
  'La variable PY_PACKAGES permet d’ajouter des packages. Git est installé dans l’image, mais l’Egg ne clone ni ne synchronise automatiquement un dépôt.',
  'Les images Python sont publiées sur GHCR et régulièrement actualisées pour suivre les évolutions upstream de maintenance et de sécurité, lorsqu’elles peuvent être intégrées correctement - sans promesse de disponibilité le jour même.',
];

export default function HebergementPythonPage() {
  return (
    <>
      <section className="my-[clamp(3rem,7vw,5rem)] mt-8! sm:mt-10! [.hero~main_&]:mt-2! **:data-[reveal=header]:animate-rise [.hero~main_&_h1]:text-[clamp(1.35rem,2.4vw,1.85rem)] [.hero~main_&_h1]:max-w-[34ch]" data-intro>
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-[.72rem] font-medium uppercase tracking-[.08em] text-mute before:size-[.4rem] before:bg-accent">Python • France</span>
          <h1>Hébergement gratuit Python en France</h1>
          <p className="mt-4 mb-0 max-w-160 text-base leading-[1.7] text-soft sm:text-[1.05rem]">
            consolex1 prend en charge les applications Python, qu’il s’agisse de scripts, de bots Discord, d’APIs ou de petits services web. L’egg Python Universal recommandé par consolex1 est disponible sur <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-python" target="_blank" rel="noopener noreferrer">GitHub</a>.
          </p>
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <h2>Versions et configuration de l’Egg Python Universal</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-3 sm:gap-4">
          {useCases.map((item) => (
            <article key={item.title} className="relative block rounded-xl border border-line bg-panel p-5 text-soft no-underline transition-[border-color,background-color] duration-200 hover:border-line-strong hover:bg-panel-hover sm:p-6 [&_h2]:mb-2 [&_h2]:text-[1.1rem] [&_h3]:mb-2 [&_h3]:text-[1.1rem] [&_p]:m-0 [&_p]:text-[.95rem] [&_p]:leading-[1.6] [&_p]:text-mute [a&]:pr-12 [a&]:after:absolute [a&]:after:top-5 [a&]:after:right-5 [a&]:after:text-mute [a&]:after:content-['→'] [a&]:after:transition-[translate,color] [a&]:after:duration-200 [a&]:hover:after:translate-x-1 [a&]:hover:after:text-accent" data-reveal>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <h2>Dépendances et maintenance des images</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-3 sm:gap-4">
          {notes.map((item) => (
            <article key={item} className="relative block rounded-xl border border-line bg-panel p-5 text-soft no-underline transition-[border-color,background-color] duration-200 hover:border-line-strong hover:bg-panel-hover sm:p-6 [&_h2]:mb-2 [&_h2]:text-[1.1rem] [&_h3]:mb-2 [&_h3]:text-[1.1rem] [&_p]:m-0 [&_p]:text-[.95rem] [&_p]:leading-[1.6] [&_p]:text-mute [a&]:pr-12 [a&]:after:absolute [a&]:after:top-5 [a&]:after:right-5 [a&]:after:text-mute [a&]:after:content-['→'] [a&]:after:transition-[translate,color] [a&]:after:duration-200 [a&]:hover:after:translate-x-1 [a&]:hover:after:text-accent" data-reveal>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem]" data-reveal="header">
          <h2>Code public et retours</h2>
          <p>
            Le dépôt contient l’Egg, le Dockerfile et l’entrypoint. Ouvrez une issue pour signaler un problème ou proposez une pull request. Pour un bot Python, consultez aussi la page dédiée et les <Link className="underline underline-offset-4 hover:text-ink" href="/guides">guides de déploiement</Link>.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[.95rem]">
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-python" target="_blank" rel="noopener noreferrer">Egg Python sur GitHub</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/orgs/consolex1/packages/container/package/pterodactyl-egg-python" target="_blank" rel="noopener noreferrer">Images Python sur GHCR</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-python/issues" target="_blank" rel="noopener noreferrer">Issues et signalement</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-python/pulls" target="_blank" rel="noopener noreferrer">Pull requests et contributions</a>
          <Link className="underline underline-offset-4 hover:text-ink" href="/hebergement-bot-discord-python">Hébergement de bot Discord Python</Link>
        </div>
      </section>

      <section className="relative mt-[clamp(3rem,7vw,5rem)] flex flex-col items-start justify-between gap-6 rounded-2xl border border-line-strong border-l-[3px] border-l-accent bg-panel p-6 sm:flex-row sm:items-center sm:p-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-3 [&_p]:mb-0 [&_p]:max-w-136 [&_p]:text-soft" data-reveal>
        <div>
          <h2>Vous avez un projet Python à héberger ?</h2>
          <p>consolex1 offre une base simple et locale pour lancer vos applications, scripts et bots en Europe.</p>
        </div>
        <Link className="group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-transparent font-semibold no-underline cursor-pointer transition-[translate,box-shadow,background-color,background-size,border-color,color] duration-200 ease-soft active:translate-x-0 active:translate-y-0 active:shadow-none min-h-11 px-5 py-2.5 text-[.95rem] bg-brand text-on-brand hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_0_var(--c-accent)] after:content-['→'] after:-ml-2 after:w-0 after:overflow-hidden after:opacity-0 after:transition-[width,margin,opacity] after:duration-200 hover:after:ml-0 hover:after:w-4 hover:after:opacity-100" data-cta href="/tarif">
          Voir les plans
        </Link>
      </section>
    </>
  );
}