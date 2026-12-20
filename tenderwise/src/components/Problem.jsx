import { useState } from 'react';
import { useInView } from '../lib/hooks.js';
import { FileWarning, CalendarX, FileX2, Users } from 'lucide-react';

const CAUSES = [
  { icon: FileX2, title: 'A missing document', body: 'Bid security, tax clearance, CAC, BPP IRR, PenCom, ITF, NSITF, a sworn affidavit. One missing certificate makes the whole bid non-responsive.' },
  { icon: CalendarX, title: 'A date nobody tracked', body: 'Clarification windows close weeks before submission. Addenda move deadlines and change BOQ formats after you’ve started.' },
  { icon: FileWarning, title: 'A form not signed', body: 'Bid submission forms, price schedules and declarations must be signed and stamped in the format given, or they don’t count.' },
  { icon: Users, title: 'Two tired people', body: 'Most SMEs don’t have a bid team. The work lands on an owner and one engineer, the night before it’s due.' },
];

export default function Problem() {
  const [ref, inView] = useInView({ threshold: 0.25 });
  const [hover, setHover] = useState(null);
  return (
    <section id="problem" className="py-24 md:py-32" aria-labelledby="problem-h">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow reveal">The problem</p>
          <h2 id="problem-h" className="h-display reveal mt-4 text-4xl md:text-5xl">Companies rarely lose because their offer was weak.</h2>
          <p className="reveal mt-6 text-lg leading-relaxed text-muted">They lose because they missed something. One mandatory requirement buried in a long document, one form, one deadline, one “shall”. Public tenders are evaluated pass/fail first, and a bid that fails the mandatory check is often set aside before anyone scores the technical proposal.</p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {CAUSES.map(({ icon: Icon, title, body }, i) => (
              <article key={title} className="reveal rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-1 hover:border-ink/40" style={{ '--d': `${i * 80}ms` }}>
                <Icon size={20} className="text-stop" />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7" ref={ref}>
          <div className="panel p-5 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-display text-2xl">140 pages. One that matters most.</p>
              <p className="font-mono text-xs text-muted">{hover ? `Page ${hover}` : 'Hover a page'}</p>
            </div>
            <div className="mt-5 grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1 sm:gap-1.5" role="img" aria-label="A 140-page tender where 139 pages were read and page 87 was missed">
              {Array.from({ length: 140 }, (_, i) => {
                const p = i + 1; const key = p === 87;
                return (
                  <span key={p} onMouseEnter={() => setHover(p)} onMouseLeave={() => setHover(null)}
                    className={`aspect-[3/4] rounded-[3px] transition-all duration-500 ${key ? (inView ? 'bg-stop ring-2 ring-stop/40 ring-offset-2 ring-offset-card animate-pulse' : 'bg-line') : inView ? 'bg-ink/80' : 'bg-line'}`}
                    style={{ transitionDelay: inView ? `${(i % 14) * 25 + Math.floor(i / 14) * 40}ms` : '0ms' }} />
                );
              })}
            </div>
            <div className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-3">
              <div><p className="font-display text-3xl">139</p><p className="text-sm text-muted">pages the team read</p></div>
              <div><p className="font-display text-3xl text-stop">1</p><p className="text-sm text-muted">clause that ended the bid</p></div>
              <div><p className="font-display text-3xl">0</p><p className="text-sm text-muted">points scored for the proposal</p></div>
            </div>
            <p className="mt-4 text-xs text-muted">Illustration of the scenario above, not a customer record.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
