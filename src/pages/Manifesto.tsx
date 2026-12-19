import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Container } from '../components/ui/Container';
import { useLanguage } from '../hooks/useLanguage';
import { MANIFESTO } from '../constants/manifesto';

export function ManifestoTeaser() {
  const { language } = useLanguage();
  const copy = MANIFESTO[language];
  return (
    <section id="manifesto" className="scroll-mt-24 bg-brand-midnight py-16 text-white sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl border-l-2 border-brand-cyan pl-6 sm:pl-10">
          <p className="mb-4 text-sm font-semibold text-brand-cyan">{copy.label}</p>
          <h2 className="text-3xl font-bold leading-tight sm:text-5xl">{copy.headline}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-indigo-100/90">{copy.sub}</p>
          <Link to={`/${language}/manifesto`} className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-cyan hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan">
            {copy.link}<ArrowRight aria-hidden="true" className="h-5 w-5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function ManifestoPage() {
  const { language } = useLanguage();
  const copy = MANIFESTO[language];
  return (
    <>
      <SEO title={copy.title} description={copy.description} canonical={`https://humanaise.com/${language}/manifesto`} />
      <article className="bg-brand-midnight pb-24 pt-36 text-white sm:pb-32 sm:pt-44">
        <Container>
          <div className="mx-auto max-w-4xl">
            <header className="border-b border-white/15 pb-12 sm:pb-16">
              <p className="mb-5 text-sm font-semibold tracking-wide text-brand-cyan">{copy.label} HumanAIse</p>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">{copy.headline}</h1>
              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-indigo-100/90">{copy.sub}</p>
            </header>
            <div className="divide-y divide-white/15">
              {copy.principles.map(([heading, body]) => (
                <section key={heading} className="grid gap-3 py-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:gap-12 sm:py-10">
                  <h2 className="text-2xl font-semibold leading-snug">{heading}</h2>
                  <p className="text-base leading-relaxed text-indigo-100/90 sm:text-lg">{body}</p>
                </section>
              ))}
            </div>
            <div className="mt-6 border-l-2 border-brand-cyan pl-6 sm:pl-10">
              <p className="text-3xl font-bold leading-tight text-brand-cyan sm:text-4xl">{copy.closing}</p>
              <p className="mt-6 text-lg font-medium">HumanAIse. Your AI. Your data. Your freedom.</p>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-indigo-100/80">{copy.note}</p>
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}
