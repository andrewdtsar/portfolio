export const site = {
  name: "Andrew Tsaranou",
  tagline:
    "Learning cutting-edge tools in finance and carrying that into coding languages and analytical projects.",
  description:
    "University student at SDSU studying Economics and Finance with interests in entrepreneurship, tech, sports, media, fashion, and health.",
  location: "San Diego, CA",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
  links: {
    linkedin: "https://www.linkedin.com/in/andrew-tsaranou-48a730213/",
    email: "andrewdtsar@gmail.com"
  }
}
