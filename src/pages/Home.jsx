import { DoAndDoNot, Steps } from '../components/ServiceInfo';
import { Card, ContactStrip, Photo, Section, Text } from '../components/Simple';
import Icon from '../components/Icons';
import { Button, Container, H2, useTitle } from '../components/ui';
import { CMA_LICENCE, LICENCE, SITE, TESTIMONIALS } from '../data/site';

const JOURNEY = [
  [LICENCE.issued, 'Our company is licensed in Dubai', `The Department of Economy and Tourism issues our commercial licence, No. ${LICENCE.number}, for ${LICENCE.activity}.`],
  [CMA_LICENCE.issued, 'We receive our CMA licence', `The Capital Market Authority licenses us in the Fifth Category for Introduction only, under Licence No. ${CMA_LICENCE.number}.`],
  ['Today', 'We introduce clients to licensed brokers', 'We help individuals and businesses in the UAE understand the process and meet a licensed broker.'],
];

const HERO_FACTS = [
  ['shield', 'Licensed in the UAE', 'By the Capital Market Authority, for Introduction only.'],
  ['chat', 'We only introduce', 'We do not give investment advice or execute trades.'],
  ['check', 'We never hold your money', 'Your funds stay with the licensed broker.'],
];

const ROLES = [
  ['check', 'You decide', 'You choose whether to go ahead, and you can stop at any step.'],
  ['chat', 'We introduce', 'We complete the required checks and connect you with a licensed broker.'],
  ['building', 'The broker does the rest', 'It opens your account, holds your money and carries out your trades under its own licence.'],
];

const LICENCE_FACTS = [
  ['Regulator', 'Capital Market Authority (UAE)'],
  ['Licence no.', CMA_LICENCE.number],
  ['Licensed activity', 'Introduction only'],
  ['Valid until', CMA_LICENCE.validUntil],
];

