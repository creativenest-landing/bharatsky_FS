import { Link } from 'react-router-dom';
import { LegalPage, LicenceStatement, Mail } from './Legal';
import { CMA_LICENCE, SITE } from '../data/site';

// Client-facing documents. Have every change reviewed by Compliance before publishing.
const UPDATED = '31 December 2026';

function Table({ head, rows }) {
  return (
    <div className="my-5 overflow-hidden rounded-card border border-line bg-white text-[15px] leading-normal">
      <div className="hidden grid-cols-[1fr_1.6fr] gap-4 bg-[#ececec] px-7 py-3 font-semibold sm:grid">
        {head.map(h => <span key={h}>{h}</span>)}
      </div>
      {rows.map(([a, b]) => (
        <div key={a} className="grid gap-1 border-t border-line px-5 py-3.5 first:border-t-0 sm:grid-cols-[1fr_1.6fr] sm:gap-4 sm:px-7">
          <span className="font-medium">{a}</span><span className="text-copy">{b}</span>
        </div>
      ))}
    </div>
  );
}

const Complain = () => (
  <p>
    If you are unhappy with our service, email <Mail /> or call <a href={SITE.phoneHref}>{SITE.phone}</a>. We acknowledge complaints within
    3 working days and aim to send a final response within 20 working days, free of charge. Complex cases may take up to 8 weeks. See our{' '}
    <Link to="/complaints">Complaints Policy</Link>.
  </p>
);

const Pay = () => (
  <>
    <p>
      We do not charge you for an introduction. We may receive a referral fee, commission or revenue share from the provider. Its amount or
      basis is stated in your written disclosure before you proceed.
    </p>
    <p>
      What we receive may depend on whether you open an account or on how much you trade. This is a conflict of interest, and you should take it
      into account when deciding.
    </p>
  </>
);

const Liability = () => (
  <>
    <p>
      We are responsible for our own conduct in making the introduction. To the fullest extent permitted by UAE law, we are not liable for the
      provider’s acts, omissions, products, pricing, execution or insolvency, or for your trading or investment losses.
    </p>
    <p>Nothing here limits liability that cannot be limited by law, including liability for fraud or wilful misconduct.</p>
  </>
);

const Law = () => (
  <p>
    This document is governed by the laws of the Emirate of Dubai and the federal laws of the United Arab Emirates. Any dispute is subject to the
    jurisdiction of the courts of Dubai. Nothing in it limits your right to complain to the Capital Market Authority.
  </p>
);

export function TermsOfBusiness() {
  return (
    <LegalPage title="Terms of Business" first="Terms Of" second="Business." updated={UPDATED}>
      <h2>1. About us</h2>
      <LicenceStatement />
      <p>
        These terms explain how we provide our introduction service. Read them with our{' '}
        <Link to="/client-introducing-broker-agreement">Client Introducing Broker Agreement</Link>. “Provider” means the licensed broker we
        introduce you to.
      </p>
      <h2>2. What we do</h2>
      <ul>
        <li>Listen to what you are looking for and explain our role.</li>
        <li>Check that an introduction is permitted, and complete identity and sanctions checks.</li>
        <li>Give you a written disclosure before any introduction.</li>
        <li>Introduce you, at your request, to a licensed provider.</li>
        <li>Explain the provider’s first onboarding steps in general terms.</li>
      </ul>
      <h2>3. What we do not do</h2>
      <ul>
        <li>Give investment, legal or tax advice, or recommend a product, trade or strategy.</li>
        <li>Manage portfolios or operate accounts for you.</li>
        <li>Receive, hold or transfer client money or assets.</li>
        <li>Place or execute orders.</li>
      </ul>
      <p><strong>Never send us trading funds, account passwords or authentication codes.</strong></p>
      <h2>4. Eligibility and your information</h2>
      <p>
        You must be at least 18, or act for a business, and be resident or established in the UAE. We must complete the checks described in our{' '}
        <Link to="/aml-policy">AML &amp; CFT Policy</Link> before we introduce you.
      </p>
      <p>You must give us accurate information and tell us if it changes. We may decline a request, and the law may prevent us from giving a reason.</p>
      <h2>5. Your relationship with the provider</h2>
      <p>
        Your account is opened under a separate agreement between you and the provider. We are not a party to it. The provider decides whether to
        accept you and is responsible for its products, pricing, execution and the safekeeping of your money.
      </p>
      <p>
        If a provider is outside the UAE, it may not be supervised by the Capital Market Authority and UAE protections may not apply. Your written
        disclosure will say so.
      </p>
      <h2>6. How we are paid</h2>
      <Pay />
      <h2>7. Your decisions and risk</h2>
      <p>
        You decide whether to use a provider, open an account, deposit money or trade. Leveraged products such as forex and CFDs carry a high level
        of risk, and you may lose some or all of your money. Read our <Link to="/risk-disclosure">Risk Disclosure</Link> and the provider’s own
        documents first.
      </p>
      <h2>8. Communications and records</h2>
      <p>
        We may contact you by email or phone about your request. We keep records for as long as the law requires, and handle personal data as
        explained in our <Link to="/privacy">Privacy Policy</Link>.
      </p>
      <h2>9. Complaints</h2>
      <Complain />
      <h2>10. Liability</h2>
      <Liability />
      <h2>11. Changes and ending the service</h2>
      <p>
        We may update these terms by publishing a new version on this page. You can stop using our service at any time by telling us. This does not
        close your account with the provider.
      </p>
      <h2>12. Governing law</h2>
      <Law />
    </LegalPage>
  );
}

