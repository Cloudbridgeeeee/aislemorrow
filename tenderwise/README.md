# Tenderwise website

The official site for **Tenderwise** (tenderwise.site): tender-reading software for SMEs and contractors. Built with Vite, React, JavaScript, Tailwind CSS and Lucide icons, and prerendered to static HTML.

## What's in it

| Route | What it is |
|---|---|
| `/` | Story-led home page: the 11:40 pm hero (with/without switch), problem, **live tender scanner**, interactive bid workspace (sample data), how it works, who it's for, comparison, AWS summary, founders' story, team, pricing, FAQ, contact form |
| `/aws` | "How We Use Amazon Web Services": follow clause 87.1 through S3, Textract, Step Functions/Lambda, Bedrock and DynamoDB/Cognito, with data, security and cost lenses |
| `/app` | Application kit (not linked anywhere, `noindex`): logo and banner downloads, LinkedIn profile copy, AWS Activate Q1–Q14, business record, pre-submission checklist |
| `/privacy`, `/terms`, 404 | Legal pages and not-found page |

### What is live vs. sample
- **Live:** the tender scanner (`src/lib/scanner.js`). It reads a typed PDF in the browser with pdf.js, finds requirement clauses, Nigerian compliance documents and dates, each with its page, and exports a CSV. Nothing is uploaded. Tested in `src/lib/scanner.test.js`.
- **Sample data:** the workspace demo and the AWS payloads. They are labelled "Sample data" / "sample".
- **AWS:** described as the architecture of the bid workspace. No AWS service is called by this site.

All company facts come from `src/data/company.js`; the LinkedIn and Activate text comes from `src/data/kit.js`. Change them there and the site, `/app` and `docs/` stay consistent (`node scripts/docs.js` regenerates `docs/`).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # scanner tests
npm run build      # client build + SSR build + prerender to dist/
```

`npm run build` writes `dist/index.html`, `dist/aws/index.html` (and `aws.html`), `privacy`, `terms`, `app` and `404.html`. `vite preview` serves the home page for `/aws` (no clean-URL support), so use `/aws/` there; real hosts below serve both.

## Environment

| Variable | Required | Purpose |
|---|---|---|
| `VITE_FORM_ENDPOINT` | No | JSON POST endpoint for the contact form (e.g. Formspree). Without it, the form opens the visitor's email app addressed to ojoo@tenderwise.site and says so; it never shows a fake success. |

## Deploy

**Vercel:** import the repo, set Root Directory to `tenderwise`, framework "Vite", build `npm run build`, output `dist`. `vercel.json` sets clean URLs, security headers and `noindex` on `/app`. Add `tenderwise.site` and `www.tenderwise.site` under Domains.

**Netlify / Cloudflare Pages / S3 + CloudFront:** build `npm run build`, publish `dist`. The 404 page is `dist/404.html`.

Browsers: current Chrome, Edge, Firefox and Safari (iOS 15+). The scanner needs a browser with ES modules and Web Workers.

See `docs/` for the LinkedIn kit, banner spec, Activate answers and pre-deployment checklist.

## Image credits

Photos in `public/images/` are from Unsplash, used under the Unsplash License: electrician (photo-1621905251189), construction site (photo-1504307651254), engineering drawings (photo-1503387762), document signing (photo-1450101499163).
