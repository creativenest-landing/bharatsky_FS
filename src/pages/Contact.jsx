import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import { H2, useTitle } from '../components/ui';
import { ContactDetails } from '../components/ServiceInfo';
import { Card, PageTitle, Section, Text } from '../components/Simple';
import { SITE } from '../data/site';

export default function Contact() {
  useTitle('Contact');
  return (
    <>
      <PageTitle title="Contact" image="dubai-evening">Ask us a question or request an introduction to a licensed broker.</PageTitle>

      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <div className="grid gap-4">
            <H2>Get in Touch</H2>
            <Text>Call, email or use the form. Tell us what you are looking for and how we can reach you.</Text>
            <ContactDetails />
          </div>
          <ContactForm />
        </div>
      </Section>

      <Section grey title="Before You Contact Us">
        <div className="grid gap-4 md:grid-cols-3">
          <Card title="Our role">We only introduce clients to licensed brokers. We cannot give investment advice or tell you what to trade.</Card>
          <Card title="Stay safe">We never ask for money, passwords or security codes. If someone does this in our name, call us on {SITE.phone}.</Card>
          <Card title="Complaints">
            Email or call us. We reply within 3 working days to confirm we have your complaint, and aim to give a final answer within 20 working
            days. Complex cases can take up to 8 weeks. Read our <Link to="/complaints" className="underline">Complaints Procedure</Link>.
          </Card>
        </div>
      </Section>
    </>
  );
}
