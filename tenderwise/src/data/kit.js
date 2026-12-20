// Application kit content for /app: LinkedIn profile and AWS Activate answers.
// Everything derives from company.js.
import { company, founders, awsServices } from './company.js';

export const linkedin = {
  name: company.name,
  url: company.url,
  publicUrl: company.linkedin,
  industry: 'Software Development',
  size: company.size,
  type: company.type,
  founded: String(company.founded),
  hq: 'Nigeria (add city before publishing)',
  tagline: 'Never lose a bid to page 87 again. Every tender requirement, deadline and document, linked to its page.',
  overview: `Tenderwise helps SMEs and contractors win government and corporate contracts by making sure nothing in the tender is missed.

Most bids aren't lost on price or quality. They're lost because one mandatory line on page 87 asked for a bid security or an updated tax clearance certificate, and nobody read it in time. Tenderwise reads every page of a tender, RFP or RFQ and turns it into a checklist the whole team can work through.

What Tenderwise does:
• Finds every "must", "shall" and "will be disqualified", sorts it into pass/fail, required, scored and optional, and links it to its page and clause.
• Lists every deadline and compliance document: submission and clarification dates, bid security, tax clearance, CAC, BPP IRR, PenCom, ITF and NSITF certificates, signed forms.
• Gives each item an owner, tracks readiness, and exports the checklist, a compliance matrix and a response outline in the evaluator's order.

The Tenderwise scanner is live at tenderwise.site and runs in the browser, so tenders never leave the user's device. The bid workspace is built on AWS: Amazon Textract to read scanned tenders and Claude on Amazon Bedrock to classify each clause with its citation.

Tenderwise organises and drafts. It never invents experience, certificates or numbers, and the team approves everything before submission.

Built for contractors in electrical and mechanical installation, construction, IT, consulting, supplies, facilities and logistics. Founded in 2026 by cousins Ojo Emmanuel and Ojo Bidemi.`,
  specialties: [
    'Tender management', 'Bid management software', 'RFP response', 'RFQ analysis', 'Public procurement', 'Government contracts',
    'Compliance checklists', 'Requirement extraction', 'Compliance matrix', 'Proposal outlines', 'Document AI', 'Generative AI',
    'Amazon Bedrock', 'Amazon Textract', 'SaaS', 'SME software', 'Construction bids', 'Electrical and mechanical contractors', 'Nigeria', 'B2B software',
  ],
};

export const businessDetails = [
  ['Company name and website', `${company.name}, ${company.url}`],
  ['One-sentence description', 'Tenderwise reads tender documents and turns every mandatory requirement, deadline and compliance document into a page-referenced checklist for SMEs and contractors.'],
  ['Customers', 'Businesses: SMEs and contractors bidding for government and corporate contracts (electrical and mechanical installation, construction, IT, consulting, supplies, logistics), starting in Nigeria.'],
  ['Product stage', 'Launched initial product and iterating: the tender scanner is live on tenderwise.site; the AI bid workspace on AWS is being built.'],
  ['Launch date', 'Scanner: the day tenderwise.site goes live with this build (assumed 22 December 2026). Workspace: assumed Q1 2027.'],
  ['How customers use it', 'Web browser'],
  ['AI/ML', 'Used to improve the product: Claude on Amazon Bedrock and Amazon Textract in the workspace.'],
  ['Funding', 'None (bootstrapped)'],
  ['Valuation', 'None'],
  ['Tech stack and AWS', `React, Vite, Tailwind CSS. AWS: ${awsServices.map((s) => s.name).join(', ')}.`],
  ['Share of infrastructure on AWS', '75 - 99% (website hosting may sit elsewhere)'],
  ['Annual marketing spend', '< $250,000'],
  ['Team', `${founders.length} founders (${founders.map((f) => f.name).join(', ')}), Nigeria`],
  ['Goals, next 6-12 months', 'Ship the AWS bid workspace (Textract + Bedrock), run it with contractors on live tenders, add scanned-PDF support and exports, convert first paying companies.'],
];

const q9 = 'Tenderwise is web software that helps Nigerian SMEs and contractors win tenders by turning tender PDFs into page-referenced checklists of requirements, deadlines and documents. Built with React on AWS Textract, Bedrock, Lambda and DynamoDB.';

