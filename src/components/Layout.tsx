import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';

export const WHATSAPP_NUMBER = '263790912255';
export const WHATSAPP_DISPLAY = '+263 79 091 2255';
export const OFFICE_EMAIL = 'advisory@bramwell.co.zw';
export const OFFICE_ADDRESS = '4th Floor, 107 Samora Machel Ave, Harare CBD';
export const OFFICE_HOURS = 'Mon–Fri, 08:00–17:00 CAT';

const NAV_ITEMS = [
  { label: 'Services', to: '/services' },
  { label: 'Retainers', to: '/retainers' },
  { label: 'Tax & Insights', to: '/insights' },
  { label: 'About', to: '/about' },
];

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const generalWhatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Bramwell Advisory, I would like to discuss monthly accounting and ZIMRA compliance support for our business in Harare.'
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F3EFE6] text-[#1C2522]">
      <header className="sticky top-0 z-50 bg-[#F3EFE6]/92 backdrop-blur-md border-b border-[#DDD6C8]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Mark */}
          <Link
            to="/"
            className="inline-flex items-center focus-visible:outline-offset-4"
            aria-label="Bramwell Advisory — Home"
          >
            <BrandMark variant="dark" />
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#122620] border-[#A87B36]'
                      : 'text-[#55615C] border-transparent hover:text-[#122620]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book"
              className="hidden md:inline-flex items-center justify-center rounded-full bg-[#122620] text-[#F5F3EE] px-5 py-2 text-sm font-medium hover:bg-[#1B362E] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Book a Call
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DDD6C8] bg-[#FFFFFF] text-[#122620] hover:bg-[#E9E4D9]/50 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile slide-down drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="md:hidden border-t border-[#DDD6C8] bg-[#F3EFE6] px-4 pt-3 pb-5 shadow-sm"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#DDD6C8]">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `py-3.5 text-base font-medium flex items-center justify-between ${
                      isActive ? 'text-[#122620]' : 'text-[#55615C]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-sm ${
                      pathname === item.to || pathname.startsWith(`${item.to}/`)
                        ? 'bg-[#A87B36]'
                        : 'bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
                </NavLink>
              ))}
            </nav>
            <div className="pt-4">
              <Link
                to="/book"
                className="w-full inline-flex items-center justify-center rounded-full bg-[#122620] text-[#F5F3EE] px-5 py-3 text-sm font-medium hover:bg-[#1B362E] transition-colors"
              >
                Book a Call
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="relative bg-[#122620] text-[#F5F3EE] border-t border-[#A87B36]/40 overflow-hidden">
        <div
          className="absolute inset-0 ledger-grid-dark pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
          {/* Top hairline ledger rule */}
          <div className="border-t border-[#F5F3EE]/15 pt-10 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
            {/* Firm column */}
            <div className="md:col-span-5 space-y-5">
              <Link to="/" aria-label="Bramwell Advisory — Home">
                <BrandMark variant="light" />
              </Link>
              <p className="text-sm leading-relaxed text-[#F5F3EE]/80 max-w-md">
                Fixed-fee monthly accounting, ZIMRA statutory compliance, payroll administration,
                and dual-currency USD/ZiG financial reporting for established Zimbabwean businesses.
              </p>
              <p className="text-xs tracking-[0.01em] text-[#C69C57] pt-1 border-t border-[#F5F3EE]/12 inline-block">
                Registered Public Accountants &amp; ZIMRA Tax Agents
              </p>
            </div>

            {/* Practice routes */}
            <div className="md:col-span-3 space-y-4">
              <h2 className="font-display text-sm font-semibold text-[#F5F3EE] tracking-tight">
                Practice
              </h2>
              <ul className="space-y-2.5 text-sm text-[#F5F3EE]/75">
                <li>
                  <Link to="/" className="hover:text-[#F5F3EE] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#F5F3EE] transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/retainers" className="hover:text-[#F5F3EE] transition-colors">
                    Monthly Retainers &amp; Estimator
                  </Link>
                </li>
                <li>
                  <Link to="/insights" className="hover:text-[#F5F3EE] transition-colors">
                    Tax Calendar &amp; Insights
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#F5F3EE] transition-colors">
                    About the Practice
                  </Link>
                </li>
                <li>
                  <Link to="/book" className="hover:text-[#F5F3EE] transition-colors">
                    Book a Consultation
                  </Link>
                </li>
              </ul>
            </div>

            {/* Harare office details */}
            <div className="md:col-span-4 space-y-4">
              <h2 className="font-display text-sm font-semibold text-[#F5F3EE] tracking-tight">
                Harare Office
              </h2>
              <div className="space-y-2 text-sm text-[#F5F3EE]/80 leading-relaxed">
                <p>{OFFICE_ADDRESS}</p>
                <p className="text-[#F5F3EE]/65">{OFFICE_HOURS}</p>
                <p>
                  <a
                    href={`mailto:${OFFICE_EMAIL}`}
                    className="hover:text-[#F5F3EE] underline decoration-[#F5F3EE]/30 underline-offset-4 transition-colors"
                  >
                    {OFFICE_EMAIL}
                  </a>
                </p>
              </div>
              <div className="pt-2">
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F3EE] border border-[#F5F3EE]/25 rounded-md px-4 py-2 hover:border-[#A87B36] hover:text-[#F5F3EE] transition-colors"
                >
                  <span>WhatsApp Business ({WHATSAPP_DISPLAY})</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C69C57]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#F5F3EE]/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#F5F3EE]/60">
            <p>© {new Date().getFullYear()} Bramwell Advisory (Private) Limited. Harare, Zimbabwe.</p>
            <p>ICAZ · PAAB · ZIMRA Registered Tax Agents</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
