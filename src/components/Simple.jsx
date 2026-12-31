import Icon from './Icons';
import { Button, Container, H2 } from './ui';
import { CMA_LICENCE, LICENCE, SITE } from '../data/site';

/* Plain building blocks shared by Home, About, Services and Contact */

export const Text = ({ children, className = '' }) => <p className={`text-base leading-[1.7] text-copy ${className}`}>{children}</p>;

/* Photos are from Unsplash (free licence) and saved in public/images */
export function Photo({ name, alt, className = '' }) {
  return <img src={`/images/${name}.webp`} alt={alt} loading="lazy" className={`w-full rounded-card object-cover ${className}`} />;
}

export function PageTitle({ title, image, children }) {
  return (
    <section className={`relative overflow-hidden bg-night text-white ${image ? 'py-16 sm:py-24' : 'py-11 sm:py-14'}`}>
      {image && (
        <>
          <img src={`/images/${image}.webp`} alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-night/60 sm:bg-transparent sm:bg-linear-to-r sm:from-night sm:via-night/75 sm:to-night/20" />
        </>
      )}
      <Container className="relative">
        <h1 className="text-[28px] font-medium leading-tight tracking-[-0.02em] sm:text-[34px]">{title}</h1>
        <p className={`mt-3 text-base leading-[1.6] ${image ? 'max-w-[520px] text-white/90' : 'max-w-[700px] text-mute'}`}>{children}</p>
      </Container>
    </section>
  );
}

export function Section({ id, title, intro, grey = false, children }) {
  return (
    <section id={id} className={`scroll-mt-18 py-12 sm:py-14 ${grey ? 'bg-panel' : ''}`}>
      <Container>
        {title && <H2 className={intro ? 'mb-2' : 'mb-6'}>{title}</H2>}
        {intro && <Text className="mb-6 max-w-[760px]">{intro}</Text>}
        {children}
      </Container>
    </section>
  );
}

export function Card({ icon, title, children }) {
  return (
    <div className="rounded-card border border-line bg-white p-6">
      {icon && <span className="mb-4 grid size-10 place-items-center rounded-full bg-brand text-white"><Icon name={icon} className="size-5" /></span>}
      <h3 className="mb-2 text-lg font-medium">{title}</h3>
      <div className="text-[15px] leading-[1.65] text-copy">{children}</div>
    </div>
  );
}

export function DetailTable({ title, rows, children }) {
  return (
    <div className="rounded-card border border-line bg-white p-6">
      <h3 className="mb-3 text-lg font-medium">{title}</h3>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[110px_1fr] gap-3 border-t border-line py-2.5 text-[15px] leading-normal sm:grid-cols-[150px_1fr]">
            <dt className="text-grey">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}

export function CmaLicence() {
  return (
    <DetailTable
      title="Capital Market Authority licence"
      rows={[
        ['Issued by', CMA_LICENCE.authority],
        ['Licence no.', CMA_LICENCE.number],
        ['Category', CMA_LICENCE.category],
        ['Activity', 'Introduction only'],
        ['Issue date', CMA_LICENCE.issued],
        ['Valid until', CMA_LICENCE.validUntil],
      ]}
    >
      <Button href={CMA_LICENCE.registerUrl} target="_blank" rel="noreferrer" variant="outline" size="sm" className="mt-4">Verify CMA licence</Button>
    </DetailTable>
  );
}

export function DubaiLicence() {
  return (
    <DetailTable
      title="Dubai commercial licence"
      rows={[
        ['Issued by', LICENCE.authority],
        ['Licence no.', LICENCE.number],
        ['Register no.', LICENCE.register],
        ['Dubai Chamber no.', LICENCE.chamber],
        ['Activity', LICENCE.activity],
        ['Legal form', LICENCE.legalForm],
        ['Issue date', LICENCE.issued],
        ['Valid until', LICENCE.validUntil],
      ]}
    />
  );
}

export function ContactStrip({ grey = true }) {
  return (
    <Section grey={grey} title="Have any questions?" intro="Tell us what you are looking for. It is free to ask, and there is no obligation to go ahead.">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 text-[15px]">
        <Button to="/contact" size="sm">Contact us</Button>
        <a href={SITE.phoneHref} className="flex items-center gap-2"><Icon name="phone" className="size-[18px] text-brand" />{SITE.phone}</a>
        <a href={`mailto:${SITE.email}`} className="flex items-center gap-2"><Icon name="mail" className="size-[18px] text-brand" />{SITE.email}</a>
      </div>
    </Section>
  );
}
