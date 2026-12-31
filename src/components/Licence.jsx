import Icon from './Icons';
import { Button, Chip, Container, H2, Lead, Muted } from './ui';
import { CMA_LICENCE, LICENCE, SITE } from '../data/site';

const external = { target: '_blank', rel: 'noreferrer' };

/* Slim bar above the header on every page */
export function LicenceBar() {
  return (
    <div className="bg-panel px-4 py-2 text-center text-xs leading-normal text-copy">
      <Icon name="shield" className="mr-1.5 inline-block size-3.5 align-[-2px] text-brand" />
      <span className="hidden sm:inline">Licensed by the Capital Market Authority (UAE) for Introduction only · </span>
      <span className="sm:hidden">CMA licensed · Introduction only · </span>
      <span className="whitespace-nowrap">No. {CMA_LICENCE.number}</span>{' '}
      <a href={CMA_LICENCE.registerUrl} {...external} className="ml-1 font-medium underline underline-offset-2">Verify</a>
    </div>
  );
}

/* What the CMA register says our category does not allow. Shown beside trading content. */
export function LicenceNotice({ className = '' }) {
  return (
    <p className={`flex gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-[13px] leading-normal text-copy ${className}`}>
      <Icon name="shield" className="mt-px size-5 shrink-0 text-brand" />
      <span><strong>Our licence:</strong> {CMA_LICENCE.notice}</span>
    </p>
  );
}

const CMA_ROWS = [
  ['Regulator', 'Capital Market Authority (UAE)'],
  ['Licence no.', CMA_LICENCE.number],
  ['Category', CMA_LICENCE.category],
  ['Licensed activity', 'Introduction only'],
  ['Valid until', CMA_LICENCE.validUntil],
];

const DUBAI_ROWS = [
  ['Issued by', 'Dubai Economy and Tourism (DET)'],
  ['Licence no.', LICENCE.number],
  ['Register no.', LICENCE.register],
  ['Activity', LICENCE.activity],
  ['Valid until', LICENCE.validUntil],
];

function LicenceRows({ title, rows }) {
  return (
    <>
      <h4 className="mb-2 mt-6 text-[13px] font-semibold uppercase tracking-[.06em] text-[#c9c9c9]">{title}</h4>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-0.5 border-t border-white/10 py-2.5 text-[15px] sm:grid-cols-[140px_1fr] sm:gap-4">
            <dt className="text-[#a8a8a8]">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/* Home: who we are, with both licences */
export function LicensedAbout() {
  return (
    <section className="py-16 md:py-[100px]" id="about-us">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-[60px]">
        <div>
          <Chip>About Us</Chip>
          <H2 className="mb-6">A Dubai Company Licensed<br />For <Muted>Introduction.</Muted></H2>
          <p lang="ar" dir="rtl" className="mb-4 text-left text-lg font-medium text-ink">{SITE.nameAr}</p>
          <Lead>
            {SITE.name} introduces individuals and businesses in the UAE to licensed brokers. We are licensed by the Capital Market Authority for
            this one activity.
          </Lead>
          <Lead>
            We are not a broker. We never hold your money, execute trades or give investment advice. The broker does its part under its own
            licence, and the decision is always yours.
          </Lead>
          <Button to="/about" variant="outline" size="sm" className="mt-7">More about us</Button>
        </div>
        <div className="rounded-card bg-night p-6 text-white sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand"><Icon name="shield" className="size-5" /></span>
            <h3 className="text-[21px] font-medium">Our Licences</h3>
          </div>
          <LicenceRows title="Capital Market Authority" rows={CMA_ROWS} />
          <LicenceRows title="Dubai commercial licence" rows={DUBAI_ROWS} />
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button href={CMA_LICENCE.registerUrl} size="sm" {...external}>Verify CMA licence</Button>
            <Button to="/licences-and-regulation" variant="white" size="sm">Licence details</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
