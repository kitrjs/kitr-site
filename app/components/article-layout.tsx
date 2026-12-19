import {
  ArrowDataTransferHorizontalIcon,
  Book02Icon,
  Idea01Icon,
  Layers01Icon,
  PuzzleIcon,
  Rocket01Icon,
  SmartPhone01Icon,
  TestTube01Icon,
} from '@hugeicons/core-free-icons'
import { useActiveHeading } from '@kitr/content/react'
import { Link } from '@kitr/router'
import { cn } from '@kitr/tailwind'
import type { ReactNode } from 'react'
import type { Page } from '#app/lib/content'
import { DocBody } from './doc-body'
import {
  Reveal,
  SectionList,
  Sidebar,
  SidebarFoot,
  SidebarGroup,
  SidebarPage,
  sidebarBack,
  sidebarLink,
} from './docs-nav'
import { DocsMain, DocsShell, PageHead, Pager, pagerLink } from './docs-page'
import { Icon, type IconSvgElement, icons } from './icons'

/**
 * Each docs and guides group gets a tile like a package's: a colour from the package palette and
 * an icon, so a handbook page, a guide and a package page share one header and one sidebar.
 */
const groupTiles: Record<string, { icon: IconSvgElement; color: string }> = {
  'Build your first app': { icon: Rocket01Icon, color: '#38BDF8' },
  Start: { icon: Rocket01Icon, color: '#38BDF8' },
  Build: { icon: Layers01Icon, color: '#34D399' },
  Ship: { icon: SmartPhone01Icon, color: '#2DD4BF' },
  Understand: { icon: Idea01Icon, color: '#FACC15' },
  'Extend kitr': { icon: PuzzleIcon, color: '#A78BFA' },
  'Start here': { icon: Rocket01Icon, color: '#38BDF8' },
  Concepts: { icon: Idea01Icon, color: '#FACC15' },
  Extend: { icon: PuzzleIcon, color: '#A78BFA' },
  Reference: { icon: Book02Icon, color: '#94A3B8' },
  'Build an app': { icon: Layers01Icon, color: '#34D399' },
  'Organise, test and deploy': { icon: TestTube01Icon, color: '#FB923C' },
  'Ship to phones and desktops': { icon: SmartPhone01Icon, color: '#2DD4BF' },
  'Extend and migrate': { icon: ArrowDataTransferHorizontalIcon, color: '#F472B6' },
}
const fallbackTile = { icon: Book02Icon, color: '#94A3B8' }

export function GroupTile({
  group,
  size = 44,
  className,
}: {
  group: string
  size?: number
  className?: string
}) {
  const tile = groupTiles[group] ?? fallbackTile
  return (
    <span
      className={cn('inline-flex flex-none items-center justify-center rounded-[34%]', className)}
      style={{ width: size, height: size, background: tile.color }}
    >
      <Icon icon={tile.icon} size={Math.round(size * 0.55)} stroke="#0B121C" strokeWidth={1.6} />
    </span>
  )
}

type Section = 'docs' | 'guides' | 'learn'
type NavGroup = { title: string; items: Array<{ slug: string; title: string }> }

const homes = {
  docs: { to: '/docs', back: 'All docs', label: 'Docs', name: 'docs' },
  guides: { to: '/guides', back: 'All guides', label: 'Guides', name: 'guides' },
  learn: { to: '/learn', back: 'Tutorial overview', label: 'Learn', name: 'learn' },
} as const

const routeOf = { docs: '/docs/$slug', guides: '/guides/$slug', learn: '/learn/$slug' } as const

/**
 * A handbook page or a guide, laid out like a package page: the sidebar is the outline (back to
 * the index, every page by group, the sections of the one you are on, edit links), and the page
 * opens with its group's tile, label and title.
 */
