// lib/tools-catalog.js
// The full list of site tools, in display order, for the admin usage dashboard.
//
// logToken is the internal key written to the usage_logs table. Only the
// AI-powered tools log usage, so most tools have no logToken and always show
// zero stats. status is 'live' (open to use) or 'coming' (announced, not built
// yet) - coming tools are listed so the usage table shows every tool on the
// site, with zero usage until they ship.
export const TOOL_CATALOG = [
  { name: 'PI-OCR-TEXT', status: 'live', logToken: 'pi-ocr' },
  { name: 'Insurance OCR', status: 'coming', logToken: null },
  { name: 'Credit report analysis', status: 'coming', logToken: null },
  { name: 'Bill of Lading Checker', status: 'coming', logToken: null },
  { name: 'LC Draft Generator', status: 'coming', logToken: null },
  { name: 'AutoMailer', status: 'coming', logToken: null },
  { name: 'PII entry helper', status: 'coming', logToken: null },
  { name: 'HS Code Finder', status: 'live', logToken: null },
  { name: "Clients' Data Management", status: 'live', logToken: null },
  { name: 'Bank SWIFT/BIC Code Finder', status: 'coming', logToken: null },
  { name: 'INCOTERMS Calculator', status: 'coming', logToken: null },
  { name: 'Cost Calculator', status: 'live', logToken: 'exchange-rate' },
];
