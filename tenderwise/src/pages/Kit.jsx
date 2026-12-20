import { useEffect, useRef, useState } from 'react';
import { Copy, Check, Download, AlertTriangle, Lock } from 'lucide-react';
import { Mark, Logo } from '../components/Logo.jsx';
import { company, founders, capabilities, awsServices } from '../data/company.js';
import { linkedin, businessDetails, activate, assumed, checklist } from '../data/kit.js';

function CopyBtn({ text, label = 'Copy' }) {
  const [ok, setOk] = useState(false);
  return (
    <button onClick={async () => { try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1500); } catch {} }}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-medium transition hover:border-ink active:scale-95" aria-label={`${label}: copy to clipboard`}>
      {ok ? <Check size={13} className="text-go" /> : <Copy size={13} />} {ok ? 'Copied' : label}
    </button>
  );
}

function Field({ label, value, limit, mono }) {
  return (
    <div className="rounded-xl border border-line bg-card p-4">
      <div className="flex items-center justify-between gap-3"><p className="font-mono text-[11px] text-muted">{label}{limit && <span className={value.length > limit ? ' text-stop' : ''}> · {value.length}/{limit}</span>}</p><CopyBtn text={value} /></div>
      <p className={`mt-2 whitespace-pre-line text-[15px] leading-relaxed ${mono ? 'font-mono text-sm' : ''}`}>{value}</p>
    </div>
  );
}

const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#161a17"/><path d="M18 12h20l10 10v30a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3V15a3 3 0 0 1 3-3z" fill="#f4f1ea"/><path d="M38 12v8a2 2 0 0 0 2 2h8" fill="#d9d2c2"/><rect x="20" y="27" width="22" height="3" rx="1.5" fill="#b9b2a2"/><rect x="19" y="34" width="25" height="7" rx="2" fill="#f2cf3c"/><rect x="21.5" y="36.5" width="16" height="2" rx="1" fill="#161a17"/><rect x="20" y="45" width="15" height="3" rx="1.5" fill="#b9b2a2"/><circle cx="46" cy="47" r="9" fill="#1e684a"/><path d="M41.8 47.2l2.9 2.9 5.6-5.8" stroke="#f4f1ea" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function loadMark() {
  return new Promise((res) => { const img = new Image(); img.onload = () => res(img); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(MARK_SVG); });
}
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function download(canvas, name) { canvas.toBlob((b) => { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(b), download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }, 'image/png'); }
function downloadText(text, name, type = 'image/svg+xml') { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([text], { type })), download: name }); a.click(); }

async function loadFonts() {
  await Promise.all(['600 20px "JetBrains Mono"', '600 66px "Fraunces Variable"', '400 23px "Inter Variable"', '500 16px "Inter Variable"'].map((f) => document.fonts.load(f).catch(() => {})));
  await document.fonts.ready;
}

