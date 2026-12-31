import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Icon from './Icons';
import { Button, Container } from './ui';
import { CMA_LICENCE, LEGAL_LINKS, LICENCE, NAV, SITE } from '../data/site';

function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  // `key` changes on every click, so choosing the same section twice still scrolls to it
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return null;
}

function Logo({ dark = false }) {
  return (
    <Link to="/" aria-label={`${SITE.short} Financial Services L.L.C, home`} className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap">
      <Icon name="logo" className="h-6 w-8 shrink-0 fill-brand" />
      <span className="grid leading-tight">
        <span className="text-xl font-semibold tracking-[-0.01em]">{SITE.short}</span>
        <span className={`text-[11px] sm:text-xs ${dark ? 'text-white/75' : 'text-grey'}`}>Financial Services L.L.C</span>
      </span>
    </Link>
  );
}

function TopBar() {
  return (
    <div className="hidden bg-night py-2 text-[13px] text-mute md:block">
      <Container className="flex items-center justify-between gap-6">
        <span className="flex items-center gap-2">
          <Icon name="shield" className="size-4 shrink-0 text-brand" />
          <span><span className="hidden xl:inline">Licensed by the UAE Capital Market Authority · </span>Introduction only · Licence No. {CMA_LICENCE.number}</span>
        </span>
        <span className="flex shrink-0 items-center gap-6">
          <span className="hidden items-center gap-2 lg:flex"><Icon name="clock" className="size-4" />{SITE.hoursShort}</span>
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-2"><Icon name="mail" className="size-4" />{SITE.email}</a>
          <a href={SITE.phoneHref} className="flex items-center gap-2"><Icon name="phone" className="size-4" />{SITE.phone}</a>
        </span>
      </Container>
    </div>
  );
}

// The current page has bold text and an orange line at the bottom of the bar
const navLink = ({ isActive }) =>
  `flex items-center border-b-[3px] pt-[3px] ${isActive ? 'border-brand font-semibold text-ink' : 'border-transparent font-medium text-copy'}`;

const mobileLink = ({ isActive }) =>
  `flex items-center justify-between rounded-xl px-4 py-3 text-base ${isActive ? 'bg-brand/10 font-semibold text-ink' : 'font-medium text-copy'}`;

function Header() {
  const [open, setOpen] = useState(false);
  const { key } = useLocation();

  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    if (!open) return;
    const onKey = e => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white text-ink">
      <Container className="flex h-18 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main menu" className="hidden h-full gap-7 text-base md:flex lg:gap-10">
          {NAV.map(({ to, label }) => <NavLink key={to} to={to} end className={navLink}>{label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <Button to="/contact" size="sm" className="max-[359px]:hidden">Get Started</Button>
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-panel md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(o => !o)}
          >
            {open ? <Icon name="cross" className="size-5" /> : (
              <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            )}
          </button>
        </div>
      </Container>
      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-y border-line bg-white p-4 shadow-lg md:hidden">
          <nav aria-label="Main menu" className="grid gap-1">
            {NAV.map(({ to, label }) => (
              <NavLink key={to} to={to} end className={mobileLink}>{label}<span aria-hidden="true" className="text-brand">›</span></NavLink>
            ))}
          </nav>
          <div className="mt-3 grid gap-3 border-t border-line px-4 pt-4 text-[15px]">
            <a href={SITE.phoneHref} className="flex items-center gap-2.5"><Icon name="phone" className="size-[18px] text-brand" />{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5"><Icon name="mail" className="size-[18px] text-brand" />{SITE.email}</a>
            <p className="flex items-center gap-2.5"><Icon name="clock" className="size-[18px] shrink-0 text-brand" />{SITE.hoursShort}</p>
            <p className="flex items-center gap-2.5 text-grey"><Icon name="shield" className="size-[18px] shrink-0 text-brand" />CMA Licence No. {CMA_LICENCE.number}</p>
          </div>
        </div>
      )}
    </header>
  );
}

function FooterLinks({ title, links, className = '' }) {
  return (
    <nav aria-label={title} className={className}>
      <h2 className="mb-3 text-base font-semibold text-white">{title}</h2>
      <ul className="grid gap-2.5">
        {links.map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}
      </ul>
    </nav>
  );
}

