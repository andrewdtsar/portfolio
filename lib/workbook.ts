// A small spreadsheet engine. It runs the formulas exported from
// "Spotify DCF Model.xlsx", so the page and the Excel file give the same answers.

export type Cell = { v?: number | string; f?: string; s: number }
export type CellStyle = [
  format: string,
  bold: number,
  italic: number,
  fill: string,
  align: string,
  muted: number
]
export type Sheet = {
  name: string
  cols: number[]
  rows: number
  cells: Record<string, Cell>
}
export type WorkbookData = { styles: CellStyle[]; sheets: Sheet[] }

type Scalar = number | string | boolean
type Matrix = Scalar[][]
type Value = Scalar | Matrix
type Node = () => Value

const isMatrix = (value: Value): value is Matrix => Array.isArray(value)

const toNumber = (value: Scalar): number => {
  if (typeof value === "number") return value
  if (typeof value === "boolean") return value ? 1 : 0
  return value === "" ? 0 : Number(value)
}

const scalar = (value: Value): Scalar => (isMatrix(value) ? value[0][0] : value)
const num = (value: Value) => toNumber(scalar(value))

const zip = (a: Value, b: Value, op: (x: Scalar, y: Scalar) => Scalar): Value => {
  if (!isMatrix(a) && !isMatrix(b)) return op(a, b)
  const shape = isMatrix(a) ? a : (b as Matrix)
  return shape.map((row, r) =>
    row.map((_, c) =>
      op(isMatrix(a) ? a[r][c] : a, isMatrix(b) ? b[r][c] : b)
    )
  )
}

const numbers = (values: Value[]): number[] =>
  values.flatMap((value) =>
    isMatrix(value)
      ? value.flat().filter((item): item is number => typeof item === "number")
      : [toNumber(value)]
  )

const total = (list: number[]) => list.reduce((sum, item) => sum + item, 0)

const percentile = (list: number[], share: number) => {
  const sorted = [...list].sort((a, b) => a - b)
  const position = share * (sorted.length - 1)
  const low = Math.floor(position)
  const high = Math.min(low + 1, sorted.length - 1)
  return sorted[low] + (position - low) * (sorted[high] - sorted[low])
}

const roundTo = (value: number, digits: number) => {
  const scale = 10 ** digits
  return (Math.sign(value) * Math.round(Math.abs(value) * scale + 1e-9)) / scale
}

const functions: Record<string, (args: Node[]) => Value> = {
  SUM: (args) => total(numbers(args.map((arg) => arg()))),
  AVERAGE: (args) => {
    const list = numbers(args.map((arg) => arg()))
    return total(list) / list.length
  },
  MEDIAN: (args) => percentile(numbers(args.map((arg) => arg())), 0.5),
  PERCENTILE: (args) => percentile(numbers([args[0]()]), num(args[1]())),
  MIN: (args) => Math.min(...numbers(args.map((arg) => arg()))),
  MAX: (args) => Math.max(...numbers(args.map((arg) => arg()))),
  ABS: (args) => zip(args[0](), 0, (x) => Math.abs(toNumber(x))),
  ROUND: (args) => roundTo(num(args[0]()), num(args[1]())),
  FLOOR: (args) => {
    const step = num(args[1]())
    return Math.floor(num(args[0]()) / step + 1e-9) * step
  },
  CEILING: (args) => {
    const step = num(args[1]())
    return Math.ceil(num(args[0]()) / step - 1e-9) * step
  },
  IF: (args) => (scalar(args[0]()) ? args[1]() : args[2] ? args[2]() : false),
  CHOOSE: (args) => args[num(args[0]())](),
  INDEX: (args) => {
    const flat = (args[0]() as Matrix).flat()
    return flat[num(args[1]()) - 1]
  },
  SUMPRODUCT: (args) => {
    const product = args
      .map((arg) => arg())
      .reduce((a, b) => zip(a, b, (x, y) => toNumber(x) * toNumber(y)))
    return isMatrix(product) ? total(product.flat().map(toNumber)) : product
  },
  COUNTIF: (args) => {
    const wanted = scalar(args[1]())
    return (args[0]() as Matrix).flat().filter((item) => item === wanted).length
  },
  TEXT: (args) => formatValue(num(args[0]()), String(scalar(args[1]())))
}

