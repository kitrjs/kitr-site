import { Link } from '@kitr/router'
import { cn } from '@kitr/tailwind'
import type { ReactNode } from 'react'
import { release } from '#app/lib/changelog'
import { Command } from '#components/command'
import { Icon, icons } from '#components/icons'
import { buttonVariants } from '#components/ui/button'

/*
 * The home page has one job: get a React developer to start the tutorial. Every section answers
 * one question a newcomer has, in the order they ask it (Evil Martians' study of 100 dev-tool
 * landing pages; kitr.dev research doc, rule 1 and 2):
 *   1. What is it?            The hero: one sentence, one command, one button.
 *   2. What does using it look like?  Four steps, each with the file it writes.
 *   3. Is it a cage?          The libraries it chose, and the way out.
 *   4. Where does it run?     Four platforms, one line each.
 *   5. What about my agent?   AGENTS.md.
 * Then the same button again.
 */

const homeTitle = 'text-[32px] leading-[38px] max-phone:text-[26px] max-phone:leading-8'

/** A small TypeScript highlighter for the hand-written snippets on this page. */
const tokens =
  /(\/\/[^\n]*)|('[^']*'|"[^"]*")|\b(import|from|export|default|function|const|return|async|await)\b|(<\/?[A-Za-z]+)/g

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const m of code.matchAll(tokens)) {
    const at = m.index ?? 0
    if (at > last) out.push(code.slice(last, at))
    const tone = m[1]
      ? 'text-[#8b98a9]'
      : m[2]
        ? 'text-[#5fd58c]'
        : m[3]
          ? 'text-[#ff8fa3]'
          : 'text-[#7fa6ff]'
    out.push(
      <span key={at} className={tone}>
        {m[0]}
      </span>,
    )
    last = at + m[0].length
  }
  out.push(code.slice(last))
  return out
}

/** A dark code window with the file it belongs to on top: the one code style of the site. */
function CodeWindow({
  file,
  code,
  highlightLine,
  className,
}: {
  file: string
  code: string
  /** A line to mark as the one that was added. */
  highlightLine?: number
  className?: string
}) {
  return (
    <figure
      className={cn(
        'm-0 overflow-hidden rounded-[12px] border border-[#243244] bg-[#0b121c] text-[#eef2f7]',
        className,
      )}
    >
      <figcaption className="border-b border-[#243244] px-4 py-2.5 font-mono text-[12.5px] text-[#9aa7b8]">
        {file}
      </figcaption>
      <pre className="m-0 overflow-x-auto py-4 font-mono text-[13.5px] leading-[22px] [font-variant-ligatures:none] max-phone:text-[12.5px] max-phone:leading-5">
        {code.split('\n').map((line, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: lines of a fixed snippet
            key={i}
            className={cn(
              'block px-4',
              i + 1 === highlightLine && 'bg-[#1fb25a]/15 shadow-[inset_3px_0_0_#1fb25a]',
            )}
          >
            {highlight(line)}
            {'\n'}
          </span>
        ))}
      </pre>
    </figure>
  )
}

/** A file tree: each entry with a short note on what lives there. */
function Tree({ rows }: { rows: Array<[path: string, note?: string]> }) {
  return (
    <pre className="m-0 overflow-x-auto rounded-[12px] border border-border bg-code p-4 font-mono text-[13.5px] leading-[24px] max-phone:text-[12.5px]">
      {rows.map(([path, note]) => (
        <span key={path} className="block whitespace-pre">
          {path}
          {note && <span className="text-muted-foreground">{`  ${note}`}</span>}
        </span>
      ))}
    </pre>
  )
}

const heroCode = `import { useSuspenseQuery } from '@kitr/query'
import { projectsQuery } from '#app/queries/projects'
import { PageHeader } from '#components/ui/page-header'

export default function ProjectsPage() {
  const { data } = useSuspenseQuery(projectsQuery.options({}))
  return (
    <main>
      <PageHeader title="Projects" />
      <ul>
        {data.map((p) => <li key={p.id}>{p.name}</li>)}
      </ul>
    </main>
  )
}`

const routesCode = `export const routes = defineRoutes([router], (r) =>
  r
    .root({ head, component: RootDocument })
    .page('/', { lazy: () => import('./pages/home') })
    .page('/projects', { lazy: () => import('./pages/projects') }),
)`

const schemaCode = `import { z } from 'zod'

// The form checks it in the browser, the controller on the server.
export const projectSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
})`

type Step = { title: string; text: ReactNode; cmd: string; show: ReactNode }

