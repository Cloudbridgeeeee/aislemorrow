import { company } from '../data/company.js';
import { Link } from '../lib/router.jsx';

function Doc({ title, updated, children }) {
  return (
    <article className="wrap max-w-3xl py-16">
      <p className="eyebrow">Legal</p>
      <h1 className="h-display mt-3 text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-muted">Last updated {updated}</p>
      <div className="mt-10 space-y-6 leading-relaxed [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">{children}</div>
    </article>
  );
}

export function Privacy() {
  return (
    <Doc title="Privacy Policy" updated="20 December 2026">
      <p>This policy explains what {company.name} (“we”) collects through {company.domain} and the Tenderwise workspace, why, and what you can ask us to do with it. Questions go to <a className="underline" href={`mailto:${company.email}`}>{company.email}</a>.</p>
      <h2>The tender scanner</h2>
      <p>The scanner on our website reads the PDF you choose inside your own browser. The file and its text are not uploaded to us or to anyone else, and we cannot see them. Closing the page discards the results.</p>
      <h2>What we collect</h2>
      <ul>
        <li><b>Contact and walkthrough requests:</b> your name, business email, company, company size, use case and message. If our form service is configured, these are sent through it to our email; otherwise your own email app sends them.</li>
        <li><b>Workspace accounts:</b> name, email and sign-in details for people your company invites.</li>
        <li><b>Workspace content:</b> tenders, addenda and documents your team uploads, and the checklists, assignments and approvals created from them.</li>
        <li><b>Basic technical data:</b> our hosting provider may log IP addresses and request details for security. We do not use advertising trackers. Your theme choice is stored in your browser.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To reply to you and arrange walkthroughs.</li>
        <li>To run the workspace: read tenders, build checklists, send reminders you set up.</li>
        <li>To keep the service secure and fix problems.</li>
      </ul>
      <p>We do not sell personal data, and we do not use your tenders or documents to train AI models.</p>
      <h2>Service providers</h2>
      <p>The workspace runs on Amazon Web Services, including Amazon Textract to read documents and Amazon Bedrock to analyse requirement text. Amazon Bedrock does not use inputs or outputs to train models. Our website host and, if configured, our form provider process data needed to deliver those services.</p>
      <h2>Retention</h2>
      <p>Contact messages are kept while we are in conversation with you and for up to 24 months after. Workspace content is kept for the retention period agreed with your company and deleted after the account ends, except where the law requires us to keep records.</p>
      <h2>Your rights</h2>
      <p>You can ask for a copy of your personal data, ask us to correct or delete it, or object to how we use it, by emailing <a className="underline" href={`mailto:${company.email}`}>{company.email}</a>. If you are in Nigeria, you also have rights under the Nigeria Data Protection Act 2023, including the right to complain to the Nigeria Data Protection Commission.</p>
      <h2>Changes</h2>
      <p>We will update this page when our practices change and change the date above. See also our <Link className="underline" to="/terms">Terms of Service</Link>.</p>
    </Doc>
  );
}

export function Terms() {
  return (
    <Doc title="Terms of Service" updated="20 December 2026">
      <p>These terms apply when you use {company.domain}, the Tenderwise scanner and the Tenderwise workspace (the “Service”), provided by {company.name}. By using the Service you agree to them.</p>
      <h2>What Tenderwise does, and what it doesn’t</h2>
      <p>Tenderwise helps you find and organise requirements, deadlines and documents in tenders. It does not decide whether your bid is compliant. Every item links to its source so you can check it, and you are responsible for reading the tender and for what you submit. Tenderwise does not invent experience, certificates or figures, and you must review any draft before using it.</p>
      <h2>Your account and your team</h2>
      <ul><li>Keep sign-in details private and tell us about unauthorised access.</li><li>You are responsible for the people you invite and what they do in your workspace.</li><li>Upload only documents you are allowed to share with the Service.</li></ul>
      <h2>Acceptable use</h2>
      <p>Don’t use the Service to break the law or procurement rules, to upload malware, to probe or overload our systems, or to access another company’s workspace.</p>
      <h2>Your content</h2>
      <p>You keep all rights in the tenders and documents you upload and in your outputs. You give us permission to process them only to provide the Service to you.</p>
      <h2>Our content</h2>
      <p>The software, design and Tenderwise name belong to {company.name}. You may not copy or resell the Service.</p>
      <h2>Fees</h2>
      <p>The website scanner is free. Paid plans are agreed in writing with your company, including price, billing period and data retention.</p>
      <h2>Disclaimers</h2>
      <p>The Service is provided “as is”. Automated reading can miss or misclassify text, especially in poor scans. We do not promise that using Tenderwise will make a bid compliant or successful.</p>
      <h2>Liability</h2>
      <p>To the extent the law allows, we are not liable for lost contracts, profits or indirect losses, and our total liability for any claim is limited to the fees you paid us in the 12 months before the claim.</p>
      <h2>Ending use</h2>
      <p>You can stop using the Service at any time. We may suspend accounts that break these terms. On request we will export or delete your workspace content.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a className="underline" href={`mailto:${company.email}`}>{company.email}</a>. See also our <Link className="underline" to="/privacy">Privacy Policy</Link>.</p>
    </Doc>
  );
}

export function NotFound() {
  return (
    <section className="wrap grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="font-mono text-sm text-muted">p. 404 / 140</p>
        <h1 className="h-display mt-3 text-6xl">This page isn’t in the tender.</h1>
        <p className="mt-4 text-muted">The link may be old, or the page may have moved.</p>
        <Link to="/" className="btn-primary mt-8">Back to the home page</Link>
      </div>
    </section>
  );
}
