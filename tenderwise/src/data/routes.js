import { company } from './company.js';
const desc = 'Tenderwise reads tender documents for SMEs and contractors and turns every mandatory requirement, deadline and compliance document into a checklist linked to its page.';
export const ROUTES = {
  '/': { title: 'Tenderwise | Never lose a bid to page 87 again', description: desc },
  '/aws': { title: 'How We Use Amazon Web Services | Tenderwise', description: 'Follow one tender clause through the Tenderwise AWS architecture: Amazon S3, Textract, Step Functions, Lambda, Bedrock, DynamoDB and Cognito.' },
  '/privacy': { title: 'Privacy Policy | Tenderwise', description: 'How Tenderwise handles contact details, workspace accounts and tender documents.' },
  '/terms': { title: 'Terms of Service | Tenderwise', description: 'The terms for using the Tenderwise scanner and bid workspace.' },
  '/app': { title: 'Application kit | Tenderwise', description: 'Internal application kit.', noindex: true },
  '/404': { title: 'Page not found | Tenderwise', description: desc, noindex: true },
};
export const canonical = (p) => company.url + (p === '/' ? '/' : p);
