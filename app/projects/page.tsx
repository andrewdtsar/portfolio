import { Suspense } from "react"
import type { Metadata } from "next"
import { ProjectsGrid } from "@/components/ProjectsGrid"

export const metadata: Metadata = {
  title: "Projects"
}

export default function ProjectsPage() {
  return (
    <div className="page-shell space-y-10">
      <header className="space-y-4">
        <p className="section-kicker">Projects</p>
        <h1 className="text-4xl font-medium leading-tight text-ink md:text-5xl">
          Recent and completed work
        </h1>
        <p className="max-w-2xl text-base text-slate-600">
          An overview of my finance and coding projects.
          Filter by tag to focus on the type of work you want to see.
        </p>
      </header>

      <Suspense fallback={null}>
        <ProjectsGrid />
      </Suspense>
    </div>
  )
}