export const columnNumber = (letters: string) =>
  [...letters].reduce((sum, letter) => sum * 26 + letter.charCodeAt(0) - 64, 0)

export const columnLetters = (index: number): string =>
  index > 26
    ? columnLetters(Math.floor((index - 1) / 26)) + columnLetters(((index - 1) % 26) + 1)
    : String.fromCharCode(64 + index)

const tokenPattern =
  /\s*("(?:[^"]|"")*"|(?:'[^']+'|[A-Za-z][\w]*)!\$?[A-Z]+\$?\d+(?::\$?[A-Z]+\$?\d+)?|\$?[A-Z]+\$?\d+(?::\$?[A-Z]+\$?\d+)?(?![\w(])|[A-Z]+(?=\()|\d+\.?\d*(?:E[+-]?\d+)?|<=|>=|<>|[-+*\/^&=<>(),%])/y

function tokenize(formula: string): string[] {
  const tokens: string[] = []
  tokenPattern.lastIndex = 0
  while (tokenPattern.lastIndex < formula.trimEnd().length) {
    const start = tokenPattern.lastIndex
    const match = tokenPattern.exec(formula)
    if (!match) throw new Error(`Cannot read formula at ${start}: ${formula}`)
    tokens.push(match[1])
  }
  return tokens
}

export class Workbook {
  private cells = new Map<string, Cell>()
  private nodes = new Map<string, Node>()
  private cache = new Map<string, Scalar>()
  private inputs = new Map<string, number>()

  constructor(readonly data: WorkbookData) {
    for (const sheet of data.sheets) {
      for (const [ref, cell] of Object.entries(sheet.cells)) {
        this.cells.set(`${sheet.name}!${ref}`, cell)
      }
    }
  }

  get(id: string): Scalar {
    const cached = this.cache.get(id)
    if (cached !== undefined) return cached
    const cell = this.cells.get(id)
    let value: Scalar = this.inputs.get(id) ?? cell?.v ?? ""
    if (cell?.f) {
      let node = this.nodes.get(id)
      if (!node) {
        node = this.compile(cell.f, id.slice(0, id.indexOf("!")))
        this.nodes.set(id, node)
      }
      value = scalar(node())
    }
    this.cache.set(id, value)
    return value
  }

  number(id: string) {
    return toNumber(this.get(id))
  }

  original(id: string) {
    return this.cells.get(id)?.v as number
  }

  set(id: string, value: number) {
    if (value === this.original(id)) this.inputs.delete(id)
    else this.inputs.set(id, value)
    this.cache.clear()
  }

  reset() {
    this.inputs.clear()
    this.cache.clear()
  }

  isChanged(id: string) {
    return this.inputs.has(id)
  }

  get changes() {
    return this.inputs.size
  }

