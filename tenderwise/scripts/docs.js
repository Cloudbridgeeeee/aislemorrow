// Writes docs/*.md from the same data the site and /app page use.
import fs from 'node:fs';
import { linkedin, activate, assumed, checklist, businessDetails } from '../src/data/kit.js';
import { awsServices } from '../src/data/company.js';
const w = (f, s) => fs.writeFileSync(new URL(`../docs/${f}`, import.meta.url), s);
w('linkedin-profile.md', `# LinkedIn company profile: Tenderwise

| Field | Value |
|---|---|
| Name | ${linkedin.name} |
| Website | ${linkedin.url} |
| Public URL (supplied) | ${linkedin.publicUrl} |
| Industry | ${linkedin.industry} |
| Company size | ${linkedin.size} (verify) |
| Type | ${linkedin.type} |
| Founded | ${linkedin.founded} |
| Headquarters | ${linkedin.hq} |

## Tagline (${linkedin.tagline.length}/120)
${linkedin.tagline}

## Overview (${linkedin.overview.length}/2000)
${linkedin.overview}

## Specialties (${linkedin.specialties.length})
${linkedin.specialties.join(', ')}

## Images
- Logo: assets/tenderwise-logo-400.png (400 × 400)
- Banner: assets/tenderwise-linkedin-banner-1584x396.png
`);
w('linkedin-banner.md', `# LinkedIn banner (1584 × 396)

The artwork is at assets/tenderwise-linkedin-banner-1584x396.png and can be re-downloaded from the /app page.

- Background: Night #0F1613 with a faint dot grid.
- Left 440 px kept clear for LinkedIn's logo overlay (bottom-left).
- Headline in Fraunces: "Never lose a bid to page 87 again." with "page 87" on a Highlighter #F2CF3C block.
- Line: "Every requirement. Every deadline. Nothing missed." and tenderwise.site in JetBrains Mono.
- Right: a tilted checklist card showing five page-87 items, two open in red, three done in green.
`);
w('aws-activate.md', `# AWS Activate answers: Tenderwise

${businessDetails.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

${activate.map((x) => `## ${x.q}\n**Answer:** ${x.a.join(' | ')}\n\n${x.why}${x.flag ? ' **(check)**' : ''}`).join('\n\n')}

## Assumed: check before submitting
${assumed.map((a) => `- ${a}`).join('\n')}

## AWS services as described on the site
${awsServices.map((s) => `- ${s.name}: ${s.purpose}`).join('\n')}
`);
w('deployment-checklist.md', `# Pre-deployment checklist

${checklist.map((c) => `- [ ] ${c}`).join('\n')}
- [ ] \`npm test\` and \`npm run build\` pass.
- [ ] Set VITE_FORM_ENDPOINT in the host's environment (optional; without it the form opens the visitor's email app).
- [ ] Check https://www.tenderwise.site/aws, /privacy, /terms and /app load directly (not just via navigation).
- [ ] Submit sitemap.xml in Google Search Console.
`);
console.log('docs written');
