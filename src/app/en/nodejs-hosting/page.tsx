import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import Link from 'next/link';

export const metadata: Metadata = withSocial('/en/nodejs-hosting', {
  alternates: {
    canonical: 'https://consolex1.com/en/nodejs-hosting',
    languages: {
      fr: 'https://consolex1.com/hebergement-nodejs',
      en: 'https://consolex1.com/en/nodejs-hosting',
    },
  },
  title: 'Free Node.js Hosting in France | consolex1',
  description:
    'Explore the Node.js versions and npm, pnpm and Yarn support in consolex1’s public Universal Egg for apps and Discord bots.',
  keywords: [
    'node.js hosting',
    'nodejs hosting',
    'hosting node.js',
    'node.js france',
    'host node.js app',
    'api node.js',
    'server node.js',
    'web hosting france',
    'pterodactyl hosting',
    'consolex1',
  ],
} as Metadata);

export default function EnHebergementNodejsPage() {
  return (
    <>
      <section className="my-[clamp(3rem,7vw,5rem)] mt-8! sm:mt-10! [.hero~main_&]:mt-2! **:data-[reveal=header]:animate-rise [.hero~main_&_h1]:text-[clamp(1.35rem,2.4vw,1.85rem)] [.hero~main_&_h1]:max-w-[34ch]" data-intro>
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-[.72rem] font-medium uppercase tracking-[.08em] text-mute before:size-[.4rem] before:bg-accent">Node.js • France</span>
          <h1>Free Node.js hosting in France</h1>
          <p className="mt-4 mb-0 max-w-160 text-base leading-[1.7] text-soft sm:text-[1.05rem]">
            consolex1 is a French free hosting provider for small Node.js apps, APIs and Discord bots, with infrastructure in Paris and a Pterodactyl panel. The Node.js Universal egg recommended by consolex1 is available on <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs" target="_blank" rel="noopener noreferrer">GitHub</a>.
          </p>
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem]" data-reveal="header">
          <h2>Node.js versions and compatibility</h2>
          <p>
            The "Egg Node.js Universal" published by consolex1 offers Node.js versions 14, 16, 18, 20, 22, 24, 26, and 27. Older generations are retained to support existing projects and their dependencies; for new projects, please select a recent, compatible version. Users can switch versions by selecting the corresponding image under the "Startup" tab in the Pterodactyl panel.
          </p>
          <p>
            ⚠️ Caution: Node.js 27 is currently in an ALPHA version. It is not recommended for use in production and should be reserved for testing purposes.
          </p>
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem]" data-reveal="header">
          <h2>Dependency installation and startup</h2>
          <p>
            When a project has a <code>package.json</code>, the installer detects npm, pnpm or Yarn from the <code>packageManager</code> field (for pnpm/Yarn) and lockfiles. It uses the installation mode suited to the lockfile, with npm as the default. If there is no <code>package.json</code>, dependency installation is skipped.
          </p>
          <p>
            The configurable <code>STARTUP_CMD</code> and <code>SECOND_CMD</code> variables define the startup command (defaults: <code>npm install</code>, then <code>node .</code>). You can set a project-specific entry point such as <code>node src/index.js</code>.
          </p>
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem]" data-reveal="header">
          <h2>Maintained images and public source</h2>
          <p>
            Node.js images are published on GitHub Container Registry and regularly refreshed to follow upstream releases and their maintenance and security updates when they can be integrated correctly. This policy is not a promise of same-day availability.
          </p>
          <p>
            Read the Egg and its installation script in the repository, open an issue to report a problem, or propose a pull request. For Discord bots, see the dedicated page and the <Link className="underline underline-offset-4 hover:text-ink" href="/en/guides">deployment guides</Link>.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[.95rem]">
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs" target="_blank" rel="noopener noreferrer">Node.js Egg on GitHub</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs/pkgs/container/pterodactyl-egg-nodejs" target="_blank" rel="noopener noreferrer">Node.js images on GHCR</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs/issues" target="_blank" rel="noopener noreferrer">Issues and bug reports</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs/pulls" target="_blank" rel="noopener noreferrer">Pull requests and contributions</a>
          <Link className="underline underline-offset-4 hover:text-ink" href="/en/discord-bot-nodejs-hosting">Node.js Discord bot hosting</Link>
        </div>
      </section>

      <section className="relative mt-[clamp(3rem,7vw,5rem)] flex flex-col items-start justify-between gap-6 rounded-2xl border border-line-strong border-l-[3px] border-l-accent bg-panel p-6 sm:flex-row sm:items-center sm:p-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-3 [&_p]:mb-0 [&_p]:max-w-136 [&_p]:text-soft" data-reveal>
        <div>
          <h2>Need reliable Node.js hosting?</h2>
          <p>consolex1 provides a solid base to start, test and scale your web apps or Discord services.</p>
        </div>
        <Link className="group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-transparent font-semibold no-underline cursor-pointer transition-[translate,box-shadow,background-color,background-size,border-color,color] duration-200 ease-soft active:translate-x-0 active:translate-y-0 active:shadow-none min-h-11 px-5 py-2.5 text-[.95rem] bg-brand text-on-brand hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_0_var(--c-accent)] after:content-['→'] after:-ml-2 after:w-0 after:overflow-hidden after:opacity-0 after:transition-[width,margin,opacity] after:duration-200 hover:after:ml-0 hover:after:w-4 hover:after:opacity-100" data-cta href="/en/pricing">
          Compare plans
        </Link>
      </section>
    </>
  );
}