const steps: Step[] = [
  {
    title: 'Create an app',
    text: (
      <>
        A running app with pages, data, styling and tests set up, plus an <code>AGENTS.md</code>{' '}
        that tells your coding agent where things go.
      </>
    ),
    cmd: 'kitr new my-app --kit fullstack',
    show: (
      <Tree
        rows={[
          ['my-app/'],
          ['├─ app/'],
          ['│  ├─ pages/', 'your pages'],
          ['│  ├─ components/', 'your UI'],
          ['│  └─ routes.ts', 'every page, listed once'],
          ['├─ server/', 'your API'],
          ['├─ config/', 'one file per package'],
          ['├─ AGENTS.md', 'the rules, for your agent'],
          ['└─ kitrrc.ts', 'what the app uses, where it runs'],
        ]}
      />
    ),
  },
  {
    title: 'Add a page',
    text: 'Writes the page and adds one line to your route table, so every page of the app is listed in one file.',
    cmd: 'kitr make:page projects',
    show: <CodeWindow file="app/routes.ts" code={routesCode} highlightLine={5} />,
  },
  {
    title: 'Add what you need',
    text: 'Forms, sign-in, a database, live updates: one command each. The package installs, registers itself and writes its config. Here, one schema checks both the form and the API.',
    cmd: 'kitr make:validator project',
    show: <CodeWindow file="app/validators/project.ts" code={schemaCode} />,
  },
  {
    title: 'Ship it',
    text: 'Builds the pages and the server into one folder. One command runs both, on any host that runs Node.',
    cmd: 'kitr build',
    show: (
      <Tree
        rows={[
          ['dist/site/'],
          ['├─ client/', 'the files browsers download'],
          ['└─ server/', 'renders pages, answers /api'],
          [''],
          ['$ kitr start site'],
          ['✔ serving on http://localhost:3000'],
        ]}
      />
    ),
  },
]

const libraries: Array<[need: string, library: string, href: string, pkg: string]> = [
  ['Pages and links', 'TanStack Router', 'https://tanstack.com/router', 'router'],
  ['Loading data', 'TanStack Query', 'https://tanstack.com/query', 'query'],
  ['Forms', 'React Hook Form and Zod', 'https://react-hook-form.com', 'forms'],
  ['App state', 'Zustand', 'https://zustand.docs.pmnd.rs', 'state'],
  ['Server and API', 'h3', 'https://h3.dev', 'server'],
  ['Styling', 'Tailwind CSS', 'https://tailwindcss.com', 'tailwind'],
]

const platforms: Array<[name: string, text: string, line: string]> = [
  ['Website', 'Server-rendered, static or single-page.', "web({ mode: 'ssr' })"],
  ['Server', 'An API on Node, Bun, Deno or Workers.', "server({ runtime: 'node' })"],
  ['Desktop', 'macOS, Windows and Linux.', "desktop({ title: 'Acme' })"],
  ['Phone', 'iPhone and Android.', "mobile({ appId: 'com.acme.app' })"],
]

function StartButtons({ inverse }: { inverse?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link
        to="/learn"
        className={cn(buttonVariants({ variant: inverse ? 'inverse' : 'primary' }), 'gap-2')}
      >
        Start the tutorial
        <Icon icon={icons.arrow} size={18} />
      </Link>
      {!inverse && (
        <Link to="/docs" className="font-semibold">
          Read the docs
        </Link>
      )}
    </div>
  )
}

