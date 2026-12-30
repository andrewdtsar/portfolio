export type ProjectStatus = "Completed" | "In Progress"

export type Project = {
  slug: string
  title: string
  year: string
  status: ProjectStatus
  tags: string[]
  tools?: string[]
  summary: string
  impact: string
  details: string
  highlights: string[]
  links?: {
    label: string
    href: string
  }[]
  link?: {
    label: string
    href: string
  }
}

export const projects: Project[] = [
  {
    slug: "credit-risk-model",
    title: "Credit Risk Model",
    year: "2026",
    status: "Completed",
    tags: ["Finance", "Quant", "Python", "Machine Learning", "Risk", "Data"],
    tools: ["Python", "Pandas", "scikit-learn", "Excel", "FRED data", "Claude"],
    summary:
      "Predicts which borrowers will stop paying, what that costs, and who a lender should approve.",
    impact:
      "Turning down the riskiest 13% of 2015 loans would have cut default losses 27%, from $274M to $199M.",
    details:
      "I wanted to build something that uses what I study in economics and finance. This model uses only what a lender knows on the day someone applies. It learned from 2013 loans, was tuned on 2014 loans, and was tested once on 283,026 loans from 2015 that it had never seen. I built it with Claude as a coding assistant.",
    highlights: [
      "Cleaned 2.26 million LendingClub records down to 612,055 finished three-year loans",
      "Tied LendingClub's own risk grades (0.678 vs. 0.679 AUC) without using their grades or interest rates",
      "Stress-tested the 2015 loans against a 2008-style recession using Federal Reserve data",
      "Published a web app where anyone can change a borrower and see the decision"
    ],
    links: [
      { label: "Try the live app", href: "https://andrewdtsar.github.io/Credit-Risk-Model/" },
      { label: "View the code", href: "https://github.com/andrewdtsar/Credit-Risk-Model" }
    ]
  },
  {
    slug: "spotify-dcf",
    title: "Spotify DCF Model and Stock Pitch",
    year: "2026",
    status: "Completed",
    tags: ["Finance", "Valuation", "Excel"],
    tools: ["Excel", "PowerPoint", "Claude"],
    summary:
      "Works out what one Spotify share is worth, with a live model where you can change the numbers.",
    impact: "HOLD, with a 12-month target of $570 against a $619.51 share price.",
    details:
      "Three linked financial statements feed a ten-year cash flow forecast, checked against ten similar companies.",
    highlights: [
      "Three linked statements, a ten-year DCF and ten comparable companies",
      "Bear, base and bull cases, sensitivity tables and 1,000 simulated futures"
    ],
    links: [
      { label: "View on GitHub", href: "https://github.com/andrewdtsar/Spotify-DCF" }
    ]
  },
  {
    slug: "algorithmic-trading-backtester",
    title: "Trading Strategy Backtester",
    year: "2026",
    status: "In Progress",
    tags: ["Quant", "Finance", "Python", "Machine Learning", "Backtesting", "Risk", "Data"],
    tools: ["Python", "Pandas", "NumPy", "scikit-learn", "yfinance", "Matplotlib"],
    summary:
      "A Python backtester that tests trading strategies on historical stock prices.",
    impact: "Compares strategies side by side across 10 large-cap tech stocks.",
    details:
      "Built from scratch in Python with single-asset and portfolio modes. Still in progress.",
    highlights: [
      "Momentum, mean reversion, and optional machine learning strategies",
      "Position sizing, stop-loss, and take-profit rules",
      "Tracks returns and drawdowns and exports results to CSV"
    ]
  },
  {
    slug: "cs50-foundations",
    title: "CS50: Introduction to Computer Science",
    year: "2023",
    status: "Completed",
    tags: ["Coding"],
    summary: "Harvard's introductory computer science course, taken on edX.",
    impact: "Completed in November 2023.",
    details:
      "Programming coursework focused on problem-solving, debugging, and core computing concepts.",
    highlights: ["Problem-solving", "Debugging", "Core computing concepts"]
  }
]
