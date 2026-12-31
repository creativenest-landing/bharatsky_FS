import { CheckList, useTitle } from '../components/ui';
import { DoAndDoNot, Faqs, RiskWarning, Steps } from '../components/ServiceInfo';
import { Card, ContactStrip, PageTitle, Section } from '../components/Simple';

export default function Services() {
  useTitle('Our Services');
  return (
    <>
      <PageTitle title="Our Services" image="paperwork">We have one licensed service: introducing you to a licensed broker. This page explains how it works.</PageTitle>

      <Section title="What You Get">
        <div className="grid gap-4 lg:grid-cols-3">
          <Card icon="chat" title="Client-Focused Support">Our team explains the introduction in clear words and stays available for your questions.</Card>
          <Card icon="globe" title="Connections to Licensed Brokers">We introduce you to a broker that holds its own licence. The broker provides the trading platform and account.</Card>
          <Card icon="shield" title="Licensed Introduction Service">We are licensed by the Capital Market Authority for this activity, and you receive the key facts in writing first.</Card>
        </div>
      </Section>

      <Section id="how-it-works" grey title="How It Works" intro="There are five steps. You can stop at any of them.">
        <Steps />
      </Section>

      <Section title="What We Do and Do Not Do">
        <DoAndDoNot />
      </Section>

      <Section grey title="Documents You May Need" intro="You do not need these to contact us. We ask for your identity documents before an introduction. The broker may ask for the rest.">
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Individuals"><CheckList items={['Passport and Emirates ID', 'Proof of address', 'Proof of income', 'Recent bank statements']} className="mt-4" /></Card>
          <Card title="Businesses"><CheckList items={['Trade licence', 'Memorandum of association', 'Shareholders’ passports and IDs', 'Company bank statements']} className="mt-4" /></Card>
        </div>
      </Section>

      <Section title="Common Questions">
        <Faqs />
        <RiskWarning />
      </Section>

      <ContactStrip />
    </>
  );
}
