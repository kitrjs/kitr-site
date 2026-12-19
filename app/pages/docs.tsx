import { Link } from '@kitr/router'
import { docsNav } from '#app/lib/content'
import { Icon, icons } from '#components/icons'
import { CardText, IndexGroup, IndexHead, indexCard } from '#components/index-page'

const tasks: Array<[want: string, to: string, label: string]> = [
  ['Build your first app, step by step', '/learn', 'The tutorial'],
  ['Add a page and link to it', '/docs/pages', 'Pages and links'],
  ['Show data from your server', '/docs/data', 'Load and save data'],
  ['Keep pages for signed-in people', '/docs/sign-in', 'Sign-in'],
  ['Put it online', '/docs/deploy', 'Deploy'],
  ['Look up a command', '/docs/cli', 'CLI reference'],
]

/** One line under each group's title: what kind of page it holds, so readers know where to look. */
const groupLines: Record<string, string> = {
  Start: 'What kitr is, the commands on one page, and where files go.',
  Build: 'One task per page: the answer first, the options after.',
  Ship: 'Put the app on a server, a desktop or a phone.',
  Understand:
    'Why kitr works the way it does. Read these when you are curious, not to get unstuck.',
  Reference: 'Every command, option, kit and package, to look up.',
  'Extend kitr': 'Write your own packages, generators and kits.',
}

/** A "you want to… go here" card: lifts on hover, and its arrow nudges forward. */
const task =
  'group flex h-full flex-col gap-1 rounded-lg border border-border bg-muted px-4.5 py-3.5 text-foreground no-underline transition-[translate,border-color,box-shadow] duration-150 hover:-translate-y-px hover:border-border-strong hover:shadow-md focus-visible:border-border-strong focus-visible:shadow-md max-phone:gap-0.5 max-phone:px-3.5 max-phone:py-2.5'

/** /docs: where to start for what you want to do, then every page by group, one line each. */
export default function DocsIndex() {
  return (
    <main className="container pt-12 pb-16">
      <IndexHead title="Docs">
        Short pages, each about one task. New to kitr? Start with the{' '}
        <Link to="/learn">tutorial</Link>, then come back here when you need something.
      </IndexHead>
      <section
        className="mb-12 max-phone:mt-2 max-phone:mb-10 max-[640px]:mt-5"
        aria-labelledby="start"
      >
        <h2 id="start" className="label mb-3">
          If you want to…
        </h2>
        <ul className="m-0 grid list-none grid-cols-3 gap-3 p-0 max-[900px]:grid-cols-2 max-phone:gap-2 max-[640px]:grid-cols-1">
          {tasks.map(([want, to, label]) => (
            <li key={to}>
              <Link to={to} className={task}>
                <span className="text-[14.5px] leading-[21px] text-muted-foreground">{want}</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-link">
                  {label}
                  <Icon
                    icon={icons.arrow}
                    size={16}
                    className="transition-[translate] duration-150 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {docsNav.map((group) => (
        <IndexGroup key={group.title} title={group.title} description={groupLines[group.title]}>
          {group.items.map((item) => (
            <Link
              key={item.slug}
              to="/docs/$slug"
              params={{ slug: item.slug }}
              className={indexCard}
            >
              <CardText title={item.title} summary={item.description} />
            </Link>
          ))}
        </IndexGroup>
      ))}
    </main>
  )
}
