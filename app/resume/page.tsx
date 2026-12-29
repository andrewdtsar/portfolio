import type { Metadata } from "next"
import { experience, education, certifications, skills } from "@/content/resume"

export const metadata: Metadata = {
  title: "Resume"
}

export default function ResumePage() {
  return (
    <div className="page-shell space-y-12">
      <header className="space-y-4">
        <p className="section-kicker">Resume</p>
        <h1 className="text-4xl font-medium leading-tight text-ink md:text-5xl">
          Experience and education
        </h1>
        <p className="max-w-2xl text-base text-slate-600">
          Structured highlights from my work history and education, plus a PDF
          version for full details.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="/assets/Andrew_Tsaranou_Resume.pdf"
            download
            className="rounded-sm bg-accent-500 px-6 py-3 text-base font-semibold text-white transition hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          >
            Download PDF
          </a>
          <a
            href="/assets/Andrew_Tsaranou_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-sm border border-slate-200 px-6 py-3 text-base font-semibold text-slate-700 transition hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          >
            Open in new tab
          </a>
        </div>
      </header>

      <section className="grid gap-8">
        <h2 className="section-title">Experience</h2>
        <div className="grid gap-6">
          {experience.map((item) => (
            <div key={`${item.company}-${item.role}`} className="card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-ink">
                    {item.role}
                  </p>
                  <p className="text-base text-slate-600">
                    {item.company} - {item.location}
                  </p>
                </div>
                <span className="text-base font-semibold text-slate-500">
                  {item.date}
                </span>
              </div>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="section-title">Education</h2>
          <div className="card space-y-3 p-6">
            {education.map((item) => (
              <div key={item.title}>
                <p className="text-base font-semibold text-ink">{item.title}</p>
                <p className="text-base text-slate-600">
                  {item.school} - {item.location}
                </p>
                <p className="text-base text-slate-500">{item.date}</p>
                {item.details.map((detail) => (
                  <p key={detail} className="mt-1 text-base text-slate-600">
                    {detail}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="section-title">Skills</h2>
          <div className="card space-y-3 p-6">
            {skills.map((skill) => (
              <p key={skill.label} className="text-base text-slate-600">
                <span className="font-semibold text-ink">{skill.label}:</span>{" "}
                {skill.items}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="section-title">Certifications and coursework</h2>
        <div className="card space-y-5 p-6">
          {certifications.map((item) => (
            <div key={item.title}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-base font-semibold text-ink">
                  {item.title}
                  <span className="font-normal text-slate-600">
                    {" "}
                    - {item.issuer}
                  </span>
                </p>
                <span className="text-base font-semibold text-slate-500">
                  {item.date}
                </span>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-slate-600">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="section-title">Resume PDF</h2>
        <div className="card overflow-hidden">
          <object
            data="/assets/Andrew_Tsaranou_Resume.pdf"
            type="application/pdf"
            className="h-[720px] w-full"
          >
            <div className="p-6 text-base text-slate-600">
              PDF preview is not available. You can download the resume instead.
            </div>
          </object>
        </div>
      </section>
    </div>
  )
}
