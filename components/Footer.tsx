import { site } from "@/content/site"

export function Footer() {
  return (
    <footer className="bg-espresso">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-14 md:grid-cols-3">
        <div className="space-y-2">
          <p className="font-display text-xl font-medium text-white">
            {site.name}
          </p>
          <p className="max-w-sm text-base text-sand">{site.tagline}</p>
        </div>
        <div className="space-y-2 text-base text-slate-600">
          <a className="text-white underline-offset-4 hover:text-white hover:underline" href={site.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <p>
            <a className="text-white underline-offset-4 hover:text-white hover:underline" href={`mailto:${site.links.email}`}>{site.links.email}</a>
          </p>
        </div>
        <div className="space-y-2 text-base text-slate-500">
          <p className="text-sand">Built with Next.js</p>
          <p className="text-sand">&copy; {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  )
}
