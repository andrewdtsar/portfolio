import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { projects } from "@/content/projects"

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const reservedSlugs = new Set([
    "algorithmic-trading-backtester",
    "spotify-dcf"
  ])
  return projects
    .filter((project) => !reservedSlugs.has(project.slug))
    .map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) return { title: "Project" }
  return {
    title: project.title,
    description: project.summary
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="page-shell space-y-8">
      <Link
        href="/projects"
        className="text-base font-semibold text-accent-500 hover:text-accent-600"
      >
        Back to projects
      </Link>

      <header className="space-y-4">
        <p className="section-kicker">{project.year}</p>
        <h1 className="text-4xl font-medium leading-tight text-ink md:text-5xl">
          {project.title}
        </h1>
        <div className="flex flex-wrap gap-3 text-sm text-slate-500">
          <span className="rounded-sm border border-slate-200 px-3 py-1">
            {project.status}
          </span>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm bg-accent-100 px-3 py-1 text-accent-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-[1.4fr_0.6fr]">
        <div className="card space-y-4 p-6">
          <h2 className="text-xl font-semibold text-ink">Overview</h2>
          <p className="text-base text-slate-600">{project.details}</p>
          <p className="text-base font-semibold text-accent-500">
            {project.impact}
          </p>
          {project.link ? (
            <a
              href={project.link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center rounded-sm border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
            >
              {project.link.label}
            </a>
          ) : null}
          {project.links ? (
            <div className="flex flex-wrap gap-3">
              {project.links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center rounded-sm border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
                >
                  {item.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
        <div className="card space-y-4 p-6">
          <h2 className="text-xl font-semibold text-ink">Highlights</h2>
          <ul className="list-disc space-y-2 pl-5 text-base text-slate-600">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