export function IntroducingAgreement() {
  return (
    <LegalPage title="Client Introducing Broker Agreement" first="Client Introducing" second="Broker Agreement." updated={UPDATED}>
      <h2>1. Words used in this agreement</h2>
      <Table
        head={['Term', 'Meaning']}
        rows={[
          ['We, us', `${SITE.name}, licensed by the Capital Market Authority for Introduction, licence no. ${CMA_LICENCE.number}`],
          ['You', 'The person or business asking for an introduction'],
          ['Provider', 'The licensed broker we introduce you to'],
          ['Provider agreement', 'The separate contract between you and the provider'],
        ]}
      />
      <h2>2. Your request</h2>
      <p>You ask us to introduce you to a provider. You are free to refuse any provider, to deal with others directly or to use another introducer.</p>
      <p>A request does not oblige us to make an introduction, or the provider to accept you.</p>
      <h2>3. What we agree to do</h2>
      <ul>
        <li>Tell you the provider’s legal name, regulator and licence number in writing.</li>
        <li>Tell you about our relationship with the provider and how we are paid.</li>
        <li>Give you clear information that is accurate and not misleading.</li>
        <li>Direct account and payment matters to the provider.</li>
      </ul>
      <h2>4. Limits on our authority</h2>
      <p>We are not your agent, adviser or portfolio manager, and this agreement is not a power of attorney. We cannot:</p>
      <ul>
        <li>sign or accept the provider agreement for you;</li>
        <li>receive, hold or transfer your money;</li>
        <li>place, change or close trades on your account;</li>
        <li>make promises on behalf of the provider.</li>
      </ul>
      <p>Do not give anyone at our company access to your trading account. If you are asked for it, tell us at once at <Mail />.</p>
      <h2>5. What you confirm</h2>
      <ul>
        <li>You are at least 18 and act for yourself, or are authorised to act for your business.</li>
        <li>The information you give us is true and complete.</li>
        <li>You will read the provider agreement, fees and risk disclosures before you open an account.</li>
        <li>You have not relied on us for investment advice or any promise of profit.</li>
      </ul>
      <h2>6. Payment and conflicts of interest</h2>
      <Pay />
      <h2>7. Sharing information</h2>
      <p>
        You agree that we may give the provider the information needed for the introduction. Where its terms and the law allow, the provider may
        tell us whether your account was opened and the trading volume used to work out our payment. This never lets us act on your account. See our{' '}
        <Link to="/privacy">Privacy Policy</Link>.
      </p>
      <h2>8. Complaints</h2>
      <Complain />
      <h2>9. Liability</h2>
      <Liability />
      <h2>10. Starting and ending this agreement</h2>
      <p>
        This agreement starts when you accept it in writing, for example by signing it or confirming by email, and we confirm that we have accepted
        your request. Sending an enquiry does not start it.
      </p>
      <p>Either of us can end it at any time by written notice, including email. This does not affect your provider agreement or anything already due.</p>
      <h2>11. Governing law</h2>
      <Law />
    </LegalPage>
  );
}

