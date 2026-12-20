import { useEffect, useState } from 'react';
import { Play, Pause, Database, ScanText, Workflow, Brain, MonitorSmartphone, Activity, ShieldCheck, Gauge, ArrowRight, UserCheck, Quote, Ban } from 'lucide-react';
import { awsServices } from '../data/company.js';
import { Link } from '../lib/router.jsx';

const STAGES = [
  {
    key: 'collect', n: 'Collect', icon: Database, services: ['Amazon S3'],
    what: 'The tender PDF, its addenda and the BOQ template are uploaded straight to S3 with a short-lived signed URL, into a folder that belongs to one company’s workspace.',
    payload: `PUT s3://tw-tenders/ws_adeyemi/T-014/tender.pdf
Content-Type: application/pdf
Size: 18.4 MB · 140 pages
x-amz-server-side-encryption: aws:kms`,
    security: 'Uploads go directly to S3 through pre-signed URLs, never through our servers. Each workspace has its own prefix, objects are encrypted with AWS KMS, and lifecycle rules delete tenders after the retention period the customer chooses.',
    scale: 'Storage is billed per GB stored, and a tender is usually a few megabytes. Lifecycle rules keep old tenders from piling up.',
  },
  {
    key: 'read', n: 'Read', icon: ScanText, services: ['Amazon Textract'],
    what: 'Textract reads every page, typed or scanned, including tables and forms, and returns each line with its page number and position. That page number travels with the clause to the end.',
    payload: `{
  "BlockType": "LINE",
  "Page": 87,
  "Text": "Bids must include a bid security from an approved bank",
  "Confidence": 99.1,
  "Geometry": { "BoundingBox": { "Top": 0.412, "Left": 0.118 } }
}`,
    security: 'Documents are processed in the same AWS Region as the workspace. We apply an AWS Organizations AI services opt-out policy so tender content is not used to improve AWS services.',
    scale: 'The asynchronous Textract API handles long tenders page by page. Typed PDFs skip Textract and use their own text layer, so we only pay for pages that need reading.',
  },
  {
    key: 'process', n: 'Process', icon: Workflow, services: ['AWS Step Functions', 'AWS Lambda'],
    what: 'A Step Functions workflow runs each tender through split, analyse and assemble. Lambda functions break pages into clauses, find requirement language, dates and compliance documents, and batch clauses for the AI step.',
    payload: `{
  "tender": "T-014",
  "clause": "87.1",
  "page": 87,
  "text": "Bids must include a bid security… Incomplete submissions will not be considered.",
  "signals": ["must", "will not be considered"],
  "documents": ["bid_security", "tax_clearance"],
  "rule_kind": "passfail"
}`,
    security: 'Each Lambda function has its own IAM role with access to one bucket prefix and one table, nothing more. Every step is logged, so we can show which run produced which checklist item.',
    scale: 'A Map state processes page batches in parallel, so a 140-page tender takes about as long as a 20-page one. Failed pages retry on their own instead of failing the tender.',
  },
  {
    key: 'understand', n: 'Understand', icon: Brain, services: ['Amazon Bedrock'],
    what: 'Claude on Amazon Bedrock reads each batch of clauses, classifies them as pass/fail, required, scored or optional, extracts points and weights, and drafts the response outline. Every answer must quote its source clause and page or it is discarded.',
    payload: `{
  "clause": "87.1",
  "page": 87,
  "kind": "passfail",
  "requirement": "Bid security from an approved bank",
  "quote": "Bids must include a bid security from an approved bank",
  "agrees_with_rules": true
}`,
    security: 'Amazon Bedrock does not use prompts or outputs to train models, and they are not shared with model providers. Only clause text is sent, never the whole document with company files.',
    scale: 'Billed per token. Sending clauses instead of full pages, and skipping boilerplate, keeps the cost per tender low and predictable.',
  },
  {
    key: 'deliver', n: 'Deliver', icon: MonitorSmartphone, services: ['Amazon DynamoDB', 'Amazon Cognito', 'Amazon API Gateway', 'Amazon Simple Email Service'],
    what: 'Requirements, owners and statuses are stored in DynamoDB. The web app reads them through API Gateway, team members sign in with Cognito, and SES emails owners when a document is due.',
    payload: `PK  WS#adeyemi#T-014
SK  REQ#87.1#bid_security
kind      passfail
owner     Bidemi
status    done
approved  2027-01-06T09:14Z by Bidemi`,
    security: 'Cognito user pools sign each person in; every API call is authorised against their workspace. DynamoDB encrypts data at rest, and each approval is written to an audit trail.',
    scale: 'DynamoDB on-demand and API Gateway scale to the week before a big deadline and back down after, with no servers to size.',
  },
];

