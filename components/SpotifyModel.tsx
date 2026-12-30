"use client"

import { useMemo, useState, type CSSProperties } from "react"
import data from "@/content/spotify-model.json"
import {
  columnLetters,
  formatValue,
  Workbook,
  type CellStyle,
  type Sheet,
  type WorkbookData
} from "@/lib/workbook"

const scenarios = [
  { id: 1, name: "Bear", column: "C" },
  { id: 2, name: "Base", column: "D" },
  { id: 3, name: "Bull", column: "E" }
]

type Slider = {
  label: string
  note: string
  cell: string
  min: number
  max: number
  step: number
  format: string
}

const slidersFor = (column: string): Slider[] => [
  {
    label: "Share price",
    note: "What the market charges today",
    cell: "Assumptions!C8",
    min: 300,
    max: 900,
    step: 1,
    format: "$#,##0.00"
  },
  {
    label: "Revenue growth in 2036",
    note: "Growth slides to this from the 2031 rate",
    cell: `Assumptions!${column}81`,
    min: 0,
    max: 0.12,
    step: 0.0025,
    format: "0.0%"
  },
  {
    label: "Operating margin in 2036",
    note: "Profit kept from each euro of revenue",
    cell: `Assumptions!${column}82`,
    min: 0.1,
    max: 0.4,
    step: 0.005,
    format: "0.0%"
  },
  {
    label: "Growth forever after 2036",
    note: "Has to stay close to economic growth",
    cell: "Assumptions!C26",
    min: 0,
    max: 0.045,
    step: 0.0025,
    format: "0.0%"
  },
  {
    label: "Extra return for owning stocks",
    note: "Raises or lowers the discount rate",
    cell: "WACC!C15",
    min: 0.03,
    max: 0.07,
    step: 0.001,
    format: "0.0%"
  }
]

const isPercent = (format: string) => format.includes("%")

/** What the number looks like while someone is typing it. */
const toDraft = (value: number, format: string) =>
  String(Number((isPercent(format) ? value * 100 : value).toPrecision(10)))

const fromDraft = (draft: string, format: string) => {
  const cleaned = draft.replace(/[$,%\s]/g, "")
  if (cleaned === "") return null
  const value = Number(cleaned)
  if (!Number.isFinite(value)) return null
  return isPercent(format) ? Number((value / 100).toPrecision(12)) : value
}

type InputCellProps = {
  label: string
  value: number
  format: string
  changed: boolean
  onChange: (value: number) => void
}

function InputCell({ label, value, format, changed, onChange }: InputCellProps) {
  const [draft, setDraft] = useState<string | null>(null)

  const finish = (save: boolean) => {
    if (save && draft !== null) {
      const next = fromDraft(draft, format)
      if (next !== null && next !== value) onChange(next)
    }
    setDraft(null)
  }

  return (
    <input
      aria-label={label}
      type="text"
      inputMode="decimal"
      value={draft ?? formatValue(value, format)}
      onFocus={(event) => {
        const input = event.currentTarget
        setDraft(toDraft(value, format))
        requestAnimationFrame(() => input.select())
      }}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={() => finish(true)}
      onKeyDown={(event) => {
        if (event.key === "Enter") event.currentTarget.blur()
        if (event.key === "Escape") finish(false)
      }}
      className={`w-full min-w-0 bg-transparent px-2 py-1.5 text-right tabular-nums text-[#1d4ea0] outline-none focus:bg-white focus:ring-2 focus:ring-inset focus:ring-accent-500 ${
        changed ? "font-bold" : ""
      }`}
    />
  )
}

const fills: Record<string, string> = {
  h: "bg-espresso text-white",
  h2: "bg-accent-500 text-white",
  t: "bg-accent-100",
  in: "bg-[#fbf0c9]",
  g: "bg-[#dfe9d5]",
  r: "bg-[#f2d9d0]"
}

const cellClass = ([, bold, italic, fill, , muted]: CellStyle) =>
  [
    fills[fill] ?? "",
    bold ? "font-semibold" : "",
    italic ? "italic" : "",
    muted && fill !== "h" && fill !== "h2" ? "text-slate-500" : ""
  ].join(" ")

