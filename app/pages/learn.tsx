import { Link } from '@kitr/router'
import { cn } from '@kitr/tailwind'
import { learnNav } from '#app/lib/content'
import { Icon, icons } from '#components/icons'
import { buttonVariants } from '#components/ui/button'

/** What each step leaves you with, shown beside its title. */
const outcomes: Record<string, string> = {
  'create-an-app': 'A running app and a map of the five files that matter',
  'add-a-page': 'A Projects page, linked from every page',
  'load-data': 'Projects served by the server and shown on the page',
  'add-a-form': 'A form that adds projects, checked on both sides',
  'add-sign-in': 'Projects only signed-in people can see or add',
  'ship-it': 'A production build, running the way a host runs it',
}

/**
 * /learn: the tutorial's front door. One promise, the six steps as a numbered path, and one
 * button. Readers who already know React get one quiet way out to the quick start.
 */
export default function LearnIndex() {
  const steps = learnNav.flatMap((g) => g.items).filter((i) => i.slug !== 'index')
  return (
    <main className="container max-w-[880px] pt-12 pb-16 max-phone:pt-8">
      <p className="label mb-3">Tutorial · about 35 minutes</p>
      <h1 className="mb-3 text-[44px] leading-[50px] max-phone:text-[34px] max-phone:leading-10">
        Build your first app
      </h1>
      <p className="lede mb-7 max-w-160">
        In six steps you build <strong>tracker</strong>, a small app where your team signs in, sees
        its projects and adds new ones. Each step adds one thing, shows every file it touches, and
        ends with something you can see.
      </p>
      <div className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Link
          to="/learn/$slug"
          params={{ slug: 'create-an-app' }}
          className={cn(buttonVariants({ variant: 'primary' }), 'gap-2')}
        >
          Start with step 1
          <Icon icon={icons.arrow} size={18} />
        </Link>
        <span className="text-[15px] text-muted-foreground">
          Know React already?{' '}
          <Link to="/docs/$slug" params={{ slug: 'getting-started' }}>
            Read the quick start
          </Link>
        </span>
      </div>
      <ol className="m-0 grid list-none gap-3 p-0">
        {steps.map((step, i) => (
          <li key={step.slug}>
            <Link
              to="/learn/$slug"
              params={{ slug: step.slug }}
              className="group grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-4 rounded-lg border border-border bg-background px-4.5 py-4 text-foreground no-underline transition-[translate,border-color,box-shadow] duration-200 hover:-translate-y-px hover:border-border-strong hover:text-foreground hover:shadow-md max-phone:grid-cols-[32px_minmax(0,1fr)] max-phone:gap-3"
            >
              <span
                className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-muted text-[17px] font-semibold max-phone:size-8 max-phone:text-[15px]"
                aria-hidden
              >
                {i + 1}
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-[17px] leading-6 font-semibold">{step.title}</span>
                <span className="text-[14.5px] leading-[21px] text-muted-foreground">
                  {outcomes[step.slug] ?? step.description}
                </span>
              </span>
              <Icon
                icon={icons.arrow}
                size={18}
                className="text-muted-foreground transition-[translate] duration-150 group-hover:translate-x-0.5 max-phone:hidden"
              />
            </Link>
          </li>
        ))}
      </ol>
      <section className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-8 max-phone:grid-cols-1">
        <div>
          <h2 className="mb-1.5 text-[18px] leading-6">What you need</h2>
          <p className="m-0 text-[15px] leading-6 text-muted-foreground">
            <a href="https://nodejs.org" target="_blank" rel="noreferrer">
              Node.js 22
            </a>{' '}
            or newer and a terminal. No account, database or config: the data lives in memory until
            you add a database.
          </p>
        </div>
        <div>
          <h2 className="mb-1.5 text-[18px] leading-6">If you get stuck</h2>
          <p className="m-0 text-[15px] leading-6 text-muted-foreground">
            Every step shows each file in full, so you can copy it over yours. Each one ends with a
            short checklist to confirm it worked before you move on.
          </p>
        </div>
      </section>
    </main>
  )
}