const LENSES = [['flow', 'What happens', Workflow], ['data', 'The data', Database], ['security', 'Security', ShieldCheck], ['scale', 'Cost & scale', Gauge]];

export default function Aws() {
  const [i, setI] = useState(0);
  const [lens, setLens] = useState('flow');
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((x) => { if (x >= STAGES.length - 1) { setPlaying(false); return x; } return x + 1; }), 2600);
    return () => clearInterval(id);
  }, [playing]);
  const S = STAGES[i];

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-12 md:pt-20" aria-labelledby="aws-page-h">
        <div className="paper-grain absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="wrap relative">
          <p className="eyebrow reveal">Technology</p>
          <h1 id="aws-page-h" className="h-display reveal mt-4 max-w-4xl text-[42px] sm:text-6xl">How We Use Amazon Web Services</h1>
          <p className="reveal mt-6 max-w-3xl text-lg leading-relaxed text-muted">
            Clause 87.1 is one sentence on one page of a 140-page tender. If it is lost anywhere between the upload and the checklist, a bid is lost with it. So instead of a list of logos, follow that sentence through the AWS architecture of the Tenderwise workspace and see what each service does to it. The scanner on our home page runs in your browser today; this is the architecture the bid workspace is built on.
          </p>
        </div>
      </section>

      <section className="pb-24" aria-label="Follow clause 87.1 through the architecture">
        <div className="wrap">
          <div className="panel overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4 sm:px-6">
              <div className="flex items-center gap-3">
                <button onClick={() => { if (i === STAGES.length - 1) setI(0); setPlaying(!playing); }} className="btn-primary !px-4 !py-2 text-sm" aria-pressed={playing}>{playing ? <Pause size={16} /> : <Play size={16} />} {playing ? 'Pause' : 'Play the journey'}</button>
                <span className="hidden font-mono text-xs text-muted sm:inline">clause 87.1 · page 87</span>
              </div>
              <div role="tablist" aria-label="Lens" className="flex flex-wrap gap-1 rounded-full bg-paper p-1">
                {LENSES.map(([k, l, I]) => <button key={k} role="tab" aria-selected={lens === k} onClick={() => setLens(k)} className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] transition ${lens === k ? 'bg-ink text-paper' : 'text-muted hover:text-ink'}`}><I size={14} />{l}</button>)}
              </div>
            </div>

            {/* Pipeline */}
            <div className="relative px-4 pb-4 pt-8 sm:px-6">
              <svg className="absolute left-0 top-[64px] hidden h-4 w-full md:block" preserveAspectRatio="none" viewBox="0 0 100 4" aria-hidden="true">
                <line x1="10" y1="2" x2="90" y2="2" stroke="rgb(var(--line))" strokeWidth="0.6" />
                <line x1="10" y1="2" x2={10 + (80 * i) / (STAGES.length - 1)} y2="2" stroke="rgb(var(--go))" strokeWidth="0.6" className="transition-all duration-700" />
                <line x1="10" y1="2" x2="90" y2="2" stroke="rgb(var(--ink) / .35)" strokeWidth="0.3" className="flow-dash" />
              </svg>
              <ol className="relative grid grid-cols-5 gap-2">
                {STAGES.map((s, n) => (
                  <li key={s.key} className="flex flex-col items-center text-center">
                    <button onClick={() => { setPlaying(false); setI(n); }} aria-current={i === n ? 'step' : undefined} aria-label={`Stage ${n + 1}: ${s.n}`}
                      className={`relative grid h-14 w-14 place-items-center rounded-2xl border-2 transition-all duration-500 sm:h-16 sm:w-16 ${n === i ? 'scale-110 border-ink bg-ink text-paper shadow-page' : n < i ? 'border-go bg-go/10 text-go' : 'border-line bg-card text-muted hover:border-ink'}`}>
                      <s.icon size={24} />
                      {n === i && <span className="absolute -right-1.5 -top-1.5 h-4 w-4 rounded-full bg-mark ring-4 ring-card" />}
                    </button>
                    <span className={`mt-3 text-[13px] font-medium sm:text-sm ${n === i ? '' : 'text-muted'}`}>{s.n}</span>
                    <span className="hidden font-mono text-[10px] text-muted lg:block">{s.services[0].replace('Amazon ', '').replace('AWS ', '')}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex items-center gap-2 rounded-xl border border-dashed border-line px-3 py-2 text-xs text-muted"><Activity size={14} className="shrink-0 text-go" /> Amazon CloudWatch watches every stage: processing time per tender, failed pages and model cost, with alarms before a deadline is at risk.</div>
            </div>

            {/* Stage detail */}
            <div key={i + lens} className="grid gap-0 border-t border-line lg:grid-cols-2" style={{ animation: 'fadeUp .5s cubic-bezier(.23,1,.32,1) both' }}>
              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs text-muted">Stage {i + 1} of {STAGES.length}</p>
                <h2 className="mt-2 font-display text-3xl">{S.n}</h2>
                <div className="mt-3 flex flex-wrap gap-2">{S.services.map((x) => <span key={x} className="chip">{x}</span>)}</div>
                <p className="mt-5 text-[17px] leading-relaxed">{lens === 'security' ? S.security : lens === 'scale' ? S.scale : S.what}</p>
                <div className="mt-8 flex gap-2">
                  <button disabled={i === 0} onClick={() => setI(i - 1)} className="btn-ghost !py-2 text-sm disabled:opacity-40">Previous</button>
                  <button disabled={i === STAGES.length - 1} onClick={() => setI(i + 1)} className="btn-primary !py-2 text-sm disabled:opacity-40">Next stage <ArrowRight size={15} /></button>
                </div>
              </div>
              <div className="bg-night p-6 font-mono text-[12.5px] leading-relaxed text-[#d8d5cc] sm:p-8">
                <div className="mb-4 flex items-center justify-between text-[11px] text-[#a0a69e]"><span>{lens === 'data' || lens === 'flow' ? 'Clause 87.1 at this stage' : lens === 'security' ? 'Controls at this stage' : 'What drives cost here'}</span><span className="rounded bg-white/10 px-2 py-0.5">sample</span></div>
                {lens === 'security' ? (
                  <ul className="space-y-3 font-sans text-sm">{S.security.split('. ').filter(Boolean).map((x) => <li key={x} className="flex gap-2"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#58be8c]" />{x.replace(/\.$/, '')}.</li>)}</ul>
                ) : lens === 'scale' ? (
                  <ul className="space-y-3 font-sans text-sm">{S.scale.split('. ').filter(Boolean).map((x) => <li key={x} className="flex gap-2"><Gauge size={16} className="mt-0.5 shrink-0 text-[#f2cf3c]" />{x.replace(/\.$/, '')}.</li>)}</ul>
                ) : (
                  <pre className="overflow-x-auto whitespace-pre-wrap">{S.payload.split('\n').map((l, n) => <span key={n} className="block" style={{ animation: `fadeUp .4s ease ${n * 40}ms both` }}>{l.includes('87') ? <span className="bg-[#f2cf3c]/20 text-[#f2cf3c]">{l}</span> : l}</span>)}</pre>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-card/50 py-24" aria-labelledby="guard-h">
        <div className="wrap">
          <h2 id="guard-h" className="h-display reveal max-w-3xl text-4xl md:text-5xl">Three rules the architecture enforces.</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[[Quote, 'No citation, no checklist item', 'Every AI answer must quote the clause and page it came from. Answers without a matching quote in the Textract output are dropped, not shown.'], [UserCheck, 'A person approves every item', 'Bedrock suggests. Your team confirms, changes or rejects each requirement, and the approval is recorded in DynamoDB with a name and time.'], [Ban, 'Nothing is invented', 'The model is instructed to draft structure only. Experience, certificates, prices and figures come from the customer’s own documents, never from the model.']].map(([I, t, b], n) => (
              <article key={t} className="reveal panel p-6" style={{ '--d': `${n * 90}ms` }}><I className="text-go" /><h3 className="mt-4 font-display text-xl">{t}</h3><p className="mt-2 text-muted">{b}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" aria-labelledby="svc-h">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><h2 id="svc-h" className="h-display reveal text-4xl">Every service, and why it’s there.</h2><p className="reveal mt-4 text-muted">Ten services, each with one job. No service is in this list that the product doesn’t need.</p><Link to="/#scanner" className="btn-primary reveal mt-8">Try the scanner <ArrowRight size={16} /></Link></div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {awsServices.map((s, n) => (
              <li key={s.name} className="reveal rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-0.5 hover:border-ink/40" style={{ '--d': `${(n % 2) * 60}ms` }}><p><b className="font-semibold">{s.name}:</b> <span className="text-muted">{s.purpose}</span></p></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
