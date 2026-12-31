import { useTitle } from '../components/ui';
import { Card, CmaLicence, ContactStrip, DubaiLicence, PageTitle, Section, Text } from '../components/Simple';
import { CMA_LICENCE, SITE } from '../data/site';

export default function About() {
  useTitle('About Us');
  return (
    <>
      <PageTitle title="About Us" image="downtown-dubai">Who we are, what our licences allow us to do, and what we do not do.</PageTitle>

      <Section title="Our Company">
        <div className="grid max-w-[820px] gap-4">
          <Text>
            {SITE.name} (<span lang="ar" dir="rtl">{SITE.nameAr}</span>) was established in Dubai in 2026. We introduce individuals and businesses in
            the UAE to licensed brokers.
          </Text>
          <Text>
            An introducer connects two sides. We listen to what you need, complete the required checks and give you the broker’s details in writing. If
            you agree, we introduce you. From then on, you deal with the broker directly.
          </Text>
          <Text>
            Our work ends where the broker’s begins. Your account, your money and your trades are handled only by the broker, under its own licence and
            the rules of its own regulator.
          </Text>
        </div>
      </Section>

      <Section id="licences" grey title="Our Licences" intro="We hold two licences. You can check our Capital Market Authority licence yourself on the official register.">
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <CmaLicence />
          <DubaiLicence />
        </div>
      </Section>

      <Section title="What Our Licence Means for You">
        <div className="grid gap-4 md:grid-cols-3">
          <Card title="What we can do">Introduce you to a licensed broker and give you general information about the introduction.</Card>
          <Card title="What we cannot do">Give investment advice, hold your money, open your account, execute trades or manage a portfolio.</Card>
          <Card title="Who does the rest">The licensed broker. It is responsible for your account, funds, trades and customer service.</Card>
        </div>
        <Text className="mt-6 max-w-[820px]"><strong className="font-medium">Important:</strong> {CMA_LICENCE.notice}</Text>
      </Section>

      <ContactStrip />
    </>
  );
}
