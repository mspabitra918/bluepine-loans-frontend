import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, routes, siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { Section } from "@/components/ui";
import { PageHeader } from "@/components/sections";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: `Get in touch with the ${siteConfig.name} support team by phone, email, or online form.`,
  path: routes.contact,
});

const { email, phone, phoneHref, hours } = siteConfig.contact;

const channels = [
  { icon: Phone, label: "Call us", value: phone, href: phoneHref },
  { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
  { icon: Clock, label: "Hours", value: hours },
  { icon: MapPin, label: "Headquarters", value: fullAddress },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We're here to help"
        description="Questions about an application, a payment, or our products? Reach out and a member of our support team will get back to you."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <ul className="space-y-4 lg:col-span-5">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li
                key={label}
                className="flex gap-4 rounded-2xl border border-line bg-white p-5"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm text-muted">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="font-semibold text-ink hover:text-brand-700"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="font-semibold text-ink">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-3xl border border-line bg-white p-6 shadow-xl shadow-brand-900/5 sm:p-10 lg:col-span-7">
            <h2 className="text-2xl font-bold text-ink">Send us a message</h2>
            <p className="mt-2 text-body">
              We typically respond within one business day.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
