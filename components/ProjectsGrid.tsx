"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { projects } from "@/content/projects"

export function ProjectsGrid() {
  const searchParams = useSearchParams()
  const [activeTag, setActiveTag] = useState("All")

  const tags = useMemo(() => {
    const tagSet = new Set<string>()
    projects.forEach((project) => {
      project.tags.forEach((tag) => tagSet.add(tag))
    })
    return ["All", ...Array.from(tagSet).sort()]
  }, [])

  const filtered = useMemo(() => {
    if (activeTag === "All") return projects
    return projects.filter((project) => project.tags.includes(activeTag))
  }, [activeTag])

  useEffect(() => {
    const tagParam = searchParams.get("tag")
    if (!tagParam) return
    const normalized = tagParam.trim().toLowerCase()
    const matched = tags.find((tag) => tag.toLowerCase() === normalized)
    if (matched) {
      setActiveTag(matched)
    }
  }, [searchParams, tags])

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3">
        {tags.map((tag) => {
          const active = tag === activeTag
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`rounded-sm border px-4 py-2 text-base font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${
                active
                  ? "border-accent-500 bg-accent-500 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              {tag}
            </button>
          )
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="card group flex h-full flex-col gap-4 p-6 transition hover:border-accent-500"
          >
            <div className="flex items-center justify-between text-sm font-semibold text-slate-500">
              <span>{project.year}</span>
              <span className="rounded-sm border border-slate-200 px-3 py-1 text-sm text-slate-600">
                {project.status}
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-ink">
                {project.title}
              </h3>
              <p className="text-base text-slate-600">{project.summary}</p>
            </div>
            <p className="text-base font-medium text-accent-500">
              {project.impact}
            </p>
            {project.link ? (
              <p className="text-sm font-semibold text-slate-500">
                Document attached
              </p>
            ) : null}
            <div className="mt-auto flex flex-wrap gap-2 text-sm text-slate-500">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm bg-accent-100 px-3 py-1 text-slate-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