// General summary of the client categories in the Authority's Financial Activities Rulebook
// (Section 3, Chapter Two, Articles 3 to 6). Compliance must re-check the figures when it changes.
export function ClientClassification() {
  return (
    <LegalPage title="Client Classification" first="Client" second="Classification." updated={UPDATED}>
      <h2>1. The three categories</h2>
      <p>Capital Market Authority rules place every client in one category. It affects the protection and information you receive.</p>
      <Table
        head={['Category', 'Who it covers']}
        rows={[
          ['Ordinary investor', 'Anyone who is not a professional investor or a counterparty'],
          ['Professional investor', 'A client who qualifies by nature, by the service it carries out or by assessment'],
          ['Counterparty', 'A body licensed by the Authority or a similar regulator that is a client of another licensed firm and meets the conditions'],
        ]}
      />
      <p>
        The provider you choose is responsible for its own classification and may ask you for evidence. If you do not meet the conditions of another
        category, you are treated as an ordinary investor.
      </p>
      <h2>2. Professional investor by nature</h2>
      <p>These clients qualify because of what they are. Examples include:</p>
      <ul>
        <li>international bodies whose members are states, central banks or national monetary authorities;</li>
        <li>licensed capital market and financial institutions, investment funds and regulated pension funds;</li>
        <li>companies listed on a market in an IOSCO member state;</li>
        <li>a trustee with trust assets of at least AED 35 million during the past twelve months;</li>
        <li>a licensed single family office with assets of at least AED 15 million;</li>
        <li>joint ventures and civil establishments with net assets of at least AED 25 million at any time in the past two years.</li>
      </ul>
      <p>A large undertaking also qualifies if its latest financial statements meet at least two of these tests:</p>
      <Table
        head={['Test', 'Minimum']}
        rows={[
          ['Total assets, before deducting liabilities', 'AED 75 million'],
          ['Net annual revenue', 'AED 150 million'],
          ['Cash and investments, or authorised minus paid-up capital', 'AED 7 million'],
        ]}
      />
      <h2>3. Professional investor by service</h2>
      <p>
        This covers those whose business is providing credit facilities for commercial purposes, or arranging credit facilities and investment deals
        related to structuring, financing and companies.
      </p>
      <h2>4. Professional investor by assessment</h2>
      <p>These clients do not qualify automatically. A licensed firm must assess them:</p>
      <Table
        head={['Client', 'Main condition']}
        rows={[
          ['Individual (assets)', 'Net assets of at least AED 4 million, excluding the main residence'],
          ['Individual (experience)', 'Approved by the Authority or a similar regulator, employed by a licensed or regulated firm now or in the past two years, or has sufficient knowledge and experience of investments and their risks'],
          ['Joint account holder', 'A family member up to the second degree of a qualifying main holder, who confirms in writing that the main holder makes the investment decisions'],
          ['Special-purpose establishment or trust', 'Set up only to manage the investment portfolio of a qualifying individual'],
          ['Company', 'Cash and investments, or authorised minus paid-up capital, of at least AED 4 million, with sufficient experience and understanding of the markets and their risks'],
        ]}
      />
      <h2>5. Why your category matters</h2>
      <ul>
        <li>Suitability and appropriateness standards do not apply to professional investors and counterparties, so they are less protected than ordinary investors.</li>
        <li>Best execution is not required when a firm deals with a counterparty.</li>
        <li>Marketing intended only for professional investors or counterparties must not be given to ordinary investors.</li>
        <li>Professional investors and counterparties may not receive periodic account statements unless this is agreed.</li>
      </ul>
      <p>A professional investor or counterparty may ask to be treated as an ordinary investor and receive the additional protection.</p>
      <h2>6. Keeping it up to date</h2>
      <p>
        Classification data is confirmed every year and the classification is updated at least every three years. Tell us and your provider promptly
        if your circumstances change.
      </p>
      <h2>7. Status of this page</h2>
      <p>
        This is a general summary, not legal advice, and does not list every condition. The Authority’s Rulebook, as amended, takes priority. For
        questions, email <Mail />.
      </p>
    </LegalPage>
  );
}

export function Disclaimer() {
  return (
    <LegalPage title="Disclaimer" first="Website" second="Disclaimer." updated={UPDATED}>
      <h2>1. General information only</h2>
      <p>
        Content on this website is general and educational. It does not consider your objectives, finances, knowledge or experience. It is not
        investment, legal or tax advice, a personal recommendation, or an offer to buy or sell any financial product.
      </p>
      <h2>2. Our licence and its limits</h2>
      <p>{CMA_LICENCE.notice}</p>
      <h2>3. Providers are independent</h2>
      <p>
        A provider we introduce is responsible for its own approval process, agreements, products, pricing, custody, transactions and support. An
        introduction is not a guarantee of its performance.
      </p>
      <h2>4. Market information</h2>
      <p>
        Descriptions of markets, account types and platforms explain what brokers commonly offer. They may change, and may not be available from
        every provider or to every client. Check the provider’s own documents before you decide.
      </p>
      <h2>5. No guarantee of results</h2>
      <p>
        No approval, price, profit or other result is guaranteed. Past performance does not predict future results. Leverage can magnify losses, and
        you may lose all of your invested capital. Read our <Link to="/risk-disclosure">Risk Disclosure</Link>.
      </p>
      <h2>6. Where our service is available</h2>
      <p>
        Our service is intended for residents and businesses in the United Arab Emirates. Nothing here is an offer where it would be unlawful to make
        one.
      </p>
      <h2>7. Contact</h2>
      <p>If you think something on this website is wrong or unclear, email <Mail />.</p>
    </LegalPage>
  );
}