async function drawBanner(c) {
  await loadFonts();
  const ctx = c.getContext('2d'); const W = 1584, H = 396; c.width = W; c.height = H;
  ctx.fillStyle = '#0f1613'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(236,233,224,.05)'; for (let x = 10; x < W; x += 22) for (let y = 10; y < H; y += 22) { ctx.beginPath(); ctx.arc(x, y, 1.1, 0, 7); ctx.fill(); }
  // Headline (kept right of LinkedIn's profile-photo zone, bottom-left)
  const X = 470;
  ctx.font = '600 25px "JetBrains Mono"'; ctx.fillStyle = '#a0a69e'; ctx.fillText('11:40 pm. The bid is due at noon.', X, 112);
  ctx.font = '600 66px "Fraunces Variable"'; ctx.fillStyle = '#ece9e0';
  ctx.fillText('Never lose a bid to', X, 186);
  const w1 = ctx.measureText('page 87').width;
  ctx.fillStyle = '#f2cf3c'; rr(ctx, X - 8, 208, w1 + 16, 64, 8); ctx.fill();
  ctx.fillStyle = '#161a17'; ctx.fillText('page 87', X, 256); ctx.fillStyle = '#ece9e0'; ctx.fillText(' again.', X + w1 + 6, 256);
  ctx.font = '400 23px "Inter Variable"'; ctx.fillStyle = '#a0a69e'; ctx.fillText('Every requirement. Every deadline. Nothing missed.', X, 312);
  ctx.font = '600 20px "JetBrains Mono"'; ctx.fillStyle = '#f2cf3c'; ctx.fillText('tenderwise.site', X, 350);
  // Product card on the right
  ctx.save(); ctx.translate(1170, 58); ctx.rotate(-0.035);
  ctx.fillStyle = '#17201c'; rr(ctx, -12, 10, 380, 290, 22); ctx.fill();
  ctx.fillStyle = '#f4f1ea'; rr(ctx, 0, 0, 380, 290, 22); ctx.fill();
  ctx.font = '600 15px "JetBrains Mono"'; ctx.fillStyle = '#606660'; ctx.fillText('Checklist · 7 pass/fail', 24, 38);
  const rows = [['Bid security, approved bank', 'p.87', true], ['Tax clearance, last 3 years', 'p.87', false], ['CAC + BPP IRR', 'p.87', true], ['PenCom, ITF, NSITF', 'p.87', true], ['Signed bid form', 'p.87', false]];
  rows.forEach(([t, p, done], n) => {
    const y = 62 + n * 44; ctx.fillStyle = '#fcfbf7'; rr(ctx, 18, y, 344, 36, 10); ctx.fill();
    ctx.beginPath(); ctx.arc(40, y + 18, 9, 0, 7); if (done) { ctx.fillStyle = '#1e684a'; ctx.fill(); } else { ctx.strokeStyle = '#c83b28'; ctx.lineWidth = 2.5; ctx.stroke(); }
    ctx.font = '500 16px "Inter Variable"'; ctx.fillStyle = '#161a17'; ctx.fillText(t, 60, y + 24);
    ctx.font = '500 13px "JetBrains Mono"'; ctx.fillStyle = '#606660'; ctx.fillText(p, 318, y + 23);
  });
  ctx.restore();
  // Logo top-right of the text block
  const img = await loadMark(); ctx.drawImage(img, X, 30, 38, 38);
  ctx.font = '600 26px "Fraunces Variable"'; ctx.fillStyle = '#ece9e0'; ctx.fillText('Tenderwise', X + 50, 58);
}

async function drawLogo(c, { dark = false, square = false } = {}) {
  await loadFonts(); const ctx = c.getContext('2d'); const img = await loadMark();
  if (square) { c.width = c.height = 400; ctx.drawImage(img, 0, 0, 400, 400); return; }
  c.width = 1200; c.height = 320; ctx.fillStyle = dark ? '#0f1613' : '#f4f1ea'; ctx.fillRect(0, 0, 1200, 320);
  ctx.drawImage(img, 120, 80, 160, 160); ctx.font = '600 128px "Fraunces Variable"'; ctx.fillStyle = dark ? '#ece9e0' : '#161a17'; ctx.fillText('Tenderwise', 320, 208);
}

function CanvasAsset({ draw, opts, name, className }) {
  const ref = useRef(null);
  useEffect(() => { draw(ref.current, opts); }, []);
  return (
    <div>
      <canvas ref={ref} className={`w-full rounded-xl border border-line ${className || ''}`} />
      <button onClick={() => download(ref.current, name)} className="btn-ghost mt-3 !py-2 text-sm"><Download size={15} /> {name}</button>
    </div>
  );
}

const SECTIONS = [['brand', 'Logo & brand'], ['banner', 'LinkedIn banner'], ['linkedin', 'LinkedIn profile'], ['activate', 'AWS Activate'], ['details', 'Business record'], ['check', 'Before you submit']];

