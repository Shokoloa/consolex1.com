import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import Link from 'next/link';

export const metadata: Metadata = withSocial('/hebergement-nodejs', {
  alternates: {
    canonical: 'https://consolex1.com/hebergement-nodejs',
    languages: {
      fr: 'https://consolex1.com/hebergement-nodejs',
      en: 'https://consolex1.com/en/nodejs-hosting',
    },
  },
  title: 'Hébergement gratuit Node.js en France | consolex1',
  description:
    'Découvrez les versions Node.js et la gestion npm, pnpm et Yarn de l’Egg Universal public de consolex1, pour vos applications et bots Discord.',
  keywords: [
    'hébergement nodejs',
    'hébergement node.js',
    'node.js hosting',
    'node js hosting',
    'hosting node.js',
    'node.js france',
    'api node.js',
    'serveur node.js',
    'hébergement api node.js',
    'pterodactyl hosting',
    'consolex1',
  ],
} as Metadata);

export default function HebergementNodejsPage() {
  return (
    <>
      <section className="my-[clamp(3rem,7vw,5rem)] mt-8! sm:mt-10! [.hero~main_&]:mt-2! **:data-[reveal=header]:animate-rise [.hero~main_&_h1]:text-[clamp(1.35rem,2.4vw,1.85rem)] [.hero~main_&_h1]:max-w-[34ch]" data-intro>
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-[.72rem] font-medium uppercase tracking-[.08em] text-mute before:size-[.4rem] before:bg-accent">Node.js • France</span>
          <h1>Hébergement gratuit Node.js en France</h1>
          <p className="mt-4 mb-0 max-w-160 text-base leading-[1.7] text-soft sm:text-[1.05rem]">
            consolex1 est une solution d’hébergement pour les projets Node.js, des APIs aux bots Discord, avec une infrastructure basée en France et un panel Pterodactyl. L’egg Node.js Universal recommandé par consolex1 est disponible sur <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs" target="_blank" rel="noopener noreferrer">GitHub</a>.
          </p>
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem]" data-reveal="header">
          <h2>Versions Node.js et compatibilité</h2>
          <p>
            L’Egg Node.js Universal publié par consolex1 propose Node.js 14, 16, 18, 20, 22, 24, 26 et 27. Les générations plus anciennes sont conservées pour les projets existants et leurs dépendances ; choisissez une version récente compatible pour un nouveau projet. Les membres changent de version en sélectionnant l’image correspondante dans l’onglet Startup du panel Pterodactyl.
          </p>
          <p>
            ⚠️ Attention : Node.js 27 est actuellement en version ALPHA. Son utilisation est déconseillée en production et réservée aux tests.
          </p>
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem]" data-reveal="header">
          <h2>Installation des dépendances et démarrage</h2>
          <p>
            Quand le projet contient un <code>package.json</code>, le script repère npm, pnpm ou Yarn à partir du champ <code>packageManager</code> (pour pnpm/Yarn) et des fichiers de verrouillage. Il utilise l’installation adaptée au lockfile ; npm sert de choix par défaut. Sans <code>package.json</code>, l’installation des dépendances est ignorée.
          </p>
          <p>
            Les variables configurables <code>STARTUP_CMD</code> et <code>SECOND_CMD</code> définissent la commande exécutée au démarrage (par défaut <code>npm install</code>, puis <code>node .</code>). Vous pouvez ainsi préciser votre propre fichier d’entrée, par exemple <code>node src/index.js</code>.
          </p>
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem]" data-reveal="header">
          <h2>Images maintenues et code consultable</h2>
          <p>
            Les images Node.js sont publiées sur GitHub Container Registry et régulièrement actualisées pour suivre les releases upstream, ainsi que leurs évolutions de maintenance et de sécurité, lorsqu’elles peuvent être intégrées correctement. Cette politique ne constitue pas une promesse de disponibilité le jour même.
          </p>
          <p>
            Consultez le dépôt pour lire l’Egg et son script d’installation, ouvrir une issue pour signaler un problème ou proposer une pull request. Pour un bot Discord, retrouvez aussi la page dédiée et les <Link className="underline underline-offset-4 hover:text-ink" href="/guides">guides de déploiement</Link>.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[.95rem]">
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs" target="_blank" rel="noopener noreferrer">Egg Node.js sur GitHub</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs/pkgs/container/pterodactyl-egg-nodejs" target="_blank" rel="noopener noreferrer">Images Node.js sur GHCR</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs/issues" target="_blank" rel="noopener noreferrer">Issues et signalement</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs/pulls" target="_blank" rel="noopener noreferrer">Pull requests et contributions</a>
          <Link className="underline underline-offset-4 hover:text-ink" href="/hebergement-bot-discord-nodejs">Hébergement de bot Discord Node.js</Link>
        </div>
      </section>

      <section className="relative mt-[clamp(3rem,7vw,5rem)] flex flex-col items-start justify-between gap-6 rounded-2xl border border-line-strong border-l-[3px] border-l-accent bg-panel p-6 sm:flex-row sm:items-center sm:p-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-3 [&_p]:mb-0 [&_p]:max-w-136 [&_p]:text-soft" data-reveal>
        <div>
          <h2>Un projet Node.js à héberger ?</h2>
          <p>consolex1 propose une base solide pour démarrer, tester et faire évoluer vos applications web ou Discord.</p>
        </div>
        <Link className="group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-transparent font-semibold no-underline cursor-pointer transition-[translate,box-shadow,background-color,background-size,border-color,color] duration-200 ease-soft active:translate-x-0 active:translate-y-0 active:shadow-none min-h-11 px-5 py-2.5 text-[.95rem] bg-brand text-on-brand hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_0_var(--c-accent)] after:content-['→'] after:-ml-2 after:w-0 after:overflow-hidden after:opacity-0 after:transition-[width,margin,opacity] after:duration-200 hover:after:ml-0 hover:after:w-4 hover:after:opacity-100" data-cta href="/tarif">
          Comparer les plans
        </Link>
      </section>
    </>
  );
}