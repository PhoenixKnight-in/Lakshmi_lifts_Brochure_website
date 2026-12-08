import { Phone, MessageCircle, Mail, Clock, Wrench } from 'lucide-react';
import Seo from '../../components/ui/Seo.jsx';
import PageHead from '../../components/blocks/PageHead.jsx';
import Section, { SectionHead } from '../../components/ui/Section.jsx';
import Demo from '../../components/ui/Demo.jsx';
import TextLink from '../../components/ui/TextLink.jsx';
import Offices from '../../components/blocks/Offices.jsx';
import EnquiryForm from './EnquiryForm.jsx';
import { site } from '../../config/site.js';
import { locations } from '../../data/locations.js';
import { telHref, whatsappHref, mailHref } from '../../lib/contact-links.js';
import { organizationLd } from '../../lib/seo.js';
import styles from './Contact.module.css';

const icon = { size: 18, strokeWidth: 1.5, 'aria-hidden': true };

export default function Contact() {
  const ways = [
    {
      id: 'phone',
      Icon: Phone,
      label: 'Sales and enquiries',
      value: site.contact.phone.display,
      href: telHref(),
    },
    {
      id: 'service',
      Icon: Wrench,
      label: 'Breakdowns and service',
      value: site.contact.servicePhone.display,
      href: telHref(site.contact.servicePhone),
    },
    {
      id: 'whatsapp',
      Icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Message us',
      href: whatsappHref(),
      external: true,
    },
    {
      id: 'email',
      Icon: Mail,
      label: 'Email',
      value: site.contact.email.value,
      href: mailHref('Enquiry from the website'),
    },
  ];

  return (
    <>
      <Seo
        title="Contact"
        description="Call, WhatsApp or email Lakshmi Lifts in Coimbatore and Tiruppur, or send an enquiry about a new lift, a service contract or a repair."
        jsonLd={organizationLd()}
      />
      <PageHead
        title="Talk to the engineers"
        lead="Call or message for a quick answer, or send the form and we will call you back to arrange a site survey."
      />

      <Section id="contact" labelledBy="ways-title">
        <div className={styles.layout}>
          <div className={styles.details}>
            <h2 id="ways-title" className="visually-hidden">
              Ways to reach us
            </h2>
            <Demo as="ul" role="list" className={styles.ways}>
              {ways.map(({ id, Icon, label, value, href, external }) => (
                <li key={id}>
                  <a
                    href={href}
                    className={styles.way}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <span className={styles.wayIcon}>
                      <Icon {...icon} />
                    </span>
                    <span className={styles.wayText}>
                      <span className={styles.wayLabel}>{label}</span>
                      <span className={styles.wayValue}>{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </Demo>
            <Demo as="p" className={styles.hours}>
              <Clock {...icon} />
              <span>
                {site.contact.hours.value}. {site.contact.breakdownLine.value}.
              </span>
            </Demo>
          </div>
          <div className={styles.formCol}>
            <EnquiryForm />
          </div>
        </div>
      </Section>

      <Section id="offices" tone="alt" labelledBy="offices-title">
        <SectionHead
          id="offices-title"
          floor="8.01"
          title="Find us"
          lead="Visits to the works are welcome by appointment: see doors, panels and finishes before you choose."
        />
        <Offices />
      </Section>

      <Section id="coverage" labelledBy="coverage-title">
        <div className={styles.coverage}>
          <SectionHead
            id="coverage-title"
            floor="8.02"
            title="Where we work"
            lead={locations.map((l) => l.name).join(', ')}
            action={<TextLink to="/service-areas">Service areas</TextLink>}
            align="stack"
          />
        </div>
      </Section>
    </>
  );
}
