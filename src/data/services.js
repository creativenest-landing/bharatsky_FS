// Single source of truth for our service: used by Home, Services and the footer.
// Our CMA licence covers one activity only, Introduction. These four items are the parts of
// that one service. Do not add banking, lending, insurance, advisory or portfolio services here.
// title = [main words, faded words]

export const SERVICES = [
  {
    id: 'introduction',
    name: 'Introduction To Licensed Brokers',
    short: 'We introduce eligible clients in the UAE to licensed brokers, at their request.',
    title: ['Meet A Broker', 'You Can Verify.'],
    lead: 'This is our licensed activity. At your request, we introduce you to a licensed broker. The broker opens your account, holds your money and executes your trades under its own licence.',
    tags: ['Individuals', 'Businesses', 'UAE residents'],
    listTitle: 'What an introduction includes',
    list: ['The broker’s legal name, regulator and licence number', 'A referral only after you agree to it', 'A direct relationship between you and the broker', 'Freedom to decline or stop at any stage'],
  },
  {
    id: 'eligibility',
    name: 'Eligibility & Identity Check',
    short: 'We check that an introduction is permitted and verify your identity before we make it.',
    title: ['The Right Checks,', 'Before Any Referral.'],
    lead: 'We listen to what you are looking for, confirm that an introduction is permitted, and complete the identity and sanctions checks the law requires. If we cannot help, we tell you.',
    tags: ['Eligibility', 'Identity check', 'Sanctions screening'],
    listTitle: 'What we check',
    list: ['That you are 18 or over and live or operate in the UAE', 'Your identity, and the owners of a business client', 'Sanctions lists and politically exposed person status', 'The broker’s own basic acceptance criteria'],
  },
  {
    id: 'disclosure',
    name: 'Written Disclosure',
    short: 'You receive the broker’s details, our role and how we are paid in writing, before you decide.',
    title: ['Everything In Writing,', 'Before You Decide.'],
    lead: 'Before every introduction we give you a written disclosure. It names the broker and its regulator, explains the limits of our role and states any fee we receive.',
    tags: ['Broker details', 'Our role', 'Fees we receive'],
    listTitle: 'What your disclosure states',
    list: ['Who the broker is and who regulates it', 'Who holds your money and how it is protected', 'Any fee or commission we receive from the broker', 'Where to find the broker’s terms and risk disclosures'],
  },
  {
    id: 'onboarding',
    name: 'Onboarding Support',
    short: 'We explain the broker’s account-opening steps and stay available for questions.',
    title: ['Help With The First Steps,', 'Never With Trades.'],
    lead: 'After the introduction, the broker deals with you directly. We can explain its account-opening steps in general terms and direct your questions to the right team.',
    tags: ['Account-opening steps', 'Document guidance', 'Questions'],
    listTitle: 'How we support you',
    list: ['A general explanation of the application steps', 'Guidance on the documents a broker usually requests', 'A contact in Dubai for questions about the introduction', 'Help finding the broker’s support or complaints team'],
  },
];

export const WHO_WE_SERVE = [
  ['New To Trading', 'UAE residents who want to understand brokers, accounts and risks before they start.'],
  ['Experienced Traders', 'Clients who already trade and want an introduction to another licensed broker.'],
  ['Clients Who Need Swap-Free', 'Clients looking for a broker that offers a swap-free (Islamic) account.'],
  ['Businesses', 'UAE companies that need an introduction to a broker that accepts corporate clients.'],
];

// Evidence-based provider review we carry out before introducing any client
export const PROVIDER_CHECKS = [
  ['Licence verified', 'We confirm the provider’s licence directly in its regulator’s public register, not from its own marketing.'],
  ['Regulatory & legal record', 'We look for public enforcement actions, court judgments and insolvency notices involving the provider.'],
  ['Client money arrangements', 'We check how client funds are held, for example in segregated accounts with established banks.'],
  ['Costs & terms', 'We review fees, charges and key terms so they can be explained to you clearly before you decide.'],
  ['Complaints route', 'We confirm how complaints are handled and which authority you can escalate to if needed.'],
  ['Ongoing review', 'Providers are reviewed periodically, and we stop introducing clients if serious concerns arise.'],
];
