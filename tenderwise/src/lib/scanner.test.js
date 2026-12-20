import { describe, it, expect } from 'vitest';
import { scanTender, classify } from './scanner.js';
import { sampleTender } from '../data/sample.js';

describe('scanTender', () => {
  const r = scanTender(sampleTender.pages);
  it('finds the page 87 disqualifier first', () => {
    expect(r.requirements[0].kind).toBe('passfail');
    expect(r.requirements.some((q) => q.page === 87 && /will not be considered/.test(q.text))).toBe(true);
  });
  it('detects Nigerian compliance documents with pages', () => {
    const keys = r.documents.map((d) => d.key);
    for (const k of ['security', 'tcc', 'cac', 'bpp', 'pension', 'itf', 'nsitf', 'accounts', 'affidavit']) expect(keys).toContain(k);
    expect(r.documents.find((d) => d.key === 'tcc').pages).toEqual([87]);
  });
  it('labels dates', () => {
    const d = r.dates.find((x) => x.date === '14 January 2027');
    expect(d.label).toBe('Submission deadline');
    expect(r.dates.some((x) => x.label === 'Clarification window')).toBe(true);
  });
  it('classifies', () => {
    expect(classify('Technical proposals will be scored out of 70 points.')).toBe('scored');
    expect(classify('Bidders should attend the site visit.')).toBe('optional');
    expect(classify('The contractor shall provide a 12-month defects liability period.')).toBe('required');
  });
});