export default function Kit() {
  const [done, setDone] = useState({});
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem('tw-kit-check') || '{}')); } catch {} }, []);
  const toggle = (k) => { const n = { ...done, [k]: !done[k] }; setDone(n); try { localStorage.setItem('tw-kit-check', JSON.stringify(n)); } catch {} };
  const allAnswers = activate.map((x) => `${x.q}\n${x.a.join(' | ')}\nReason: ${x.why}`).join('\n\n');

  return (
    <div className="wrap py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow flex items-center gap-2"><Lock size={13} /> Application kit · not linked from the site · noindex</p>
          <h1 className="h-display mt-3 text-5xl">Everything to finish the application.</h1>
          <p className="mt-4 max-w-2xl text-muted">Logo, banner, LinkedIn profile, AWS Activate answers and the business record, all from the same source as the website. Copy or download each piece.</p>
        </div>
        <Logo />
      </div>
      <nav aria-label="Kit sections" className="sticky top-16 z-30 -mx-2 mt-8 flex gap-1 overflow-x-auto bg-paper/90 px-2 py-3 backdrop-blur">
        {SECTIONS.map(([k, l]) => <a key={k} href={`#${k}`} className="shrink-0 rounded-full border border-line px-3 py-1.5 text-sm hover:border-ink">{l}</a>)}
      </nav>

      <section id="brand" className="mt-10 scroll-mt-32">
        <h2 className="font-display text-3xl">Logo & brand</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="panel p-5"><p className="font-mono text-xs text-muted">Profile logo, 400 × 400 (LinkedIn logo)</p><div className="mx-auto mt-4 max-w-[220px]"><CanvasAsset draw={drawLogo} opts={{ square: true }} name="tenderwise-logo-400.png" /></div><button onClick={() => downloadText(MARK_SVG, 'tenderwise-mark.svg')} className="btn-ghost mt-2 !py-2 text-sm"><Download size={15} /> tenderwise-mark.svg</button></div>
          <div className="panel p-5"><p className="font-mono text-xs text-muted">Wordmark, light</p><div className="mt-4"><CanvasAsset draw={drawLogo} opts={{}} name="tenderwise-wordmark-light.png" /></div></div>
          <div className="panel p-5"><p className="font-mono text-xs text-muted">Wordmark, dark</p><div className="mt-4"><CanvasAsset draw={drawLogo} opts={{ dark: true }} name="tenderwise-wordmark-dark.png" /></div></div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[['Paper', '#F4F1EA'], ['Ink', '#161A17'], ['Night', '#0F1613'], ['Highlighter', '#F2CF3C'], ['Disqualify red', '#C83B28'], ['Complies green', '#1E684A']].map(([n, h]) => (
            <div key={h} className="overflow-hidden rounded-xl border border-line bg-card"><div className="h-16" style={{ background: h }} /><div className="flex items-center justify-between p-3"><div><p className="text-sm font-medium">{n}</p><p className="font-mono text-xs text-muted">{h}</p></div><CopyBtn text={h} label="Hex" /></div></div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">Type: Fraunces (headlines), Inter (text), JetBrains Mono (page references). The highlighter mark on “page 87” is the brand’s signature: use it once per layout.</p>
      </section>

      <section id="banner" className="mt-16 scroll-mt-32">
        <h2 className="font-display text-3xl">LinkedIn banner · 1584 × 396</h2>
        <p className="mt-2 text-muted">Text sits right of the bottom-left zone where LinkedIn places the logo. Download and upload as the company page cover.</p>
        <div className="mt-6"><CanvasAsset draw={drawBanner} name="tenderwise-linkedin-banner-1584x396.png" /></div>
      </section>

      <section id="linkedin" className="mt-16 scroll-mt-32">
        <h2 className="font-display text-3xl">LinkedIn company profile</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <Field label="Name" value={linkedin.name} /><Field label="Website" value={linkedin.url} />
          <Field label="Public URL (supplied)" value={linkedin.publicUrl} mono /><Field label="Industry" value={linkedin.industry} />
          <Field label="Company size (verify)" value={linkedin.size} /><Field label="Company type" value={linkedin.type} />
          <Field label="Founded" value={linkedin.founded} /><Field label="Headquarters" value={linkedin.hq} />
        </div>
        <div className="mt-3 grid gap-3">
          <Field label="Tagline" value={linkedin.tagline} limit={120} />
          <Field label="Overview" value={linkedin.overview} limit={2000} />
          <Field label={`Specialties (${linkedin.specialties.length} of 20)`} value={linkedin.specialties.join(', ')} />
        </div>
      </section>

      <section id="activate" className="mt-16 scroll-mt-32">
        <div className="flex flex-wrap items-end justify-between gap-3"><h2 className="font-display text-3xl">AWS Activate answers</h2><CopyBtn text={allAnswers} label="Copy all answers" /></div>
        <p className="mt-2 text-muted">Options are spelled exactly as the form lists them. Items marked “check” need your confirmation.</p>
        <ol className="mt-6 space-y-3">
          {activate.map((x) => (
            <li key={x.q} className={`rounded-xl border bg-card p-4 ${x.flag ? 'border-mark' : 'border-line'}`}>
              <div className="flex flex-wrap items-start justify-between gap-3"><p className="font-medium">{x.q} {x.flag && <span className="ml-2 rounded-full bg-mark/30 px-2 py-0.5 text-[11px]">check</span>}</p><CopyBtn text={x.a.join(x.a.length > 1 ? ', ' : '')} /></div>
              <div className="mt-3 flex flex-wrap gap-1.5">{x.a.map((a) => <span key={a} className={`rounded-lg bg-paper px-2.5 py-1 text-sm ${x.a.length === 1 && a.length > 60 ? 'block w-full leading-relaxed' : ''}`}>{a}</span>)}</div>
              <p className="mt-2 text-sm text-muted">{x.why}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-2xl border border-mark bg-mark/10 p-5">
          <p className="flex items-center gap-2 font-medium"><AlertTriangle size={17} /> Assumed: double-check before submitting</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">{assumed.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </section>

      <section id="details" className="mt-16 scroll-mt-32">
        <h2 className="font-display text-3xl">Business record</h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-line">
          <table className="w-full text-left text-sm"><tbody>
            {businessDetails.map(([k, v]) => <tr key={k} className="border-b border-line last:border-0"><th className="w-1/3 bg-card p-3 align-top font-medium">{k}</th><td className="p-3"><div className="flex items-start justify-between gap-3"><span>{v}</span><CopyBtn text={v} /></div></td></tr>)}
          </tbody></table>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="panel p-5"><p className="font-medium">Founders</p><ul className="mt-3 space-y-3 text-sm">{founders.map((f) => <li key={f.name} className="flex items-center justify-between gap-2"><span><b>{f.name}</b>, {f.role} · cousins</span><span className="flex items-center gap-2"><span className="font-mono text-xs">{f.email}</span><CopyBtn text={f.email} /></span></li>)}</ul><p className="mt-4 text-sm text-muted">Business email: {company.email} · LinkedIn: {company.linkedin}</p></div>
          <div className="panel p-5"><p className="font-medium">Product truth table</p><ul className="mt-3 space-y-2 text-sm">{capabilities.map((c) => <li key={c.name} className="flex items-start gap-2"><span className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[11px] ${c.status === 'live' ? 'bg-go/15 text-go' : 'bg-ink/10'}`}>{c.status === 'live' ? 'Live' : 'In build'}</span>{c.name}</li>)}</ul></div>
        </div>
        <div className="mt-6 panel p-5"><p className="font-medium">AWS services, as listed on the website</p><ul className="mt-3 space-y-1.5 text-sm">{awsServices.map((s) => <li key={s.name}><b>{s.name}:</b> {s.purpose}</li>)}</ul></div>
      </section>

      <section id="check" className="mt-16 scroll-mt-32">
        <h2 className="font-display text-3xl">Before you submit</h2>
        <ul className="mt-6 space-y-2">
          {checklist.map((c, n) => (
            <li key={c}><label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-card p-4"><input type="checkbox" checked={!!done[n]} onChange={() => toggle(n)} className="mt-1 h-4 w-4 accent-[#1e684a]" /><span className={done[n] ? 'text-muted line-through' : ''}>{c}</span></label></li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">Ticks are saved in this browser only.</p>
      </section>
    </div>
  );
}
