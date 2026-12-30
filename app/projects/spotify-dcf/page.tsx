import type { Metadata } from "next"
import Link from "next/link"
import { SpotifyModel } from "@/components/SpotifyModel"
import { projects } from "@/content/projects"

export const metadata: Metadata = {
  title: "Spotify DCF Model and Stock Pitch",
  description:
    "Change the assumptions behind a full Spotify valuation and watch the price target and rating move."
}

const project = projects.find((item) => item.slug === "spotify-dcf")!

const findings = [
  {
    title: "Why not buy",
    text: "My $570 target is 8% below the $619.51 share price. Investors should want about 9% a year for owning Spotify."
  },
  {
    title: "Why not sell",
    text: "The DCF on its own gives $620 in 12 months, about the same as today. I expect operating profit to more than double by 2030."
  },
  {
    title: "Where I could be wrong",
    text: "62% of the business value comes from after 2036. One more point on the discount rate cuts today's value from $568 to $493."
  }
]

export default function SpotifyDcfPage() {
  return (
    <div className="page-shell space-y-14">
      <Link
        href="/projects"
        className="text-base font-semibold text-accent-500 hover:text-accent-600"
      >
        Back to projects
      </Link>

      <header className="space-y-5">
        <h1 className="text-4xl font-medium leading-tight text-ink md:text-5xl">
          Spotify DCF Model and Stock Pitch
        </h1>
        <p className="max-w-3xl text-lg text-slate-600">
          Is Spotify worth its share price? I linked three financial statements
          to a ten-year cash flow forecast and compared the answer with ten
          similar companies. My call on December 28, 2026 was HOLD, with a $570
          target.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="/assets/Spotify-DCF-Model.xlsx"
            download
            className="btn-primary"
          >
            Download the Excel model
          </a>
          <a
            href="/assets/Spotify-Stock-Pitch.pptx"
            download
            className="btn-secondary"
          >
            Download the pitch deck
          </a>
          {project.links?.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              {item.label}
            </a>
          ))}
        </div>
      </header>

      <SpotifyModel />

      <section className="space-y-6">
        <h2 className="section-title">My view</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {findings.map((item) => (
            <div key={item.title} className="border-t border-slate-300 pt-4">
              <h3 className="text-xl font-medium text-ink">{item.title}</h3>
              <p className="mt-2 text-base text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="max-w-3xl text-sm text-slate-500">
        Student project for learning, not investment advice. Prices are from
        December 28, 2026 and do not update. Built with help from Claude (AI).
      </p>
    </div>
  )
}