export function ArticleLayout({
  section,
  nav,
  page,
  slug,
  label,
  meta,
}: {
  section: Section
  nav: NavGroup[]
  page: Page
  slug: string
  /** The small caps line above the title. */
  label: string
  /** Under the lede: a guide's time and packages. */
  meta?: ReactNode
}) {
  const home = homes[section]
  const active = useActiveHeading(page.toc, 140)
  const learn = section === 'learn'
  // The tutorial's introduction is /learn itself, not a step.
  const flat = nav.flatMap((g) => g.items).filter((i) => !(learn && i.slug === 'index'))
  const index = flat.findIndex((i) => i.slug === slug)
  const prev = flat[index - 1]
  const next = flat[index + 1]
  const group = page.section
  const to = routeOf[section]
  return (
    <DocsShell>
      <Sidebar
        label={home.label}
        where={
          <>
            <span className="font-mono">{home.name}</span>
            <span className="ml-1.5 font-medium text-muted-foreground">{page.title}</span>
          </>
        }
        active={active}
      >
        <Link to={home.to} className={sidebarBack} activeOptions={{ exact: true }}>
          <Icon icon={icons.back} size={16} />
          {home.back}
        </Link>
        {learn && (
          <SidebarGroup title="Build your first app">
            <ol className="m-0 flex list-none flex-col gap-0.5 p-0">
              {flat.map((item, i) => (
                <li key={item.slug}>
                  <Link
                    to={to}
                    params={{ slug: item.slug }}
                    className={cn(sidebarLink, 'flex items-center gap-2.5')}
                    aria-current={item.slug === slug ? 'page' : undefined}
                  >
                    <span
                      className={cn(
                        'inline-flex size-6 flex-none items-center justify-center rounded-full border text-[12px] font-semibold',
                        i < index
                          ? 'border-primary bg-primary text-primary-foreground'
                          : i === index
                            ? 'border-primary text-link'
                            : 'border-border text-muted-foreground',
                      )}
                      aria-hidden
                    >
                      {i < index ? '✓' : i + 1}
                    </span>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ol>
          </SidebarGroup>
        )}
        {!learn &&
          nav.map((g) => (
            <SidebarGroup key={g.title} title={g.title}>
              {g.items.map((item) => (
                <SidebarPage key={item.slug}>
                  <Link
                    to={to}
                    params={{ slug: item.slug }}
                    className={sidebarLink}
                    aria-current={item.slug === slug ? 'page' : undefined}
                  >
                    {item.title}
                  </Link>
                  <Reveal open={item.slug === slug}>
                    <SectionList toc={page.toc} active={active} />
                  </Reveal>
                </SidebarPage>
              ))}
            </SidebarGroup>
          ))}
        <SidebarFoot page={page} />
      </Sidebar>
      <DocsMain>
        <PageHead tile={(className) => <GroupTile group={group} className={className} />}>
          <span className="label">{label}</span>
          <h1 className="text-[32px] leading-[38px] font-bold tracking-[-0.01em] max-phone:text-[28px] max-phone:leading-[34px]">
            {page.title}
          </h1>
        </PageHead>
        {page.description && (
          <p className="lede mb-6 max-phone:text-[18px] max-phone:leading-7">{page.description}</p>
        )}
        {meta}
        <DocBody page={page} />
        <Pager>
          {prev ? (
            <Link to={to} params={{ slug: prev.slug }} className={pagerLink(false)}>
              <span className="label">{learn ? 'Previous step' : 'Previous'}</span>
              {prev.title}
            </Link>
          ) : learn ? (
            <Link to="/learn" className={pagerLink(false)}>
              <span className="label">Overview</span>
              Build your first app
            </Link>
          ) : (
            <span />
          )}
          {!next && learn && (
            <Link to="/docs" className={pagerLink(true)}>
              <span className="label">You are done</span>
              Explore the docs
            </Link>
          )}
          {next && (
            <Link to={to} params={{ slug: next.slug }} className={pagerLink(true)}>
              <span className="label">{learn ? `Step ${index + 2}` : 'Next'}</span>
              {next.title}
            </Link>
          )}
        </Pager>
      </DocsMain>
    </DocsShell>
  )
}
