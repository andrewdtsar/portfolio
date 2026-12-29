"use client"

import { useState } from "react"

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  )
  const [message, setMessage] = useState("")

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage("")

    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get("name") || "").trim()
    const email = String(formData.get("email") || "").trim()
    const subject = String(formData.get("subject") || "").trim()
    const note = String(formData.get("message") || "").trim()
    const honeypot = String(formData.get("company") || "").trim()

    if (!name || !email || !subject || !note) {
      setStatus("error")
      setMessage("Please complete all required fields.")
      return
    }

    if (!emailPattern.test(email)) {
      setStatus("error")
      setMessage("Please provide a valid email address.")
      return
    }

    setStatus("loading")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message: note, company: honeypot })
      })

      const data = await response.json()

      if (!response.ok) {
        setStatus("error")
        setMessage(data?.error || "Something went wrong. Please try again.")
        return
      }

      setStatus("success")
      setMessage(data?.message || "Message sent successfully.")

      if (data?.mailto) {
        window.location.href = data.mailto
      }

      form.reset()
    } catch (error) {
      setStatus("error")
      setMessage("Unable to submit right now. Please try again soon.")
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card grid gap-4 p-6"
      aria-live="polite"
    >
      <div className="grid gap-2">
        <label className="text-base font-semibold text-slate-700" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className="w-full rounded-sm border border-slate-200 bg-white px-4 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          placeholder="Your name"
          required
        />
      </div>

      <div className="grid gap-2">
        <label className="text-base font-semibold text-slate-700" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="w-full rounded-sm border border-slate-200 bg-white px-4 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          placeholder="you@email.com"
          required
        />
      </div>

      <div className="grid gap-2">
        <label className="text-base font-semibold text-slate-700" htmlFor="subject">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          className="w-full rounded-sm border border-slate-200 bg-white px-4 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          placeholder="What would you like to discuss?"
          required
        />
      </div>

      <div className="grid gap-2">
        <label className="text-base font-semibold text-slate-700" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="w-full resize-none rounded-sm border border-slate-200 bg-white px-4 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          placeholder="Tell me about your project or idea."
          required
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        className="rounded-sm bg-accent-500 px-6 py-3 text-base font-semibold text-white transition hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Sending..." : "Send message"}
      </button>

      {message ? (
        <p
          className={`text-base ${
            status === "error" ? "text-red-600" : "text-emerald-600"
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
  )
}
