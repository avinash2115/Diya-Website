# Diya Softac website

This is the public Diya Softac marketing site. It is open to everyone at `https://www.diyasoftac.com`.

The employee and candidate CRM lives in a separate repository and is not linked from this website.

## Local setup

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3002`.

Create `.env` from `.env.example` when you need a custom public URL:

```env
NEXT_PUBLIC_SITE_URL="http://localhost:3002"
```

## Production

Deploy this repository to Vercel and point `www.diyasoftac.com` at that project.

Do not add CRM login links to the header, footer, or contact page. Share the private CRM URL with employees and candidates directly.
