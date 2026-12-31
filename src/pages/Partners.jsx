import { Button, CardNum, CardTitle, CheckList, Chip, Container, Cta, H2, Ic, InfoCard, Lead, ListTitle, Muted, Panel, Small, SplitHead, PageHero, useTitle } from '../components/ui';
import { SITE } from '../data/site';

const PARTNER_TYPES = [
  ['bolt', 'orange', 'Licensed Brokers', 'Brokers that offer accounts in markets such as forex, metals, indices and shares.'],
  ['trend', 'yellow', 'Investment Platforms', 'Licensed platforms that give clients access to shares, ETFs and other investments.'],
  ['card', 'grey', 'Swap-Free Account Providers', 'Licensed brokers that offer swap-free (Islamic) trading accounts.'],
];

const WE_DO = [
  'Check each client’s eligibility and identity',
  'Explain your products and terms in plain language',
  'Give every client a written disclosure naming you and your regulator',
  'Introduce only clients who choose to proceed',
  'Stay the client’s point of contact for questions about the introduction',
];

const YOU_DO = [
  'Carry out your own KYC, AML and suitability checks',
  'Approve applications and open accounts',
  'Hold and manage all client funds',
  'Execute trades, service the client and resolve disputes',
  'Remain fully responsible under your own licence and regulator',
];

const STANDARDS = [
  ['Regulated partners only', 'We work only with institutions licensed by a recognised authority, verified in the regulator’s public register.'],
  ['Disclosure first', 'Clients are told who you are, who regulates you and what we receive before any referral is made.'],
  ['No client funds', 'We never accept, hold or transfer client money. Funds move only between the client and you.'],
  ['No pressure selling', 'We never guarantee approvals or returns, and clients are always free not to proceed.'],
];

const ONBOARDING = [
  ['Introduction call', 'We learn about your products, target clients and acceptance criteria.'],
  ['Due diligence', 'We verify your licence, review public regulatory and legal records and check client-money arrangements.'],
  ['Introducer agreement', 'We agree roles, responsibilities, disclosure wording and commercial terms in writing.'],
  ['Go live & review', 'We start introducing suitable clients and review the partnership regularly.'],
];

export default function Partners() {
  useTitle('Partner With Us');
  return (
    <>
      <PageHero
        crumb="Partners"
        chip="For Financial Institutions"
        title={<>Partner With<br /><Muted>Bhaarat Sky.</Muted></>}
        sub="We introduce informed clients in the UAE to licensed brokers, with a written disclosure before every referral."
      >
        <Button href={`mailto:${SITE.email}?subject=${encodeURIComponent('Partnership enquiry')}`}>Become a partner</Button>
        <Button href="#onboarding" variant="outline">How onboarding works</Button>
      </PageHero>

      {/* ============ WHO WE PARTNER WITH ============ */}
      <Panel>
        <Container>
          <SplitHead chip="Who We Partner With" title={<>Licensed Brokers<br />And <Muted>Platforms.</Muted></>}>
            <Small>Our licence covers introduction only, so we partner with licensed firms that provide the account and execute the trades.</Small>
          </SplitHead>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNER_TYPES.map(([icon, tone, title, text]) => (
              <InfoCard key={title} className="border-transparent">
                <Ic name={icon} tone={tone} className="text-[46px]" />
                <CardTitle>{title}</CardTitle>
                <Small>{text}</Small>
              </InfoCard>
            ))}
          </div>
        </Container>
      </Panel>

      {/* ============ ROLES ============ */}
      <section className="py-20 md:py-[110px]">
        <Container>
          <SplitHead chip="Clear Roles" title={<>We Introduce.<br />You <Muted>Provide.</Muted></>}>
            <Small>Our introducer model keeps responsibilities clearly separated, so clients, partners and regulators always know who does what.</Small>
          </SplitHead>
          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard>
              <ListTitle>Bhaarat Sky</ListTitle>
              <CheckList items={WE_DO} />
            </InfoCard>
            <InfoCard dark>
              <ListTitle className="text-[#9a9a9a]">Our partner</ListTitle>
              <CheckList items={YOU_DO} dark />
            </InfoCard>
          </div>
        </Container>
      </section>

      {/* ============ STANDARDS + ONBOARDING ============ */}
      <Panel>
        <Container>
          <SplitHead chip="Our Standards" title={<>Commitments We Make<br />To <Muted>Every Partner.</Muted></>}>
            <Small>These standards protect our clients and our partners’ reputations alike.</Small>
          </SplitHead>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STANDARDS.map(([title, text], i) => (
              <InfoCard key={title} className="border-transparent">
                <CardNum>{String(i + 1).padStart(2, '0')}</CardNum>
                <CardTitle>{title}</CardTitle>
                <Small>{text}</Small>
              </InfoCard>
            ))}
          </div>

          <div id="onboarding" className="mt-[90px] scroll-mt-[110px]">
            <SplitHead chip="Partner Onboarding" title={<>Four Steps To<br />A <Muted>Partnership.</Muted></>}>
              <Small>Every partnership starts with due diligence and a written agreement, before any client is introduced.</Small>
            </SplitHead>
            <div className="grid gap-5">
              {ONBOARDING.map(([title, text], i) => (
                <article key={title} className="group grid items-center gap-4 rounded-card bg-white p-[30px] md:grid-cols-[120px_1fr_1.4fr] md:gap-10 md:p-10">
                  <span className="text-[56px] font-medium leading-none tracking-[-.04em] text-mute">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-[24px] font-medium tracking-[-.02em]">{title}</h3>
                  <Small className="text-sm!">{text}</Small>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Panel>

      {/* ============ COMMERCIALS ============ */}
      <section className="py-20 md:py-[110px]">
        <Container className="grid items-start gap-[30px] md:grid-cols-2 md:gap-[60px]">
          <div>
            <Chip>Commercial Terms</Chip>
            <H2>Simple, Transparent<br /><Muted>Arrangements.</Muted></H2>
          </div>
          <div>
            <Lead>
              Partnerships are usually based on a referral fee or a revenue-share arrangement, agreed in writing before any introduction takes place.
            </Lead>
            <Lead>
              Whatever the arrangement, its basis is disclosed to every client in their written disclosure, so there are no hidden incentives and
              clients can decide with full information.
            </Lead>
          </div>
        </Container>
      </section>

      <Cta
        title="Let’s Build A Partnership"
        sub="Tell us about your institution, your products and the clients you serve. Our team will arrange an introduction call."
        primary={{ href: `mailto:${SITE.email}?subject=${encodeURIComponent('Partnership enquiry')}`, children: 'Email our partnerships team' }}
        secondary={{ to: '/contact', children: 'Use the contact form' }}
      />
    </>
  );
}
