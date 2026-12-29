# Andrew Tsaranou Portfolio

## Quick start

1) Install dependencies:

```
npm install
```

2) Run the dev server:

```
npm run dev
```

3) Open `http://localhost:3000`.

## Resume PDF

Place the resume PDF at:

```
public/assets/Andrew_Tsaranou_Resume.pdf
```

The Resume page embeds this file and the download button points to it.

## Edit site content

- Site config (name, links, location): `content/site.ts`
- Resume content: `content/resume.ts`
- Projects data: `content/projects.ts`

## Projects

Each project is defined in `content/projects.ts`. Add a new object with:
- `slug` (unique, used in the URL)
- `title`, `year`, `status`, `tags`
- `summary`, `impact`, `details`, `highlights`

## Contact form

The form posts to `app/api/contact/route.ts`.

### Optional email sending

If no email provider env vars are set, the API responds with a `mailto:` fallback.

You can enable one of the following providers by setting env vars:

Resend:
- `RESEND_API_KEY`
- `CONTACT_EMAIL_FROM` (optional)
- `CONTACT_EMAIL_TO` (optional)

SendGrid:
- `SENDGRID_API_KEY`
- `CONTACT_EMAIL_FROM` (optional)
- `CONTACT_EMAIL_TO` (optional)

SMTP (Nodemailer):
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM` (optional)
- `CONTACT_EMAIL_TO` (optional)

## Deploy to Vercel

1) Push the repo to GitHub.
2) Import the repo in Vercel.
3) Build command: `npm run build`
4) Output: `.next`

Vercel will auto-deploy on each push.