export default function Home() {
  useTitle();
  return (
    <>
      <section className="relative bg-night text-white">
        <picture>
          <source media="(max-width: 640px)" srcSet="/images/hero-dubai-phone.webp" />
          <img
            src="/images/hero-dubai.webp"
            fetchPriority="high"
            alt="Dubai skyline in the United Arab Emirates, with the Burj Khalifa at sunrise"
            className="absolute inset-0 size-full object-cover object-[47%_30%]"
          />
        </picture>
        {/* Darkens only the side with the text, so the skyline stays bright */}
        <div className="absolute inset-0 bg-linear-to-t from-night from-20% via-night/75 via-60% to-transparent lg:bg-linear-to-r lg:from-night/95 lg:from-5% lg:via-night/75 lg:via-45% lg:to-85%" />
        <Container className="relative">
          <div className="pt-44 pb-10 sm:max-w-[640px] xl:max-w-[720px] lg:pt-24 lg:pb-32">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink">
              <Icon name="shield" className="size-4 shrink-0 text-brand" />
              CMA Licence No. {CMA_LICENCE.number}
            </p>
            <h1 className="mt-5 text-[clamp(34px,10.5vw,44px)] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[60px] xl:text-[72px]">
              Your Introduction to <span className="whitespace-nowrap">Licensed Brokers</span>
            </h1>
            <p className="mt-5 max-w-[600px] text-[17px] leading-[1.6] text-white/90 sm:text-xl">
              Bhaarat Sky Financial Services L.L.C introduces individuals and businesses in the United Arab Emirates to licensed brokers. We explain
              each step clearly, and you make the decision.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/contact">Get Started</Button>
              <Button to="/services#how-it-works" variant="white">See how it works</Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Key facts: overlaps the photo on large screens */}
      <Container className="relative max-lg:px-0!">
        <ul className="grid divide-line bg-white max-lg:divide-y max-lg:border-b max-lg:border-line lg:-mt-16 lg:grid-cols-3 lg:divide-x lg:rounded-card lg:border lg:border-line lg:py-6 lg:shadow-lg">
          {HERO_FACTS.map(([icon, title, text]) => (
            <li key={title} className="flex items-start gap-4 px-4 py-5 sm:px-6 lg:py-1">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand"><Icon name={icon} className="size-5" /></span>
              <div>
                <p className="text-base font-semibold">{title}</p>
                <p className="mt-0.5 text-[15px] leading-normal text-copy">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>

      <Section>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="self-center">
            <H2 className="mb-4">About Us</H2>
            <Text>
              {SITE.name} is a Dubai company with one service: introducing individuals and businesses in the UAE to licensed brokers. We explain each
              step in simple words, so you know who does what before you decide.
            </Text>
            <h3 className="mt-7 text-lg font-medium">Who does what</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {ROLES.map(([icon, title, text]) => (
                <li key={title} className="flex items-start gap-4 py-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-white"><Icon name={icon} className="size-5" /></span>
                  <div>
                    <p className="text-base font-medium">{title}</p>
                    <p className="mt-0.5 text-[15px] leading-[1.6] text-copy">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Button to="/about" className="mt-7">More about us</Button>
          </div>

          <div className="flex flex-col overflow-hidden rounded-card bg-night text-white">
            <img
              src="/images/business-suit.webp"
              alt="A person in a dark business suit and tie, fastening their jacket"
              loading="lazy"
              className="aspect-3/2 w-full object-cover lg:aspect-auto lg:h-0 lg:min-h-[300px] lg:grow"
            />
            <div className="p-6">
              <h3 className="flex items-center gap-2.5 text-lg font-medium"><Icon name="shield" className="size-5 shrink-0 text-brand" />Our CMA licence</h3>
              <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {LICENCE_FACTS.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm text-mute">{k}</dt>
                    <dd className="mt-0.5 text-base font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <Button href={CMA_LICENCE.registerUrl} target="_blank" rel="noreferrer" variant="white" size="sm" className="mt-5">Verify CMA licence</Button>
            </div>
          </div>
        </div>
      </Section>

      <Section grey>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Photo name="dubai-evening" alt="Dubai towers and Sheikh Zayed Road in the evening" className="aspect-3/2 lg:aspect-auto lg:h-full" />
          <div>
            <H2 className="mb-6">Our Journey</H2>
            <ol className="grid gap-4">
              {JOURNEY.map(([date, title, text]) => (
                <li key={title} className="rounded-card border border-line bg-white p-5">
                  <p className="mb-1 text-[15px] font-medium text-brand">{date}</p>
                  <h3 className="mb-1 text-lg font-medium">{title}</h3>
                  <p className="text-[15px] leading-[1.65] text-copy">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section title="Our Commitment to You" intro="From the first conversation to the final introduction, this is what you can expect from us.">
        <Photo name="joined-hands" alt="Four people joining hands over a table" className="mb-4 h-[220px] object-[50%_55%] sm:h-[360px]" />
        <div className="grid gap-4 md:grid-cols-2">
          <Card icon="chat" title="Clear information">You receive the broker’s details, our role and any fee we receive from the broker in writing, before any introduction.</Card>
          <Card icon="check" title="Your decision">We introduce you only after you agree. You can stop at any step, and we never tell you what to trade.</Card>
          <Card icon="shield" title="Your money stays with the broker">We never ask you to send us money, passwords or security codes.</Card>
          <Card icon="phone" title="We listen if something goes wrong">We confirm that we have your complaint within 3 working days and aim to give a final answer within 20 working days.</Card>
        </div>
      </Section>

      <Section
        grey
        title="What We Do"
        intro="We provide one licensed service: introduction. We connect you with a licensed broker that offers the trading platform and account. There are five steps, and you can stop at any of them."
      >
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Steps />
          <Photo name="paperwork" alt="A person reading and signing documents" className="aspect-3/2 lg:aspect-auto lg:h-full" />
        </div>
        <div className="mt-6"><DoAndDoNot /></div>
        <Button to="/services" variant="outline" size="sm" className="mt-6">More about our services</Button>
      </Section>

      <Section title="Why Bhaarat Sky Financial Services L.L.C">
        <div className="grid gap-4 lg:grid-cols-3">
          <Card icon="chat" title="Client-Focused Support">Our team gives you clear information and answers your questions. You can still contact us for help after the introduction.</Card>
          <Card icon="globe" title="Connections to Licensed Brokers">We introduce you to brokers that hold their own licence. The broker provides the platform and account under its own terms.</Card>
          <Card icon="shield" title="Licensed Introduction Service">We are licensed by the UAE Capital Market Authority for Introduction only. You can check our licence on the official register.</Card>
        </div>
      </Section>

      <Section grey title="Testimonials">
        {TESTIMONIALS.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-3">
            {TESTIMONIALS.map(({ quote, name, detail }) => (
              <figure key={name + quote} className="rounded-card border border-line bg-white p-6">
                <blockquote className="text-[15px] leading-[1.65] text-copy">“{quote}”</blockquote>
                <figcaption className="mt-4 text-[15px]"><span className="font-medium">{name}</span>{detail && <span className="block text-grey">{detail}</span>}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="rounded-card border border-line bg-white p-6">
            <h3 className="mb-2 text-lg font-medium">Share your experience</h3>
            <Text className="max-w-[760px]">
              We have not published any client reviews yet. We only show real feedback, with the client’s permission. If we have introduced you to a
              broker, we would like to hear from you.
            </Text>
            <Button href={`mailto:${SITE.email}?subject=Client%20feedback`} variant="outline" size="sm" className="mt-4">Send your feedback</Button>
          </div>
        )}
      </Section>

      <ContactStrip grey={false} />
    </>
  );
}