export default function HomePage() {
  return (
    <main className="container flex flex-col gap-(--section-gap) pt-16 max-phone:pt-8">
      {/* 1. What is it? */}
      <section className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-14 max-[960px]:grid-cols-1 max-[960px]:gap-10">
        <div className="flex flex-col items-start gap-6">
          <Link
            to="/changelog"
            className="rounded-full border border-border px-3 py-1 font-mono text-[12px] tracking-[0.04em] text-muted-foreground no-underline hover:text-foreground"
          >
            Pre-release {release.version} · open source · MIT
          </Link>
          <h1 className="m-0 text-[54px] leading-[58px] tracking-[-0.02em] max-phone:text-[38px] max-phone:leading-[42px]">
            React apps with the decisions already made.
          </h1>
          <p className="lede m-0 max-w-[560px]">
            kitr picks the router, data layer, forms and server, wires them together and gives every
            file a place. One codebase runs on the web, desktop and phones.
          </p>
          <Command cmd="kitr new my-app --kit fullstack" className="w-full max-w-[520px]" />
          <StartButtons />
        </div>
        <div className="flex flex-col gap-3">
          <CodeWindow file="app/pages/projects.tsx" code={heroCode} />
          <p className="m-0 text-[14px] text-muted-foreground">
            A whole page. Routing, data loading and caching are set up around it.
          </p>
        </div>
      </section>

      {/* 2. What does using it look like? */}
      <section className="flex flex-col gap-8" aria-labelledby="steps-title">
        <div>
          <h2 id="steps-title" className={homeTitle}>
            From an empty folder to a shipped app
          </h2>
          <p className="mt-2 max-w-160 text-muted-foreground">
            Four commands. Each one writes real files you can read, and each file has one place.
          </p>
        </div>
        <ol className="m-0 flex list-none flex-col gap-12 p-0 max-phone:gap-10">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-10 max-[880px]:grid-cols-1 max-[880px]:gap-5"
            >
              <div className="flex flex-col gap-3">
                <span className="flex items-center gap-3">
                  <span
                    className="inline-flex size-8 items-center justify-center rounded-full bg-primary text-[15px] font-semibold text-primary-foreground"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <h3 className="m-0 text-[22px] leading-7">{step.title}</h3>
                </span>
                <p className="m-0 text-muted-foreground">{step.text}</p>
                <Command cmd={step.cmd} note={false} />
              </div>
              {step.show}
            </li>
          ))}
        </ol>
        <Link to="/learn" className="self-start font-semibold">
          Do these steps in the tutorial →
        </Link>
      </section>

      {/* 3. Is it a cage? */}
      <section
        className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-10 max-[880px]:grid-cols-1 max-[880px]:gap-6"
        aria-labelledby="libraries-title"
      >
        <div className="flex flex-col gap-3">
          <h2 id="libraries-title" className={homeTitle}>
            Already chosen. Still plain libraries.
          </h2>
          <p className="m-0 text-muted-foreground">
            You import each one through kitr and get the library unchanged, plus a few helpers. What
            you know carries over, and so do their docs.
          </p>
          <p className="m-0 text-muted-foreground">
            Leaving? <code>kitr eject all</code> lists each import to rewrite.
          </p>
        </div>
        <div className="overflow-x-auto rounded-[12px] border border-border">
          <table className="m-0 w-full border-collapse text-[15px]">
            <thead>
              <tr className="bg-muted text-left">
                <th className="label px-4 py-2.5 font-normal">For</th>
                <th className="label px-4 py-2.5 font-normal">kitr uses</th>
                <th className="label px-4 py-2.5 font-normal">You import</th>
              </tr>
            </thead>
            <tbody>
              {libraries.map(([need, library, href, pkg]) => (
                <tr key={pkg} className="border-t border-border">
                  <td className="px-4 py-2.5">{need}</td>
                  <td className="px-4 py-2.5">
                    <a href={href} target="_blank" rel="noreferrer">
                      {library}
                    </a>
                  </td>
                  <td className="px-4 py-2.5">
                    <Link to="/packages/$name" params={{ name: pkg }}>
                      <code>@kitr/{pkg}</code>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Where does it run? */}
      <section className="flex flex-col gap-7" aria-labelledby="platforms-title">
        <div>
          <h2 id="platforms-title" className={homeTitle}>
            One codebase, four places to run it
          </h2>
          <p className="mt-2 text-muted-foreground">
            Each is one line in <code>kitrrc.ts</code>. <code>kitr dev</code> runs them side by
            side.
          </p>
        </div>
        <ul className="m-0 grid list-none grid-cols-4 gap-4 p-0 max-[960px]:grid-cols-2 max-[520px]:grid-cols-1">
          {platforms.map(([name, text, line]) => (
            <li
              key={name}
              className="flex flex-col gap-2 rounded-[12px] border border-border p-4.5"
            >
              <span className="text-[17px] font-semibold">{name}</span>
              <span className="flex-auto text-[14.5px] leading-[21px] text-muted-foreground">
                {text}
              </span>
              <code className="self-start text-[12.5px]">{line}</code>
            </li>
          ))}
        </ul>
        <Link to="/platforms" className="self-start font-semibold">
          How each one ships →
        </Link>
      </section>

      {/* 5. What about my agent? */}
      <section
        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-8 rounded-[16px] border border-border bg-muted p-8 max-[880px]:grid-cols-1 max-phone:p-5.5"
        aria-labelledby="agents-title"
      >
        <div className="flex flex-col gap-2">
          <h2 id="agents-title" className="m-0 text-[24px] leading-[30px]">
            Your coding agent follows the same rules
          </h2>
          <p className="m-0 max-w-[640px] text-muted-foreground">
            Every app has an <code>AGENTS.md</code> that says where each kind of file goes. Each
            package you add appends its own rules, so Claude Code, Cursor and Codex write code that
            fits.
          </p>
        </div>
        <Link to="/docs/$slug" params={{ slug: 'agents' }} className="font-semibold">
          Working with agents →
        </Link>
      </section>

      {/* The same one action, once more. */}
      <section
        className="flex flex-col items-start gap-5 rounded-[24px] bg-[#0b121c] p-12 text-[#eef2f7] max-phone:rounded-[18px] max-phone:px-5.5 max-phone:py-8"
        aria-labelledby="cta-title"
      >
        <h2
          id="cta-title"
          className="m-0 font-display text-[44px] leading-[48px] font-normal tracking-normal max-phone:text-[32px] max-phone:leading-9"
        >
          one way to build everything
        </h2>
        <p className="m-0 text-[18px] text-[#9aa7b8]">
          Your first app is about 25 minutes away, one step at a time.
        </p>
        <StartButtons inverse />
      </section>
    </main>
  )
}
