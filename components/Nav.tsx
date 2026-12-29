"use client"

import type { Route } from "next"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems: { href: Route; label: string }[] = [
  { href: "/", label: "Home" },
  { href: "/resume", label: "Resume" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" }
]

const isActiveRoute = (pathname: string, href: string) => {
  if (href === "/") return pathname === "/"
  return pathname.startsWith(href)
}

export function Nav() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-slate-100">
      <div className="mx-auto flex w-full max-w-6xl items-center flex-wrap justify-between gap-x-6 gap-y-2 px-6 py-5">
        <Link
          href="/"
          className="font-display text-xl font-medium text-ink hover:text-ink"
        >
          Andrew Tsaranou
        </Link>
        <nav className="flex items-center gap-5 text-base sm:gap-8 text-slate-700">
          {navItems.map((item) => {
            const active = isActiveRoute(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group flex flex-col items-start gap-1 transition-colors hover:text-ink ${
                  active ? "text-ink" : "text-slate-600"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`h-px w-full transition-opacity ${
                    active ? "bg-accent-500 opacity-100" : "bg-accent-500 opacity-0"
                  }`}
                />
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
