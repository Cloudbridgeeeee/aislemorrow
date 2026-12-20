// The Tenderwise tender scanner. Pure functions, no network: it runs in the
// visitor's browser on text taken from their PDF, page by page.

const REQ = /\b(must|shall|is required|are required|is mandatory|are mandatory|mandatory|compulsory|will be disqualified|disqualif\w*|will not be considered|will be rejected|failure to|non-responsive|should|is expected to|are expected to|may be considered|preferred|desirable)\b/i;

const PASS_FAIL = /(disqualif|will not be considered|will be rejected|non-responsive|mandatory|compulsory|failure to|shall be rejected|automatically|incomplete submissions?)/i;
const SCORED = /(score|scored|points|marks|weight(ing)?|evaluat\w+ (on|against|criteria)|\d+\s?%|percent)/i;
const OPTIONAL = /\b(should|may be considered|preferred|desirable|is expected to|are expected to|advantage)\b/i;

export const DOCS = [
  { key: 'cac', label: 'CAC registration', re: /(corporate affairs commission|\bCAC\b|certificate of incorporation|form CAC)/i },
  { key: 'tcc', label: 'Tax clearance certificate', re: /(tax clearance|\bTCC\b)/i },
  { key: 'pension', label: 'Pension compliance (PenCom)', re: /(pencom|pension (clearance|compliance)|national pension commission)/i },
  { key: 'itf', label: 'ITF compliance certificate', re: /(industrial training fund|\bITF\b)/i },
  { key: 'nsitf', label: 'NSITF compliance certificate', re: /(nsitf|social insurance trust fund)/i },
  { key: 'bpp', label: 'BPP registration (IRR)', re: /(interim registration report|\bIRR\b|bureau of public procurement|\bBPP\b)/i },
  { key: 'security', label: 'Bid security', re: /(bid security|bid bond|bid[- ]securing declaration|tender security)/i },
  { key: 'accounts', label: 'Audited accounts', re: /(audited (financial )?(accounts|statements))/i },
  { key: 'affidavit', label: 'Sworn affidavit', re: /(sworn affidavit|affidavit)/i },
  { key: 'bank', label: 'Bank reference letter', re: /(bank reference|reference letter from (a|its|the) bank|evidence of financial capability)/i },
  { key: 'coren', label: 'Professional registration (COREN etc.)', re: /(\bCOREN\b|council for the regulation of engineering|professional registration)/i },
  { key: 'experience', label: 'Evidence of similar jobs', re: /(similar (jobs|projects|contracts)|letters? of award|job completion certificates?)/i },
  { key: 'forms', label: 'Signed bid forms', re: /(bid submission form|form of (tender|bid)|bid form|price schedule|bill of quantities|\bBOQ\b)/i },
  { key: 'poa', label: 'Power of attorney', re: /(power of attorney)/i },
];

const MONTHS = 'January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec';
const DATE = new RegExp(
  `(\\b\\d{1,2}(?:st|nd|rd|th)?\\s+(?:${MONTHS}),?\\s+\\d{4}\\b|\\b(?:${MONTHS})\\s+\\d{1,2}(?:st|nd|rd|th)?,?\\s+\\d{4}\\b|\\b\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{4}\\b)`,
  'gi',
);
const DATE_KIND = [
  ['Submission deadline', /(deadline|closing|close|submission|submitted|returned|delivered) /i],
  ['Bid opening', /(opening|opened)/i],
  ['Clarification window', /(clarification|enquir|inquir|questions)/i],
  ['Site visit / pre-bid meeting', /(site visit|pre-bid|prebid|inspection)/i],
  ['Bid validity', /(validity|valid (for|until))/i],
];

export function splitSentences(text) {
  return text
    .replace(/\s+/g, ' ')
    .split(/(?<=[.;:!?])\s+(?=[A-Z(•\-\d])/)
    .map((s) => s.trim())
    .filter((s) => s.length > 12);
}

export function classify(sentence) {
  if (PASS_FAIL.test(sentence)) return 'passfail';
  if (SCORED.test(sentence)) return 'scored';
  if (OPTIONAL.test(sentence)) return 'optional';
  return 'required';
}

export const KIND_LABEL = {
  passfail: 'Pass / fail',
  required: 'Required',
  scored: 'Scored',
  optional: 'Optional',
};

/**
 * pages: [{ page: number, text: string }]
 * returns { requirements, documents, dates, stats }
 */
export function scanTender(pages) {
  const requirements = [];
  const docMap = new Map();
  const dates = [];
  let id = 0;

  for (const { page, text } of pages) {
    for (const sentence of splitSentences(text)) {
      const m = sentence.match(REQ);
      if (m) {
        requirements.push({
          id: ++id,
          page,
          text: sentence.length > 420 ? sentence.slice(0, 417) + '…' : sentence,
          kind: classify(sentence),
          keyword: m[0],
        });
      }
      for (const d of DOCS) {
        if (d.re.test(sentence)) {
          const entry = docMap.get(d.key) || { key: d.key, label: d.label, pages: new Set(), mandatory: false };
          entry.pages.add(page);
          if (PASS_FAIL.test(sentence) || /\b(must|shall|required)\b/i.test(sentence)) entry.mandatory = true;
          docMap.set(d.key, entry);
        }
      }
      for (const found of sentence.matchAll(DATE)) {
        const kind = DATE_KIND.find(([, re]) => re.test(sentence));
        dates.push({ date: found[0], page, label: kind ? kind[0] : 'Date mentioned', context: sentence.length > 200 ? sentence.slice(0, 197) + '…' : sentence });
      }
    }
  }

  const order = { passfail: 0, required: 1, scored: 2, optional: 3 };
  requirements.sort((a, b) => order[a.kind] - order[b.kind] || a.page - b.page);

  const documents = [...docMap.values()]
    .map((d) => ({ ...d, pages: [...d.pages].sort((a, b) => a - b) }))
    .sort((a, b) => Number(b.mandatory) - Number(a.mandatory));

  const counts = requirements.reduce((acc, r) => ((acc[r.kind] = (acc[r.kind] || 0) + 1), acc), {});
  return {
    requirements,
    documents,
    dates,
    stats: { pages: pages.length, requirements: requirements.length, passfail: counts.passfail || 0, scored: counts.scored || 0, documents: documents.length, dates: dates.length },
  };
}

export async function pdfToPages(file, onProgress) {
  const pdfjs = await import('pdfjs-dist/build/pdf.mjs');
  const workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  const data = new Uint8Array(await file.arrayBuffer());
  const doc = await pdfjs.getDocument({ data }).promise;
  const pages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const p = await doc.getPage(i);
    const content = await p.getTextContent();
    pages.push({ page: i, text: content.items.map((it) => ('str' in it ? it.str : '')).join(' ') });
    onProgress?.(i, doc.numPages);
  }
  return pages;
}