type SheetGridProps = {
  sheet: Sheet
  book: Workbook
  onChange: (id: string, value: number) => void
}

function SheetGrid({ sheet, book, onChange }: SheetGridProps) {
  const lastColumn = sheet.cols.length
  const columns = sheet.cols.map((_, index) => index + 1).slice(1)
  const price = book.number("Assumptions!C8")

  const rows = []
  for (let row = 5; row <= sheet.rows; row++) {
    const cells = []
    for (let column = 2; column <= lastColumn; column++) {
      const ref = `${columnLetters(column)}${row}`
      const cell = sheet.cells[ref]
      const id = `${sheet.name}!${ref}`
      const style = book.data.styles[cell?.s ?? 0]
      const [format, , , fill, align] = style
      const sticky = column === 2 ? "sm:sticky sm:left-10 sm:z-10" : ""

      if (!cell || cell.v === undefined) {
        cells.push(<td key={ref} className={cell ? cellClass(style) : ""} />)
        continue
      }

      const value = book.get(id)

      if (fill === "in" && !cell.f && typeof cell.v === "number") {
        cells.push(
          <td key={ref} className="border border-slate-200 bg-[#fbf0c9] p-0">
            <InputCell
              label={`${sheet.name}, cell ${ref}`}
              value={value as number}
              format={format}
              changed={book.isChanged(id)}
              onChange={(next) => onChange(id, next)}
            />
          </td>
        )
        continue
      }

      // Like Excel, long text runs over the empty cells to its right.
      let span = 1
      if (typeof value === "string" && align !== "right" && align !== "center") {
        while (column + span <= lastColumn) {
          const beside = sheet.cells[`${columnLetters(column + span)}${row}`]
          if (beside && (beside.v !== undefined || beside.s !== cell.s)) break
          span++
        }
      }

      // Yellow is only for cells people can type in.
      let tint = fill === "in" ? "font-semibold" : cellClass(style)
      if (sheet.name === "Sensitivity" && typeof value === "number") {
        const inTable =
          column >= 3 &&
          column <= 7 &&
          ((row >= 8 && row <= 14) || (row >= 20 && row <= 24))
        if (inTable) tint = value >= price ? fills.g : fills.r
      }
      if (value === "OK" || value === "ALL OK") tint = `${fills.g} font-semibold`
      if (value === "CHECK") tint = `${fills.r} font-semibold`

      const side =
        align === "center"
          ? "text-center"
          : typeof value === "number" || align === "right"
            ? "text-right tabular-nums"
            : "text-left"

      cells.push(
        <td
          key={ref}
          colSpan={span}
          className={`px-2 py-1.5 ${side} ${tint} ${sticky} ${
            sticky && !fill ? "bg-white" : ""
          }`}
        >
          {formatValue(value, format)}
        </td>
      )
      column += span - 1
    }
    rows.push(
      <tr key={row}>
        <th
          scope="row"
          className="w-10 bg-slate-100 px-1 text-center text-xs font-normal text-slate-500 sm:sticky sm:left-0 sm:z-10"
        >
          {row}
        </th>
        {cells}
      </tr>
    )
  }

  const widths = columns.map((column) =>
    Math.min(Math.round(sheet.cols[column - 1] * 7.6), 460)
  )

  return (
    <div
      className="max-h-[36rem] overflow-auto border border-slate-200 bg-white"
      tabIndex={0}
      role="region"
      aria-label={`${sheet.name} tab`}
    >
      <table
        className="table-fixed border-collapse text-sm text-ink [--label:170px] sm:[--label:var(--label-wide)]"
        style={
          {
            "--label-wide": `${widths[0]}px`,
            width: `calc(var(--label) + ${40 + widths.slice(1).reduce((sum, width) => sum + width, 0)}px)`
          } as CSSProperties
        }
      >
        <colgroup>
          <col style={{ width: 40 }} />
          {widths.map((width, index) => (
            <col key={index} style={{ width: index ? width : "var(--label)" }} />
          ))}
        </colgroup>
        <thead>
          <tr className="text-xs text-slate-500">
            <th className="sticky top-0 z-20 bg-slate-100 py-1 sm:left-0 sm:z-30" />
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className={`sticky top-0 bg-slate-100 py-1 font-normal ${
                  column === 2 ? "z-20 sm:left-10 sm:z-30" : "z-20"
                }`}
              >
                {columnLetters(column)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  )
}

const dollars = (value: number) => formatValue(value, "$#,##0")

function PriceScale({
  price,
  buy,
  sell,
  target
}: {
  price: number
  buy: number
  sell: number
  target: number
}) {
  const low = Math.min(price, buy, target) * 0.85
  const high = Math.max(price, sell, target) * 1.12
  const place = (value: number) => ((value - low) / (high - low)) * 100
  const zones = [
    { name: "Buy", from: low, to: buy, tone: "bg-[#6f8b5b]" },
    { name: "Hold", from: buy, to: sell, tone: "bg-sand" },
    { name: "Sell", from: sell, to: high, tone: "bg-[#b4573f]" }
  ]
  const priceAt = place(price)

  return (
    <div
      role="img"
      aria-label={`Buy at ${dollars(buy)} or below, sell at ${dollars(sell)} or above. The share price is ${dollars(price)}.`}
    >
      <div className="relative h-7 text-sm text-white">
        <span
          className="absolute whitespace-nowrap font-semibold"
          style={{
            left: `${priceAt}%`,
            transform: `translateX(-${Math.min(Math.max(priceAt, 0), 100)}%)`
          }}
        >
          Share price {dollars(price)}
        </span>
      </div>
      <div className="relative">
        <div className="flex h-3 gap-0.5">
          {zones.map((zone) => (
            <div
              key={zone.name}
              className={zone.tone}
              style={{ width: `${place(zone.to) - place(zone.from)}%` }}
            />
          ))}
        </div>
        <div
          className="absolute -top-1.5 h-6 w-1 -translate-x-1/2 bg-white"
          style={{ left: `${priceAt}%` }}
        />
      </div>
      <div className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm text-sand">
        <span>Buy at {dollars(buy)} or below</span>
        <span className="hidden sm:inline">Hold in between</span>
        <span>Sell at {dollars(sell)} or above</span>
      </div>
    </div>
  )
}

export function SpotifyModel() {
  const book = useMemo(() => new Workbook(data as unknown as WorkbookData), [])
  const [, setVersion] = useState(0)
  const [tab, setTab] = useState("Assumptions")

  const change = (id: string, value: number) => {
    if (id === "Summary!C7" && ![1, 2, 3].includes(value)) return
    book.set(id, value)
    setVersion((version) => version + 1)
  }

  const reset = () => {
    book.reset()
    setVersion((version) => version + 1)
  }

  const running = book.number("Summary!C7")
  const scenario = scenarios.find((item) => item.id === running) ?? scenarios[1]
  const rate = book.number("WACC!C25")
  const forever = book.number("Assumptions!C26")
  const target = book.number("Summary!C18")
  const price = book.number("Assumptions!C8")
  const buy = book.number("Summary!C10")
  const sell = book.number("Summary!C11")
  const works =
    [target, price, buy, sell].every((value) => Number.isFinite(value) && value > 0) &&
    rate > forever
  const sheet = book.data.sheets.find((item) => item.name === tab)!

  const answers = [
    { label: "12-month price target", value: dollars(target) },
    {
      label: "Expected 12-month return",
      value: formatValue(book.get("Summary!C19"), "+0.0%;-0.0%")
    },
    { label: "DCF value today", value: dollars(book.number("DCF!C38")) },
    { label: "Discount rate", value: formatValue(rate, "0.0%") }
  ]

  return (
    <div className="space-y-14">
      <section aria-labelledby="try-it" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="try-it" className="section-title">
              Try your own numbers
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600">
              Move a slider or pick a scenario and the rating updates. Your
              changes stay in your browser and disappear when you reload.
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            disabled={book.changes === 0}
            className="btn-secondary !px-4 !py-2 disabled:cursor-default disabled:opacity-40"
          >
            Reset to my numbers
          </button>
        </div>

        <div className="grid lg:grid-cols-2">
          <div className="space-y-6 border border-slate-200 bg-white p-6">
            <div
              role="group"
              aria-label="Scenario"
              className="grid grid-cols-3 border border-slate-300"
            >
              {scenarios.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === scenario.id}
                  onClick={() => change("Summary!C7", item.id)}
                  className={`px-3 py-2 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-500 ${
                    item.id === scenario.id
                      ? "bg-accent-500 text-white"
                      : "text-slate-600 hover:bg-accent-100"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
            {slidersFor(scenario.column).map((slider) => {
              const value = book.number(slider.cell)
              return (
                <div key={slider.label}>
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor={slider.cell}
                      className="text-base font-semibold text-ink"
                    >
                      {slider.label}
                    </label>
                    <div className="w-24 shrink-0 border border-slate-200 bg-[#fbf0c9]">
                      <InputCell
                        label={`${slider.label}, exact number`}
                        value={value}
                        format={slider.format}
                        changed={book.isChanged(slider.cell)}
                        onChange={(next) => change(slider.cell, next)}
                      />
                    </div>
                  </div>
                  <input
                    id={slider.cell}
                    type="range"
                    min={slider.min}
                    max={slider.max}
                    step={slider.step}
                    value={value}
                    aria-valuetext={formatValue(value, slider.format)}
                    onChange={(event) =>
                      change(slider.cell, Number(event.target.value))
                    }
                    className="mt-2 w-full accent-accent-500"
                  />
                  <p className="text-sm text-slate-500">{slider.note}</p>
                </div>
              )
            })}
          </div>

          <div className="flex flex-col gap-10 bg-espresso p-6 md:p-8">
            {works ? (
              <>
                <div aria-live="polite">
                  <p className="text-base text-sand">Rating</p>
                  <p className="mt-1 font-display text-7xl font-medium text-white">
                    {book.get("Summary!H6")}
                  </p>
                </div>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-7">
                  {answers.map((item) => (
                    <div key={item.label}>
                      <dt className="text-base text-sand">{item.label}</dt>
                      <dd className="mt-1 font-display text-3xl tabular-nums text-white">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="border-t border-white/25 pt-6">
                  <p className="text-base text-sand">DCF value in 12 months</p>
                  <dl className="mt-3 grid grid-cols-3 gap-6">
                    {scenarios.map((item) => (
                      <div key={item.id}>
                        <dt className="text-base text-sand">{item.name} case</dt>
                        <dd className="mt-1 font-display text-2xl tabular-nums text-white">
                          {dollars(book.number(`Scenarios!${item.column}12`))}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="mt-auto">
                  <PriceScale price={price} buy={buy} sell={sell} target={target} />
                </div>
              </>
            ) : (
              <p className="text-lg text-white">
                These numbers do not give a usable value. Growth forever has to
                stay below the discount rate, and prices and share counts have
                to be above zero. Change them or reset to my numbers.
              </p>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="full-model" className="space-y-6">
        <div>
          <h2 id="full-model" className="section-title">
            Open the full spreadsheet
          </h2>
          <p className="mt-2 max-w-2xl text-base text-slate-600">
            Type in any yellow cell and every tab recalculates, just like the
            Excel file. Percent cells take plain numbers, so type 24 for 24%.
          </p>
        </div>
        <div>
          <div
            role="tablist"
            aria-label="Spreadsheet tabs"
            className="flex gap-1 overflow-x-auto pb-px"
          >
            {book.data.sheets.map((item) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={item.name === tab}
                onClick={() => setTab(item.name)}
                className={`whitespace-nowrap border border-b-0 px-3 py-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-500 ${
                  item.name === tab
                    ? "border-espresso bg-espresso text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-accent-100"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <SheetGrid key={tab} sheet={sheet} book={book} onChange={change} />
        </div>
        <p className="max-w-3xl text-sm text-slate-500">
          The Excel file has three more tabs: the 1,000-run Monte Carlo test,
          the weekly prices behind the 1.24 beta, and a guide with every source.
          The beta stays fixed on this page.
        </p>
      </section>
    </div>
  )
}
