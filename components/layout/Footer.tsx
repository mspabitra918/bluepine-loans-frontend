import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container, Logo } from "@/components/ui";
import { footerNav, fullAddress, siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const { email, phone, phoneHref, hours } = siteConfig.contact;

  return (
    <footer className="bg-brand-900 text-brand-100">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo inverse />
            <p className="mt-4 max-w-xs leading-relaxed text-brand-200">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-brand-200 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Support
            </h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex gap-3">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-accent-400"
                  aria-hidden
                />
                <a href={`mailto:${email}`} className="hover:text-white">
                  {email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-accent-400"
                  aria-hidden
                />
                <span>
                  <a href={phoneHref} className="hover:text-white">
                    {phone}
                  </a>
                  <span className="block text-brand-200">{hours}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-accent-400"
                  aria-hidden
                />
                <address className="not-italic">{fullAddress}</address>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-xs leading-relaxed text-brand-200">
          <p>
            All loan approvals, rates, and funding times depend on individual
            eligibility verification, bank authorization, and underwriting
            guidelines. Loans are not available in all states.
          </p>
          <p className="mt-4">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