export const activate = [
  { q: 'Q1. Top 3 ways AWS can help you', a: ['Launching products faster', 'Building scalable architecture', 'Reducing burn rate'], why: 'The workspace is being built; these are technical and cost items AWS can credibly help with.' },
  { q: 'Q2. AWS services to learn more about (max 20)', a: ['Amazon Textract', 'Amazon Bedrock', 'Amazon S3', 'AWS Lambda', 'AWS Step Functions', 'Amazon DynamoDB', 'Amazon Cognito', 'Amazon API Gateway', 'Amazon Simple Email Service', 'Amazon SQS', 'Amazon Cloudwatch', 'AWS Identity & Access', 'AWS Route 53', 'AWS Certificate Manager', 'AWS CloudFormation', 'AWS Amplify', 'AWS CloudTrail', 'AWS Budgets', 'AWS Cost Explorer', 'Amazon VPC'], why: 'Matches the planned document pipeline, auth, serverless processing and cost control. 20 selected.' },
  { q: 'Q3. AWS tech topics to follow', a: ['AI & machine learning', 'Serverless', 'Security', 'AWS cost management'], why: 'AI document reading, serverless architecture, customer tender data, and a bootstrapped budget.' },
  { q: 'Q4. Type of customers you primarily serve', a: ['Public Sector / Government', 'Construction', 'Compliance', 'SaaS', 'Artificial Intelligence (AI)', 'Natural Language Processing'], why: 'Customers bid on public and construction tenders; product is compliance SaaS that uses AI to read documents.' },
  { q: 'Q5. Primary target customers', a: ['Businesses'], why: 'The paying users are SMEs and contractors, not the government agencies issuing tenders.' },
  { q: 'Q6. Current product stage', a: ['Launched initial product and iterating'], why: 'True once this build is live on tenderwise.site (the scanner is a working product). If the site is not live when you submit, choose "Ideating/building initial product".', flag: true },
  { q: 'Q7. How customers interact with the product', a: ['Web browser'], why: 'Web only. No mobile app or public API yet.' },
  { q: 'Q8. Does your product use AI/ML?', a: ['Yes, we\u2019re using AI/ML to improve our products'], why: 'The product is bid-management software; AI powers its reading and classification rather than being sold as a model.' },
  { q: 'Q9. What are you building? (30-250 characters)', a: [q9], why: `${q9.length} characters.`, count: q9.length },
  { q: 'Q10. Planned product launch date', a: ['December 22, 2026'], why: 'Assumed: the day this build goes live. Change it to the real go-live date.', flag: true },
  { q: 'Q11. Most recent funding round', a: ['No Funding'], why: 'Bootstrapped. Leave month and year blank.', flag: true },
  { q: 'Q12. Latest valuation', a: ['No Valuation'], why: 'No priced round.' },
  { q: 'Q13. Percentage of spend on AWS', a: ['75 - 99%'], why: 'All product infrastructure is planned on AWS; website hosting may sit elsewhere.' },
  { q: 'Q14. Annual marketing spend', a: ['< $250,000'], why: 'Bootstrapped startup.' },
];

export const assumed = [
  'Q6 stage: "Launched initial product and iterating" only once tenderwise.site serves this build with the working scanner.',
  'Q10 launch date: set it to the real day the site goes live.',
  'Q11 funding: confirm there has been no grant, angel or family investment.',
  'Headquarters city: not supplied. Add it to LinkedIn and the site only once confirmed.',
  'Founder titles: shown as Founder and Co-founder. Confirm or change (for example CEO and COO).',
  'Bidemi’s background: the site says Bidemi knows how electrical and mechanical installation contractors prepare tenders. Confirm that is accurate.',
  'The 11:40 pm story is worded as a scenario. If you have a real won contract to tell, send the details and it can replace the composite.',
  'Contact form: set VITE_FORM_ENDPOINT (for example Formspree) so messages arrive without the visitor’s email app.',
  'Email mailboxes ojoo@ and Bidemi@tenderwise.site must exist and receive mail before you submit.',
];

export const checklist = [
  'Domain tenderwise.site points to the deployed build, with HTTPS on www and the apex.',
  'Scanner works on the live site: try the sample tender and one real PDF.',
  'Both founder mailboxes receive mail; send a test from the contact form.',
  'LinkedIn company page is updated with the tagline, overview, specialties, logo and banner from this page.',
  'Founders’ personal LinkedIn profiles list Tenderwise as their current company.',
  'Website, LinkedIn and Activate answers say the same thing: stage, founders, founding year, product.',
  'Apply with a founder email on the tenderwise.site domain, not a personal address.',
  'Keep this /app page out of navigation; it is set to noindex.',
];
