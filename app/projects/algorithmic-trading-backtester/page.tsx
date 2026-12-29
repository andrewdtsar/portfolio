import type { Metadata } from "next"
import Link from "next/link"
import { projects } from "@/content/projects"

export const metadata: Metadata = {
  title: "Trading Strategy Backtester",
  description:
    "A Python backtester, still in progress, that tests trading strategies on historical stock prices."
}

const strategies = [
  {
    name: "Trend and momentum",
    text: "Moving average crossover, rate of change, and MACD rules that follow recent price direction."
  },
  {
    name: "Mean reversion",
    text: "Z-score, RSI, and Bollinger Band rules that look for prices to return to normal."
  },
  {
    name: "Machine learning signals",
    text: "Optional scikit-learn models that estimate the chance the next move is up."
  }
]

export default function AlgorithmicTradingBacktesterPage() {
  const project = projects.find(
    (item) => item.slug === "algorithmic-trading-backtester"
  )

  return (
    <div className="page-shell space-y-12">
      <Link
        href="/projects"
        className="text-base font-semibold text-accent-500 hover:text-accent-600"
      >
        Back to projects
      </Link>

      <header className="space-y-4">
        <p className="section-kicker">{project?.year}</p>
        <h1 className="text-4xl font-medium leading-tight text-ink md:text-5xl">
          Trading Strategy Backtester
        </h1>
        <p className="max-w-3xl text-base text-slate-600">
          A backtester I am building from scratch in Python. It runs trading
          strategies on historical prices to see how they would have performed,
          for one stock or a portfolio.
        </p>
        <div className="flex flex-wrap gap-2 text-sm text-slate-500">
          <span className="rounded-sm border border-slate-200 px-3 py-1">
            {project?.status}
          </span>
          {project?.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm bg-accent-100 px-3 py-1 text-accent-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <section className="space-y-6">
        <h2 className="section-title">Strategies so far</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {strategies.map((strategy) => (
            <div key={strategy.name} className="card space-y-2 p-5">
              <h3 className="text-lg font-semibold text-ink">{strategy.name}</h3>
              <p className="text-base text-slate-600">{strategy.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="section-title">What works today</h2>
          <div className="card p-6 text-base text-slate-600">
            <ul className="list-disc space-y-2 pl-5">
              <li>Tests strategies across 10 large-cap tech stocks</li>
              <li>Sizes positions and applies stop-loss and take-profit rules</li>
              <li>Tracks returns and drawdowns</li>
              <li>Exports results to CSV for further analysis</li>
            </ul>
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="section-title">Status</h2>
          <div className="card p-6 text-base text-slate-600">
            <p>
              This project is still in progress. I will add results here once
              it is finished.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
