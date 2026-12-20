// One business record. The website, the LinkedIn kit, SEO metadata and the
// AWS Activate answers on /app all read from this file, so they cannot drift apart.

export const company = {
  name: 'Tenderwise',
  domain: 'tenderwise.site',
  url: 'https://www.tenderwise.site',
  tagline: 'Never lose a bid to page 87 again.',
  promise: 'Read less. Miss nothing. Bid with confidence.',
  email: 'ojoo@tenderwise.site',
  linkedin: 'https://www.linkedin.com/company/tenderwise-site/',
  founded: 2026,
  type: 'Privately held',
  size: '2-10 employees',
  industry: 'Software Development',
  country: 'Nigeria',
  copyright: '© 2026 Tenderwise',
  oneLiner:
    'Tenderwise reads tender documents for SMEs and contractors, pulls out every mandatory requirement, deadline and compliance document with its page reference, and turns it into a checklist the whole team can work through before submission.',
  positioning:
    'For Nigerian SMEs and contractors bidding on government and corporate contracts without a bid team, Tenderwise turns a 140-page tender into a page-referenced checklist of what will disqualify you, what will score you and what is due when, so no bid is lost to a line nobody read.',
};

export const founders = [
  {
    name: 'Ojo Emmanuel',
    role: 'Founder',
    email: 'ojoo@tenderwise.site',
    initials: 'OE',
    bio: 'Leads product and engineering at Tenderwise: the tender scanner, the requirement model and the AWS platform the bid workspace runs on.',
  },
  {
    name: 'Ojo Bidemi',
    role: 'Co-founder',
    email: 'Bidemi@tenderwise.site',
    initials: 'OB',
    bio: 'Leads customers and bid operations: how contractors in electrical and mechanical installation, construction and supplies actually prepare tenders, and what the checklist has to catch.',
  },
];

// Product truth table. "live" = working on this site today.
// "build" = shown in the demo with sample data, being built on AWS.
export const capabilities = [
  { name: 'Tender scanner: every must, shall and disqualification clause with its page', status: 'live' },
  { name: 'Compliance document detection (CAC, TCC, pension, ITF, NSITF, BPP IRR, bid security)', status: 'live' },
  { name: 'Deadline and date detection', status: 'live' },
  { name: 'Scanned-PDF reading with Amazon Textract', status: 'build' },
  { name: 'AI classification into pass/fail, scored and optional with Claude on Amazon Bedrock', status: 'build' },
  { name: 'Team workspace: owners, due dates, readiness score', status: 'build' },
  { name: 'Exports: checklist, compliance matrix, response outline', status: 'build' },
];

export const awsServices = [
  { name: 'Amazon S3', purpose: 'Stores uploaded tender PDFs, addenda and generated exports, encrypted, one prefix per workspace.' },
  { name: 'Amazon Textract', purpose: 'Reads scanned and typed tender pages, including tables and forms, and returns text with page and position.' },
  { name: 'AWS Step Functions', purpose: 'Runs each tender through extract, split, analyse and assemble as one traceable workflow with retries.' },
  { name: 'AWS Lambda', purpose: 'Splits pages into clauses, finds requirement language and dates, and builds the checklist and exports.' },
  { name: 'Amazon Bedrock', purpose: 'Runs Claude to classify each clause as pass/fail, scored or optional and draft the response outline, citing the source page.' },
  { name: 'Amazon DynamoDB', purpose: 'Holds workspaces, requirements, owners, statuses and the audit trail of every approval.' },
  { name: 'Amazon Cognito', purpose: 'Signs in bid team members and keeps each company’s tenders in its own workspace.' },
  { name: 'Amazon API Gateway', purpose: 'Serves the workspace API that the web app calls for uploads, checklists and assignments.' },
  { name: 'Amazon Simple Email Service', purpose: 'Sends deadline reminders and assignment emails to document owners.' },
  { name: 'Amazon CloudWatch', purpose: 'Tracks processing time per tender, failed pages and model cost so nothing stalls before a deadline.' },
];
