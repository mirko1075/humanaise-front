import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, ClipboardList, Inbox, Activity, Receipt, Mail, ArrowRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { SerigrafieLeadForm } from '../components/sections/SerigrafieLeadForm';
import { COPY } from '../constants/verticals/serigrafie';
import { CONTACT_INFO } from '../constants/contact';

// Form publication is separate from page publication (Mirko, 14/12/2026): the form stays off until the
// HubSpot HumanAIse credential is in n8n and the end-to-end test passes. Turn on with
// VITE_SERIGRAFIE_FORM_ENABLED=true (build) and SERIGRAFIE_FORM_ENABLED=true (api/lead-serigrafie).
const FORM_ENABLED = import.meta.env.VITE_SERIGRAFIE_FORM_ENABLED === 'true';
import { staggerContainer, staggerItem, scrollViewport } from '../utils/animations';

const SOLUTION_ICONS = [Inbox, ClipboardList, Activity, Receipt];

export function Serigrafie() {
  const formRef = useRef<HTMLElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
    formRef.current?.querySelector<HTMLElement>('input:not([tabindex="-1"])')?.focus({ preventScroll: true });
  };

  return (
    <div lang="it">
      {/* Hero */}
      <section className="relative min-h-[70vh] pt-28 pb-16 flex items-center bg-gradient-to-br from-primary-950 via-primary-900 to-indigo-900 overflow-hidden">
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px]" aria-hidden="true" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-indigo-500/10 rounded-full blur-[100px]" aria-hidden="true" />
        <Container className="relative z-10">
          {/* Static, not animated: the prerendered H1 must be visible before JavaScript runs (SEO, LCP). */}
          <div className="max-w-3xl mx-auto text-center">
            <nav aria-label="Percorso" className="mb-6 text-sm text-primary-300">
              <ol className="flex justify-center gap-2">
                <li>
                  <Link to="/it" className="underline hover:text-white">{COPY.breadcrumb.home}</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{COPY.breadcrumb.current}</li>
              </ol>
            </nav>
            <p className="text-sm font-semibold uppercase tracking-wider text-secondary-400 mb-4">{COPY.hero.eyebrow}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{COPY.hero.title}</h1>
            <p className="text-xl text-primary-200 mb-8">{COPY.hero.subtitle}</p>
            <Button size="lg" onClick={scrollToForm}>
              {COPY.hero.cta}
            </Button>
            <p className="text-sm text-primary-300 mt-4">{COPY.hero.microcopy}</p>
          </div>
        </Container>
      </section>

      {/* Problemi */}
      <section className="py-20 bg-primary-950">
        <Container>
          <SectionHeading title={COPY.problems.title} theme="dark" />
          <motion.ul
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
          >
            {COPY.problems.items.map((item) => (
              <motion.li key={item.title} variants={staggerItem} className="flex items-start gap-4 p-6 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <AlertCircle className="w-6 h-6 text-red-400 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-primary-200">{item.text}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </Container>
      </section>

      {/* Soluzione */}
      <section className="py-20 bg-primary-900">
        <Container>
          <SectionHeading title={COPY.solution.title} subtitle={COPY.solution.intro} theme="dark" />
          <motion.ul
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
          >
            {COPY.solution.items.map((item, i) => {
              const Icon = SOLUTION_ICONS[i];
              return (
                <motion.li key={item.title} variants={staggerItem} className="flex items-start gap-4 p-6 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-blue-300" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-primary-200">{item.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
          <p className="text-center text-sm text-primary-300 mt-8 max-w-2xl mx-auto">{COPY.solution.note}</p>
        </Container>
      </section>

      {/* Benefici attesi */}
      <section className="py-20 bg-primary-950">
        <Container>
          <SectionHeading title={COPY.benefits.title} theme="dark" />
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {COPY.benefits.items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-secondary-400 mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-lg text-primary-200">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-center text-sm text-primary-300 mt-8 max-w-2xl mx-auto">{COPY.benefits.disclaimer}</p>
        </Container>
      </section>

      {/* Come funziona */}
      <section className="py-20 bg-primary-900">
        <Container>
          <SectionHeading title={COPY.howItWorks.title} theme="dark" />
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {COPY.howItWorks.steps.map((step, i) => (
              <li key={step.title} className="p-6 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center mb-4">
                  <span className="text-sm font-bold text-blue-300">{i + 1}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-primary-200">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="flex items-center justify-center gap-2 text-center text-secondary-400 font-medium mt-8">
            <Mail className="w-5 h-5" aria-hidden="true" />
            {COPY.howItWorks.note}
          </p>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-primary-950">
        <Container>
          <SectionHeading title={COPY.faq.title} theme="dark" />
          <div className="max-w-3xl mx-auto space-y-4">
            {COPY.faq.items.map((item) => (
              <details key={item.question} className="group rounded-xl bg-white/[0.04] border border-white/[0.08] p-5 open:bg-white/[0.06]">
                <summary className="cursor-pointer list-none flex justify-between items-center gap-4 text-lg font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded">
                  <h3>{item.question}</h3>
                  <span className="text-blue-300 transition-transform group-open:rotate-45 text-2xl leading-none" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-primary-200">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Approfondimenti: link interni verso pagine pertinenti */}
      <section className="py-16 bg-primary-900" aria-labelledby="related-title">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 id="related-title" className="text-2xl font-bold text-white text-center mb-8">{COPY.related.title}</h2>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {COPY.related.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group flex h-full flex-col p-5 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-colors"
                  >
                    <span className="flex items-center justify-between gap-2 font-semibold text-white">
                      {link.label}
                      <ArrowRight className="w-4 h-4 text-blue-300 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                    <span className="mt-2 text-sm text-primary-200">{link.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Form */}
      <section ref={formRef} id="richiedi-analisi" className="py-20 bg-primary-900 scroll-mt-20" aria-labelledby="form-title">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 id="form-title" className="text-3xl font-bold text-white mb-4">{COPY.form.title}</h2>
              <p className="text-xl text-primary-200">{COPY.form.subtitle}</p>
            </div>
            <div className="bg-white/[0.04] border border-white/[0.1] rounded-2xl p-6 sm:p-8">
              {FORM_ENABLED ? (
                <SerigrafieLeadForm />
              ) : (
                <div className="text-center py-6">
                  <h3 className="text-xl font-semibold text-white mb-3">{COPY.form.disabled.title}</h3>
                  <p className="text-primary-200">
                    {COPY.form.disabled.text}{' '}
                    <a href={`mailto:${CONTACT_INFO.email}`} className="underline text-blue-300 hover:text-white">
                      {CONTACT_INFO.email}
                    </a>{' '}
                    {COPY.form.disabled.after}
                  </p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
