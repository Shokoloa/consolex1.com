import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import Link from 'next/link';

export const metadata: Metadata = withSocial('/en/python-hosting', {
  alternates: {
    canonical: 'https://consolex1.com/en/python-hosting',
    languages: {
      fr: 'https://consolex1.com/hebergement-python',
      en: 'https://consolex1.com/en/python-hosting',
    },
  },
  title: 'Free Python Hosting in France | consolex1',
  description:
    'Explore Python versions, the .venv environment and uv dependency installation in consolex1’s public Universal Egg.',
  keywords: [
    'python hosting',
    'hosting python',
    'python france',
    'python server',
    'python app hosting',
    'discord bot python',
    'pterodactyl hosting',
    'consolex1',
  ],
} as Metadata);

const useCases = [
  {
    title: 'Python versions and compatibility',
    description:
      'The Python Universal Egg provides Python 3.9, 3.10, 3.11, 3.12, 3.13, 3.14 and 3.15. Older generations remain for existing projects; choose the most recent compatible version for a new project. The active version is the Python image configured for the Pterodactyl instance.',
  },
  {
    title: 'Virtual environment',
    description:
      'Dependencies are installed in an isolated .venv. If the instance’s Python version changes, the environment is recreated.',
  },
  {
    title: 'Entry file and arguments',
    description:
      'Set the entry file with PY_FILE (main.py by default) and pass optional arguments with PY_ARGS.',
  },
];

const notes = [
  'uv sync --frozen runs when pyproject.toml and uv.lock are both present; otherwise the Egg uses the configured requirements.txt or installs the project from pyproject.toml.',
  'The PY_PACKAGES variable adds packages. Git is installed in the image, but the Egg does not automatically clone or sync a repository.',
  'Python images are published on GHCR and regularly refreshed to follow upstream maintenance and security changes when they can be integrated correctly - without a same-day availability promise.',
];

export default function EnHebergementPythonPage() {
  return (
    <>
      <section className="my-[clamp(3rem,7vw,5rem)] mt-8! sm:mt-10! [.hero~main_&]:mt-2! **:data-[reveal=header]:animate-rise [.hero~main_&_h1]:text-[clamp(1.35rem,2.4vw,1.85rem)] [.hero~main_&_h1]:max-w-[34ch]" data-intro>
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-[.72rem] font-medium uppercase tracking-[.08em] text-mute before:size-[.4rem] before:bg-accent">Python • France</span>
          <h1>Free Python hosting in France</h1>
          <p className="mt-4 mb-0 max-w-160 text-base leading-[1.7] text-soft sm:text-[1.05rem]">
            consolex1 is a French free hosting provider for small Python services, scripts and Discord bots, with servers in Paris at Equinix PA5. The Python Universal egg recommended by consolex1 is available on <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-python" target="_blank" rel="noopener noreferrer">GitHub</a>.
          </p>
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <h2>Versions and Python Universal Egg configuration</h2>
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
          <h2>Dependencies and image maintenance</h2>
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
          <h2>Public source and feedback</h2>
          <p>
            The repository contains the Egg, Dockerfile and entrypoint. Open an issue to report a problem or propose a pull request. For Python bots, see the dedicated page and the <Link className="underline underline-offset-4 hover:text-ink" href="/en/guides">deployment guides</Link>.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[.95rem]">
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-python" target="_blank" rel="noopener noreferrer">Python Egg on GitHub</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/orgs/consolex1/packages/container/package/pterodactyl-egg-python" target="_blank" rel="noopener noreferrer">Python images on GHCR</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-python/issues" target="_blank" rel="noopener noreferrer">Issues and bug reports</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-python/pulls" target="_blank" rel="noopener noreferrer">Pull requests and contributions</a>
          <Link className="underline underline-offset-4 hover:text-ink" href="/en/discord-bot-python-hosting">Python Discord bot hosting</Link>
        </div>
      </section>

      <section className="relative mt-[clamp(3rem,7vw,5rem)] flex flex-col items-start justify-between gap-6 rounded-2xl border border-line-strong border-l-[3px] border-l-accent bg-panel p-6 sm:flex-row sm:items-center sm:p-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-3 [&_p]:mb-0 [&_p]:max-w-136 [&_p]:text-soft" data-reveal>
        <div>
          <h2>Need to host a Python project?</h2>
          <p>consolex1 offers a simple and local base for launching your apps, scripts and bots in Europe.</p>
        </div>
        <Link className="group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-transparent font-semibold no-underline cursor-pointer transition-[translate,box-shadow,background-color,background-size,border-color,color] duration-200 ease-soft active:translate-x-0 active:translate-y-0 active:shadow-none min-h-11 px-5 py-2.5 text-[.95rem] bg-brand text-on-brand hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_0_var(--c-accent)] after:content-['→'] after:-ml-2 after:w-0 after:overflow-hidden after:opacity-0 after:transition-[width,margin,opacity] after:duration-200 hover:after:ml-0 hover:after:w-4 hover:after:opacity-100" data-cta href="/en/pricing">
          See plans
        </Link>
      </section>
    </>
  );
}