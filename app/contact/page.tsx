import type { Metadata } from "next"
import Link from "next/link"
import { ContactForm } from "@/components/ContactForm"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Contact"
}

export default function ContactPage() {
  return (
    <div className="page-shell space-y-10">
      <header className="space-y-4">
        <p className="section-kicker">Contact</p>
        <h1 className="text-4xl font-medium leading-tight text-ink md:text-5xl">
          Let's connect
        </h1>
        <p className="max-w-2xl text-base text-slate-600">
          Reach out for collaborations, project ideas, or opportunities. I will
          respond as soon as possible.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <ContactForm />

        <div className="space-y-6">
          <div className="card space-y-3 p-6">
            <p className="text-base font-semibold text-slate-600">Contact</p>
            <div className="space-y-2 text-base text-slate-600">
              <p>
                <span className="font-semibold text-ink">Email:</span>{" "}
                <a href={`mailto:${site.links.email}`}>{site.links.email}</a>
              </p>
              <p>
                <span className="font-semibold text-ink">LinkedIn:</span>{" "}
                <a href={site.links.linkedin} target="_blank" rel="noreferrer">
                  View profile
                </a>
              </p>
              <p>
                <span className="font-semibold text-ink">Location:</span>{" "}
                {site.location}
              </p>
            </div>
          </div>

          <div className="card space-y-3 p-6">
            <p className="text-base font-semibold text-slate-600">Availability</p>
            <p className="text-base text-slate-600">
              Open to internships, project collaborations, and mentorship.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
