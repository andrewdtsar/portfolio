import Link from "next/link"
import { site } from "@/content/site"

const facts = [
  { label: "Education", value: "SDSU - Economics (Quant) & Finance" },
  {
    label: "Focus",
    value: "Tech-enabled finance: modeling, analytics, and software projects"
  },
  { label: "Tooling", value: "Python / SQL / R / Stata / Excel" },
  { label: "Location", value: site.location }
]

const results = [
  { figure: "612,055", label: "finished loans studied" },
  {
    figure: "27%",
    label: "lower default losses in 2015 loans, by declining the riskiest 13%"
  },
  { figure: "0.678", label: "AUC, against 0.679 for LendingClub's own grades" }
]

const pitch = [
  { figure: "HOLD", label: "my rating, December 28, 2026" },
  { figure: "$570", label: "12-month price target" },
  { figure: "$620", label: "share price that day" }
]

const building = [
  "Trading Strategy Backtester in Python",
  "Securities Industry Essentials (SIE) exam prep",
  "Bloomberg Market Concepts (BMC)"
]

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl gap-14 px-6 pb-20 pt-16 md:pb-28 md:pt-24 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
        <div>
          <h1 className="text-5xl font-medium leading-[1.05] text-ink md:text-7xl">
            {site.name}
          </h1>
          <p className="mt-8 max-w-2xl font-display text-2xl leading-snug text-slate-700">
            Economics (Quant) & Finance student at SDSU building data-driven
            financial models and analytics tools.
          </p>
          <p className="mt-5 max-w-xl text-lg text-slate-600">
            Focused on Python/SQL workflows, econometrics, and portfolio/risk
            analysis.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/projects" className="btn-primary">
              View projects
            </Link>
            <Link href="/resume" className="btn-secondary">
              Resume
            </Link>
          </div>
        </div>
        <dl className="self-end border-t border-slate-300">
          {facts.map((fact) => (
            <div key={fact.label} className="border-b border-slate-200 py-4">
              <dt className="text-base text-accent-500">{fact.label}</dt>
              <dd className="mt-1 text-base text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-espresso">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-base text-sand">Featured project</p>
              <h2 className="mt-3 text-4xl font-medium text-white md:text-5xl">
                Credit Risk Model
              </h2>
            </div>
            <div>
              <p className="text-lg text-white">
                Predicts which borrowers will stop paying, what that costs, and
                who a lender should approve.
              </p>
              <p className="mt-3 text-base text-sand">
                Python / Pandas / scikit-learn / Excel
              </p>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-base font-semibold">
                {[
                  { label: "Case study", href: "/projects/credit-risk-model" },
                  {
                    label: "Live app",
                    href: "https://andrewdtsar.github.io/Credit-Risk-Model/"
                  },
                  {
                    label: "Code",
                    href: "https://github.com/andrewdtsar/Credit-Risk-Model"
                  }
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-white underline decoration-sand underline-offset-4 hover:text-sand"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <dl className="mt-14 grid gap-8 border-t border-white/25 pt-10 sm:grid-cols-3">
            {results.map((item) => (
              <div key={item.figure} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 max-w-[16rem] text-base text-sand">
                  {item.label}
                </dt>
                <dd className="font-display text-5xl text-white">
                  {item.figure}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-6 pt-20 md:pt-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-base text-accent-500">Valuation project</p>
          <h2 className="mt-3 text-4xl font-medium md:text-5xl">
            Spotify DCF Model
          </h2>
          <p className="mt-6">
            <Link href="/projects/spotify-dcf" className="btn-primary">
              Try the live model
            </Link>
          </p>
        </div>
        <div>
          <p className="text-lg text-slate-600">
            Works out what one Spotify share is worth. Change the growth, margin
            or share price and watch the rating move between buy, hold and sell.
          </p>
          <p className="mt-3 text-base text-slate-500">Excel / PowerPoint</p>
          <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-slate-300 pt-6">
            {pitch.map((item) => (
              <div key={item.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-base text-slate-600">{item.label}</dt>
                <dd className="font-display text-3xl text-ink">{item.figure}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-14 px-6 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-base text-accent-500">Python project</p>
          <h2 className="mt-3 text-3xl font-medium">Trading Strategy Backtester</h2>
          <p className="mt-4 text-lg text-slate-600">
            Tests trading strategies on historical prices and compares them side
            by side.
          </p>
          <p className="mt-3 text-base text-slate-500">
            Python / Pandas / NumPy / scikit-learn
          </p>
          <p className="mt-6">
            <Link
              href="/projects/algorithmic-trading-backtester"
              className="text-link"
            >
              Case study
            </Link>
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-medium">Currently in progress</h2>
          <ul className="mt-6 border-t border-slate-300">
            {building.map((item) => (
              <li
                key={item}
                className="border-b border-slate-200 py-4 text-lg text-slate-700"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
