// Sample data only. The tender, the agency and the company below are fictional.

export const sampleTender = {
  title: 'Electrical and mechanical installation works, new outpatient block',
  buyer: 'Riverbend General Hospital Board (fictional)',
  ref: 'RGHB/EM/2027/014',
  pages: [
    {
      page: 3,
      text: 'Invitation to tender. The Riverbend General Hospital Board invites sealed bids from competent contractors for electrical and mechanical installation works at the new outpatient block. Bids shall be submitted in one original and two copies, in sealed envelopes clearly marked with the tender reference. The deadline for submission is 14 January 2027 at 12:00 noon. Bids will be opened on 14 January 2027 at 12:30 pm in the presence of bidders who choose to attend.',
    },
    {
      page: 12,
      text: 'Clarification. Bidders requiring clarification of the bidding documents must submit questions in writing no later than 3 January 2027. A non-mandatory site visit is scheduled for 22 December 2026 at 10:00 am. Bidders should attend the site visit. Bids must remain valid for a period of 90 days after the deadline for submission.',
    },
    {
      page: 41,
      text: 'Technical evaluation. Technical proposals will be scored out of 70 points. Methodology and work programme carry 25 points. Evidence of similar jobs completed in the last five years, supported by letters of award and job completion certificates, carries 20 points. Qualified personnel, including a COREN-registered electrical engineer, carry 15 points. Equipment owned or leased carries 10 points.',
    },
    {
      page: 63,
      text: 'Specifications. All cables shall comply with NIS standards and shall be supplied with test certificates. The contractor shall provide a 12-month defects liability period. Bidders may propose energy-efficient alternatives, which may be considered at the discretion of the Board.',
    },
    {
      page: 87,
      text: 'Mandatory requirements. Bids must include a bid security of 2% of the bid price from an approved bank and an updated tax clearance certificate for the last three years. Bidders must also submit evidence of registration with the Corporate Affairs Commission (CAC), a current Interim Registration Report (IRR) from the Bureau of Public Procurement, and current PenCom, ITF and NSITF compliance certificates. Incomplete submissions will not be considered. Any bidder who fails to sign the bid submission form will be disqualified.',
    },
    {
      page: 102,
      text: 'Financial capacity. Bidders shall submit audited accounts for the last three years and a reference letter from a bank. A sworn affidavit disclaiming any conflict of interest is required. Failure to provide the priced bill of quantities in the format given will render the bid non-responsive.',
    },
  ],
};

export const workspace = {
  company: 'Adeyemi Electromech Ltd (sample)',
  tenders: [
    { id: 'T-014', title: 'E&M installation, outpatient block', buyer: 'Riverbend General Hospital Board', due: '2027-01-14', pages: 140, ready: 72, value: '₦184.6m', stage: 'In review' },
    { id: 'T-011', title: 'Solar street lighting, phase 2', buyer: 'Lagoon City Works Dept.', due: '2027-01-29', pages: 96, ready: 41, value: '₦62.0m', stage: 'Drafting' },
    { id: 'T-009', title: 'HVAC servicing, 3-year framework', buyer: 'Northgate Industrial Park', due: '2027-02-10', pages: 58, ready: 18, value: 'Rate-based', stage: 'Reading' },
    { id: 'T-006', title: 'Generator supply and installation', buyer: 'Harbourline Logistics Plc', due: '2026-12-05', pages: 34, ready: 100, value: '₦27.4m', stage: 'Submitted' },
  ],
  requirements: [
    { id: 'R-01', page: 87, clause: '87.1', kind: 'passfail', text: 'Bid security of 2% of bid price from an approved bank', owner: 'Bidemi', status: 'done', doc: 'security' },
    { id: 'R-02', page: 87, clause: '87.1', kind: 'passfail', text: 'Tax clearance certificate for the last three years', owner: 'Tolu', status: 'missing', doc: 'tcc' },
    { id: 'R-03', page: 87, clause: '87.2', kind: 'passfail', text: 'CAC registration evidence', owner: 'Tolu', status: 'done', doc: 'cac' },
    { id: 'R-04', page: 87, clause: '87.2', kind: 'passfail', text: 'Current BPP Interim Registration Report (IRR)', owner: 'Tolu', status: 'progress', doc: 'bpp' },
    { id: 'R-05', page: 87, clause: '87.2', kind: 'passfail', text: 'PenCom, ITF and NSITF compliance certificates', owner: 'Chidi', status: 'progress', doc: 'pension' },
    { id: 'R-06', page: 87, clause: '87.4', kind: 'passfail', text: 'Signed bid submission form', owner: 'Emeka', status: 'missing', doc: 'forms' },
    { id: 'R-07', page: 102, clause: '102.3', kind: 'passfail', text: 'Priced bill of quantities in the given format', owner: 'Emeka', status: 'progress', doc: 'forms' },
    { id: 'R-08', page: 102, clause: '102.1', kind: 'required', text: 'Audited accounts, last three years', owner: 'Chidi', status: 'done', doc: 'accounts' },
    { id: 'R-09', page: 102, clause: '102.2', kind: 'required', text: 'Sworn affidavit on conflict of interest', owner: 'Bidemi', status: 'missing', doc: 'affidavit' },
    { id: 'R-10', page: 41, clause: '41.2', kind: 'scored', text: 'Methodology and work programme (25 pts)', owner: 'Emeka', status: 'progress', doc: null },
    { id: 'R-11', page: 41, clause: '41.3', kind: 'scored', text: 'Similar jobs, last 5 years, with award letters (20 pts)', owner: 'Bidemi', status: 'done', doc: 'experience' },
    { id: 'R-12', page: 41, clause: '41.4', kind: 'scored', text: 'COREN-registered electrical engineer on team (15 pts)', owner: 'Chidi', status: 'done', doc: 'coren' },
    { id: 'R-13', page: 63, clause: '63.4', kind: 'optional', text: 'Energy-efficient alternatives may be proposed', owner: 'Emeka', status: 'progress', doc: null },
    { id: 'R-14', page: 12, clause: '12.3', kind: 'optional', text: 'Attend site visit, 22 Dec 2026, 10:00 am', owner: 'Emeka', status: 'done', doc: null },
  ],
  activity: [
    { who: 'Bidemi', what: 'uploaded bank-issued bid security', when: '09:14' },
    { who: 'Tenderwise', what: 'flagged TCC dated 2025: tender asks for last three years', when: '09:02' },
    { who: 'Chidi', what: 'marked COREN certificate as attached', when: 'Yesterday' },
    { who: 'Tenderwise', what: 'found addendum 2: deadline unchanged, BOQ format updated', when: 'Yesterday' },
    { who: 'Emeka', what: 'assigned methodology section to himself', when: 'Mon' },
  ],
  insights: [
    { tone: 'stop', title: '2 pass/fail items still missing', body: 'Tax clearance (p.87) and the signed bid submission form (p.87). Either one alone disqualifies the bid.' },
    { tone: 'mark', title: 'TCC may be out of date', body: 'The attached certificate covers 2023–2025. Clause 87.1 asks for the last three years; confirm the 2026 certificate with your tax office.' },
    { tone: 'go', title: '45 of 70 technical points covered', body: 'Methodology (25 pts) is the largest open section. The outline follows the evaluation order on page 41.' },
  ],
};