/* Highlighted box for the points every visitor should see */
function FooterPoint({ icon, title, warning = false, children }) {
  return (
    <section className={`rounded-card border bg-white/8 p-5 sm:p-6 ${warning ? 'border-[#ef4444]' : 'border-brand'}`}>
      <h2 className="mb-3 flex items-center gap-3 text-lg font-semibold text-white">
        <span className={`grid size-9 shrink-0 place-items-center rounded-full ${warning ? 'bg-[#dc2626]' : 'bg-brand'}`}><Icon name={icon} className="size-5" /></span>
        {title}
      </h2>
      <div className="grid gap-3">{children}</div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-night pt-12 pb-6 text-[15px] leading-[1.6] text-white/75 [&_strong]:font-semibold [&_strong]:text-white">
      <Container>
        <div className="grid gap-x-8 gap-y-7 min-[360px]:grid-cols-[.7fr_1.1fr] lg:grid-cols-[1.4fr_.7fr_1.1fr_1.4fr]">
          <div className="text-white min-[360px]:col-span-2 lg:col-span-1">
            <Logo dark />
            <p className="mt-4 max-w-[300px] text-white/75">We introduce individuals and businesses in the UAE to licensed brokers.</p>
            <Button to="/contact" size="sm" className="mt-5">Get Started</Button>
          </div>
          <FooterLinks title="Pages" links={NAV.map(({ to, label }) => [label, to])} />
          <FooterLinks title="Legal Documents" links={LEGAL_LINKS} />
          <div className="min-[360px]:col-span-2 lg:col-span-1">
            <h2 className="mb-3 text-base font-semibold text-white">Contact Us</h2>
            <ul className="grid gap-3 [&_svg]:mt-0.5 [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-brand">
              <li><a href={SITE.phoneHref} className="flex gap-3 font-medium text-white"><Icon name="phone" />{SITE.phone}</a></li>
              <li><a href={`mailto:${SITE.email}`} className="flex gap-3 font-medium text-white"><Icon name="mail" />{SITE.email}</a></li>
              <li className="flex gap-3"><Icon name="clock" />{SITE.hours}</li>
              <li className="flex gap-3"><Icon name="pin" />{SITE.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-3">
          <FooterPoint icon="shield" title="Our Licences">
            <p>
              <strong>CMA Licence No. {CMA_LICENCE.number}</strong><br />
              {CMA_LICENCE.authority}, formerly the SCA. {CMA_LICENCE.category}, for the activity “{CMA_LICENCE.activity}”. Valid until{' '}
              {CMA_LICENCE.validUntil}.
            </p>
            <p>
              <strong>Dubai Commercial Licence No. {LICENCE.number}</strong><br />
              {LICENCE.authority}. Valid until {LICENCE.validUntil}.
            </p>
          </FooterPoint>
          <FooterPoint icon="chat" title="Our Role: Introduction Only">
            <p>
              <strong>We do not give investment advice or hold client funds or assets.</strong> We do not carry out trading, execute orders or manage
              portfolios. We are not licensed for brokerage in derivatives, unregulated commodity contracts or spot foreign exchange.
            </p>
            <p>These services are provided only by the licensed broker, under its own licence and the laws that apply to it.</p>
          </FooterPoint>
          <FooterPoint icon="alert" title="Risk Warning" warning>
            <p>
              <strong>You can lose your capital quickly.</strong> OTC derivatives are leveraged products and may not be suitable for everyone. Never
              trade with money you cannot afford to lose.
            </p>
            <p>Consider your objectives, experience and finances first. If you are unsure, ask a qualified financial adviser.</p>
            <p><Link to="/risk-disclosure" className="font-medium text-white underline underline-offset-4">Read the full Risk Disclosure</Link></p>
          </FooterPoint>
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-white/15 pt-5 text-sm">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p lang="ar" dir="rtl">{SITE.nameAr}</p>
        </div>
      </Container>
    </footer>
  );
}

export default function Layout() {
  return (
    <>
      <TopBar />
      <Header />
      <main><Outlet /></main>
      <Footer />
      <ScrollManager />
    </>
  );
}
