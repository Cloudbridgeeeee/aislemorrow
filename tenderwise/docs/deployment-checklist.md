# Pre-deployment checklist

- [ ] Domain tenderwise.site points to the deployed build, with HTTPS on www and the apex.
- [ ] Scanner works on the live site: try the sample tender and one real PDF.
- [ ] Both founder mailboxes receive mail; send a test from the contact form.
- [ ] LinkedIn company page is updated with the tagline, overview, specialties, logo and banner from this page.
- [ ] Founders’ personal LinkedIn profiles list Tenderwise as their current company.
- [ ] Website, LinkedIn and Activate answers say the same thing: stage, founders, founding year, product.
- [ ] Apply with a founder email on the tenderwise.site domain, not a personal address.
- [ ] Keep this /app page out of navigation; it is set to noindex.
- [ ] `npm test` and `npm run build` pass.
- [ ] Set VITE_FORM_ENDPOINT in the host's environment (optional; without it the form opens the visitor's email app).
- [ ] Check https://www.tenderwise.site/aws, /privacy, /terms and /app load directly (not just via navigation).
- [ ] Submit sitemap.xml in Google Search Console.
