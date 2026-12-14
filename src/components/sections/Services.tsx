import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Mail, FileText, MessageCircle, Workflow, Shirt, ArrowRight } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { useLanguage } from '../../hooks/useLanguage';
import { SERIGRAFIE_PATH } from '../../constants/verticals/serigrafie';
import { staggerContainer, staggerItem, scrollViewport } from '../../utils/animations';

const icons = [Mail, FileText, MessageCircle, Workflow];

export function Services() {
  const t = useTranslation();
  const { language } = useLanguage();
  return (
    <section id="services" className="py-12 sm:py-20 bg-indigo-900">
      <Container>
        <SectionHeading
          title={t.landing.services.title}
          subtitle={t.landing.services.subtitle}
          theme="dark"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          {t.landing.services.items.map((service, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={index}
                variants={staggerItem}
                className="p-6 border border-white/[0.1] rounded-2xl bg-white/[0.05] backdrop-blur-sm hover:bg-white/[0.08] transition-all duration-300"
              >
                <Icon className="h-12 w-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-indigo-200">{service.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Italian-only vertical landing: linked from the Italian home only (no translations exist). */}
        {language === 'it' && (
          <Link
            to={SERIGRAFIE_PATH}
            className="group mt-4 sm:mt-8 flex items-start sm:items-center gap-4 p-6 border border-blue-400/30 rounded-2xl bg-blue-500/10 hover:bg-blue-500/15 transition-colors duration-300"
          >
            <Shirt className="h-10 w-10 text-blue-300 shrink-0" aria-hidden="true" />
            <span className="flex-1">
              <span className="block text-xl font-semibold text-white">Automazioni per serigrafie e ricamifici</span>
              <span className="block text-indigo-200">
                Ordini da email e WhatsApp, schede di lavorazione digitali e avanzamento della produzione: richiedi un’analisi gratuita.
              </span>
            </span>
            <ArrowRight className="h-5 w-5 text-blue-300 shrink-0 self-center transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        )}
      </Container>
    </section>
  );
}
