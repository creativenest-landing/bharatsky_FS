import { Link } from 'react-router-dom';
import { Card, Text } from './Simple';
import { CheckList } from './ui';
import { SITE } from '../data/site';

/* Service facts shown on both the home page and the detail pages, so the wording always matches */

const STEPS = [
  ['You contact us', 'Tell us what you are looking for. You do not need any documents at this stage.'],
  ['We complete our checks', 'We confirm that we can help you and verify your identity, usually from your passport. The law requires this before an introduction.'],
  ['You receive the details in writing', 'We name the broker and its regulator, explain our role and state any fee we receive from the broker.'],
  ['You decide', 'If you agree, we introduce you to the broker. If not, you can stop at any time.'],
  ['The broker takes over', 'The broker does its own checks and decides whether to open your account. You then deal with it directly.'],
];

const WE_DO = [
  'Listen to what you need and answer general questions',
  'Check that an introduction is allowed',
  'Give you the broker’s details in writing',
  'Introduce you to the broker once you agree',
  'Explain the broker’s account-opening steps',
];

const WE_DO_NOT = [
  'Give investment advice or recommend trades',
  'Accept, hold or transfer your money',
  'Open accounts or approve applications',
  'Execute trades or manage portfolios',
  'Offer banking, loans or insurance',
];

const FAQS = [
  ['Do I have to pay you?', 'No. We do not charge you for an enquiry or an introduction. The broker has its own fees, which are set out in its terms.'],
  ['How are you paid?', 'We may receive a fee or commission from the broker. It may depend on whether you open an account or how much you trade. We tell you in writing before you decide.'],
  ['Who holds my money?', 'Only the broker. Never send money to us or to anyone who says they work for us.'],
  ['Can you guarantee that my account will be approved?', 'No. The broker makes its own decision after its own checks.'],
  ['Who can use this service?', 'People aged 18 or over who live in the UAE, and businesses established in the UAE.'],
  ['What if I have a problem?', <>For a problem with our service, follow our <Link to="/complaints" className="underline">Complaints Procedure</Link>. For a problem with your account or trades, contact the broker. We can help you find the right team.</>],
];

const DETAILS = [
  ['Phone', <a href={SITE.phoneHref}>{SITE.phone}</a>],
  ['Email', <a href={`mailto:${SITE.email}`}>{SITE.email}</a>],
  ['Office', SITE.address],
  ['Hours', SITE.hours],
  ['Visits', 'By appointment only. Please contact us first.'],
];

export function Steps() {
  return (
    <ol className="grid gap-3">
      {STEPS.map(([title, text], i) => (
        <li key={title} className="flex gap-4 rounded-card border border-line bg-white p-5">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-sm font-medium text-white">{i + 1}</span>
          <div>
            <h3 className="text-lg font-medium leading-8">{title}</h3>
            <p className="text-[15px] leading-[1.65] text-copy">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function DoAndDoNot() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card title="We do"><CheckList items={WE_DO} className="mt-4" /></Card>
      <Card title="We do not"><CheckList items={WE_DO_NOT} cross className="mt-4" /></Card>
    </div>
  );
}

export function Faqs() {
  return (
    <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
      {FAQS.map(([q, a]) => (
        <div key={q}>
          <dt className="mb-1 text-base font-medium">{q}</dt>
          <dd className="text-[15px] leading-[1.65] text-copy">{a}</dd>
        </div>
      ))}
    </dl>
  );
}

export function RiskWarning() {
  return (
    <Text className="mt-8 rounded-card border border-line bg-white p-5 text-[15px]!">
      <strong className="font-medium">Risk warning:</strong> Trading with a broker can lead to the loss of all your money, especially with leveraged
      products. Please read our <Link to="/risk-disclosure" className="underline">Risk Disclosure</Link> before you decide.
    </Text>
  );
}

export function ContactDetails() {
  return (
    <dl>
      {DETAILS.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[70px_1fr] gap-3 border-t border-line py-3 text-[15px] leading-normal">
          <dt className="text-grey">{k}</dt>
          <dd className="font-medium">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