  private compile(formula: string, home: string): Node {
    const tokens = tokenize(formula)
    let at = 0
    const peek = () => tokens[at]
    const next = () => tokens[at++]
    const expect = (token: string) => {
      if (next() !== token) throw new Error(`Expected ${token} in ${formula}`)
    }

    const binary = (lower: () => Node, ops: Record<string, (x: Scalar, y: Scalar) => Scalar>) => () => {
      let left = lower()
      while (peek() in ops) {
        const op = ops[next()]
        const a = left
        const b = lower()
        left = () => zip(a(), b(), op)
      }
      return left
    }

    const reference = (token: string): Node => {
      const mark = token.lastIndexOf("!")
      const sheet = mark < 0 ? home : token.slice(0, mark).replace(/'/g, "")
      const [start, end] = token.slice(mark + 1).replace(/\$/g, "").split(":")
      if (!end) return () => this.get(`${sheet}!${start}`)
      const [, c1, r1] = /([A-Z]+)(\d+)/.exec(start)!
      const [, c2, r2] = /([A-Z]+)(\d+)/.exec(end)!
      const ids: string[][] = []
      for (let r = Number(r1); r <= Number(r2); r++) {
        const row: string[] = []
        for (let c = columnNumber(c1); c <= columnNumber(c2); c++) {
          row.push(`${sheet}!${columnLetters(c)}${r}`)
        }
        ids.push(row)
      }
      return () => ids.map((row) => row.map((id) => this.get(id)))
    }

    const primary = (): Node => {
      const token = next()
      let node: Node
      if (token === "(") {
        node = compare()
        expect(")")
      } else if (token === "-") {
        const inner = primary()
        return () => zip(inner(), 0, (x) => -toNumber(x))
      } else if (token === "+") {
        return primary()
      } else if (token[0] === '"') {
        const text = token.slice(1, -1).replace(/""/g, '"')
        node = () => text
      } else if (/^\d/.test(token)) {
        const value = Number(token)
        node = () => value
      } else if (peek() === "(") {
        const fn = functions[token]
        if (!fn) throw new Error(`Unknown function ${token}`)
        next()
        const args: Node[] = []
        while (peek() !== ")") {
          args.push(compare())
          if (peek() === ",") next()
        }
        next()
        node = () => fn(args)
      } else {
        node = reference(token)
      }
      while (peek() === "%") {
        next()
        const inner = node
        node = () => num(inner()) / 100
      }
      return node
    }

    const power = binary(primary, { "^": (x, y) => toNumber(x) ** toNumber(y) })
    const product = binary(power, {
      "*": (x, y) => toNumber(x) * toNumber(y),
      "/": (x, y) => toNumber(x) / toNumber(y)
    })
    const sum = binary(product, {
      "+": (x, y) => toNumber(x) + toNumber(y),
      "-": (x, y) => toNumber(x) - toNumber(y)
    })
    const join = binary(sum, { "&": (x, y) => `${x}${y}` })
    const compare: () => Node = binary(join, {
      "=": (x, y) => x === y,
      "<>": (x, y) => x !== y,
      "<": (x, y) => x < y,
      ">": (x, y) => x > y,
      "<=": (x, y) => x <= y,
      ">=": (x, y) => x >= y
    })

    const node = compare()
    if (at !== tokens.length) throw new Error(`Unread text in ${formula}`)
    return node
  }
}

/** Shows a number the way the Excel number format would. */
export function formatValue(value: Scalar, format: string): string {
  if (typeof value !== "number") return String(value)
  if (!Number.isFinite(value)) return "n/a"
  if (format === "General") return String(Number(value.toPrecision(10)))
  const sections = format.split(";")
  const pick = value > 0 ? 0 : value < 0 ? 1 : 2
  const own = sections[pick] !== undefined && (pick < 2 || sections.length > 2)
  const section = own ? sections[pick] : sections[0]
  const literals: string[] = []
  const pattern = section.replace(/"([^"]*)"/g, (_, text: string) => {
    literals.push(text)
    return "\u0000"
  })
  const body = pattern.replace(/[#0][#0,]*(?:\.(0+))?/, (match, decimals?: string) => {
    const amount = Math.abs(value) * (pattern.includes("%") ? 100 : 1)
    return amount.toLocaleString("en-US", {
      minimumFractionDigits: decimals?.length ?? 0,
      maximumFractionDigits: decimals?.length ?? 0,
      useGrouping: match.includes(",")
    })
  })
  const sign = value < 0 && !(own && pick === 1) && /[1-9]/.test(body) ? "-" : ""
  return sign + body.replace(/\u0000/g, () => literals.shift() ?? "")
}
