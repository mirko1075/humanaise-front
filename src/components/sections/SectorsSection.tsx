import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shirt, CalendarCheck, FileSignature, Briefcase, BookOpen } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { useTranslation } from '../../hooks/useTranslation';
import { useLanguage } from '../../hooks/useLanguage';
import { SECTORS, sectorHref, type SectorKey } from '../../constants/sectors';
import { staggerContainer, staggerItem, scrollViewport } from '../../utils/animations';

const icons: Record<SectorKey, typeof Shirt> = {
  serigrafie: Shirt,
  frontDesk: CalendarCheck,
  preventivi: FileSignature,
  studiProfessionali: Briefcase,
  documentazione: BookOpen,
};

export function SectorsSection() {
  const t = useTranslation();
  const { language } = useLanguage();
  const s = t.landing.sectors;

  return (
    <section id="sectors" className="py-12 sm:py-20 bg-slate-900" aria-labelledby="sectors-title">
      <Container>
        <SectionHeading id="sectors-title" title={s.title} subtitle={s.subtitle} theme="dark" />

        <motion.ul
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          {SECTORS.map(({ key, link }) => {
            const Icon = icons[key];
            const item = s.items[key];
            // The Italian-only page keeps its Italian URL; the link text says so in other languages.
            const otherLanguage = link.kind === 'italianOnly' && language !== 'it';
            return (
              <motion.li
                key={key}
                variants={staggerItem}
                className="flex flex-col p-6 border border-white/[0.1] rounded-2xl bg-white/[0.05]"
              >
                <Icon className="h-10 w-10 text-blue-400 mb-4" aria-hidden="true" />
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-indigo-200 flex-1">{item.text}</p>
                <Link
                  to={sectorHref(link, language)}
                  hrefLang={otherLanguage ? 'it' : undefined}
                  className="inline-flex items-center gap-1.5 mt-5 font-medium text-blue-300 hover:text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                >
                  {item.linkLabel}
                  {otherLanguage && ` ${s.inItalian}`}
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </section>
  );
}
