import { NextResponse } from "next/server"
import { site } from "@/content/site"

const RATE_LIMIT_WINDOW = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5
const rateLimitStore = new Map<string, { count: number; start: number }>()

type ContactPayload = {
  name: string
  email: string
  subject: string
  message: string
  company?: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const getClientIp = (request: Request) => {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0].trim()
  }
  return request.headers.get("x-real-ip") || "unknown"
}

const isRateLimited = (ip: string) => {
  const now = Date.now()
  const entry = rateLimitStore.get(ip)

  if (!entry) {
    rateLimitStore.set(ip, { count: 1, start: now })
    return false
  }

  if (now - entry.start > RATE_LIMIT_WINDOW) {
    rateLimitStore.set(ip, { count: 1, start: now })
    return false
  }

  entry.count += 1
  if (entry.count > RATE_LIMIT_MAX) {
    return true
  }

  return false
}

const buildEmailText = (payload: ContactPayload) => {
  return [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Subject: ${payload.subject}`,
    "",
    payload.message
  ].join("\n")
}

const buildMailto = (payload: ContactPayload) => {
  const to = process.env.CONTACT_EMAIL_TO || site.links.email
  const subject = encodeURIComponent(payload.subject)
  const body = encodeURIComponent(buildEmailText(payload))
  return `mailto:${to}?subject=${subject}&body=${body}`
}

async function sendWithResend(payload: ContactPayload) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return false

  const from = process.env.CONTACT_EMAIL_FROM || "onboarding@resend.dev"
  const to = process.env.CONTACT_EMAIL_TO || site.links.email

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from,
      to,
      subject: payload.subject,
      text: buildEmailText(payload)
    })
  })

  return response.ok
}

async function sendWithSendGrid(payload: ContactPayload) {
  const apiKey = process.env.SENDGRID_API_KEY
  if (!apiKey) return false

  const from = process.env.CONTACT_EMAIL_FROM || site.links.email
  const to = process.env.CONTACT_EMAIL_TO || site.links.email

  const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      personalizations: [
        {
          to: [{ email: to }],
          subject: payload.subject
        }
      ],
      from: { email: from },
      content: [{ type: "text/plain", value: buildEmailText(payload) }]
    })
  })

  return response.ok
}

async function sendWithSmtp(payload: ContactPayload) {
  const host = process.env.SMTP_HOST
  if (!host) return false

  const port = Number(process.env.SMTP_PORT || 587)
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const from = process.env.SMTP_FROM || site.links.email
  const to = process.env.CONTACT_EMAIL_TO || site.links.email

  const nodemailer = await import("nodemailer")
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: user && pass ? { user, pass } : undefined
  })

  await transporter.sendMail({
    from,
    to,
    subject: payload.subject,
    text: buildEmailText(payload)
  })

  return true
}

export async function POST(request: Request) {
  const ip = getClientIp(request)

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again soon." },
      { status: 429 }
    )
  }

  let payload: ContactPayload

  try {
    payload = await request.json()
  } catch (error) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 })
  }

  const { name, email, subject, message, company } = payload

  if (company && company.length > 0) {
    return NextResponse.json({ message: "Thanks for reaching out." })
  }

  if (!name || !email || !subject || !message) {
    return NextResponse.json(
      { error: "Missing required fields." },
      { status: 400 }
    )
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    )
  }

  if (message.length > 4000) {
    return NextResponse.json(
      { error: "Message is too long." },
      { status: 400 }
    )
  }

  console.log("Contact form submission", {
    name,
    email,
    subject
  })

  try {
    const sent =
      (await sendWithResend(payload)) ||
      (await sendWithSendGrid(payload)) ||
      (await sendWithSmtp(payload))

    if (!sent) {
      return NextResponse.json({
        message: "Message validated. Opening your email client.",
        mailto: buildMailto(payload)
      })
    }

    return NextResponse.json({ message: "Message sent successfully." })
  } catch (error) {
    return NextResponse.json(
      { error: "Unable to deliver message right now." },
      { status: 500 }
    )
  }
}
