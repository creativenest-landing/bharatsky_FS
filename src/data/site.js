export const SITE = {
  name: 'BHAARAT SKY FINANCIAL SERVICES L.L.C',
  // Exactly as printed on the commercial licence
  nameAr: 'بهارات سكاي للخدمات المالية ش.ذ.م.م',
  short: 'Bhaarat Sky',
  phone: '+971 54 777 2862',
  phoneHref: 'tel:+971547772862',
  email: 'official@bhaaratsky.ae',
  hours: 'Monday to Friday, 9:00 AM to 6:00 PM',
  hoursShort: 'Mon–Fri, 9 AM–6 PM',
  address: 'Office 3007, Concord Tower, Dubai Media City, Al Sufouh 2, Dubai, United Arab Emirates',
};

// From the DET commercial licence, commercial register extract and Dubai Chamber certificate.
// Update `validUntil` (and `issued`) every year when the licence is renewed.
export const LICENCE = {
  authority: 'Department of Economy and Tourism (DET), Government of Dubai',
  activity: 'Introduction to Financial Services',
  number: '1630538',
  register: '2877628',
  chamber: '689757',
  legalForm: 'Limited Liability Company – Single Owner (LLC – SO)',
  issued: '19 June 2026',
  validUntil: '18 June 2027',
  capital: 'AED 500,000',
};

// From the Capital Market Authority licence certificate.
export const CMA_LICENCE = {
  authority: 'Capital Market Authority (CMA), United Arab Emirates',
  number: '20200000509',
  registerReference: 'CP-0001998',
  registerUrl: 'https://www.uaecma.gov.ae/en/open-data/licensed-companies?q=CP-0001998',
  category: 'Fifth category (Arrangement and advice)',
  activity: 'Introduction',
  issued: '6 November 2026',
  validUntil: '31 December 2027',
  // Plain-language version of the notice on our CMA register entry. Keep it beside trading content.
  notice:
    'We hold a Capital Market Authority licence in the Fifth Category for Introduction only. We are not licensed for brokerage in derivatives, unregulated commodity contracts or spot foreign exchange. We do not carry out trading, execute orders or manage portfolios.',
  law: 'Federal Decree-Law No. (33) of 2025 Concerning the Regulation of the Capital Market',
  lawUrl: 'https://legislation.uaecma.gov.ae/en/regulation-capital-market-law',
};

// Legal documents, in footer order
export const LEGAL_LINKS = [
  ['Website Terms of Use', '/terms'],
  ['Cookie Policy', '/cookie-policy'],
  ['Risk Disclosure', '/risk-disclosure'],
  ['Privacy Policy', '/privacy'],
  ['Complaints Procedure', '/complaints'],
  ['CMA Client Classification', '/client-classification'],
  ['AML & CFT Policy', '/aml-policy'],
];

// Main menu
export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/contact', label: 'Contact' },
];

export const SERVICE_TOPICS = ['Introduction to a licensed broker', 'Question about our service', 'Provider partnership', 'Other / Not sure'];

// Real client reviews only, published with the client's written permission.
// Example: { quote: '…', name: 'Client name', detail: 'Dubai, 2027' }
export const TESTIMONIALS = [];
