import { getRouteApi } from '@kitr/router'
import { learnNav } from '#app/lib/content'
import { ArticleLayout } from '#components/article-layout'

const route = getRouteApi('/_site/learn/$slug')

/** One step of the tutorial: the step rail beside it, the time it takes above it. */
export default function LessonPage() {
  const page = route.useLoaderData()
  const { slug } = route.useParams()
  const steps = learnNav.flatMap((g) => g.items).filter((i) => i.slug !== 'index')
  const number = steps.findIndex((s) => s.slug === slug) + 1
  const time = page.data.time ? String(page.data.time) : undefined
  return (
    <ArticleLayout
      section="learn"
      nav={learnNav}
      page={page}
      slug={slug}
      label={`Step ${number} of ${steps.length}${time ? ` · ${time}` : ''}`}
    />
  )
}
