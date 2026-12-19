export type Language = "en" | "it" | "es" | "fr";

export interface Translation {
  common: {
    nav: {
      home: string;
      about: string;
      news: string;
      services: string;
      roiCalculator: string;
      successStories: string;
      contact: string;
    };
    cta: {
      getStarted: string;
      learnMore: string;
      sendMessage: string;
    };
    sections: {
      about: string;
      services: string;
      industries: string;
      roi: string;
      reasons: string;
      contact: string;
      success: string;
      social: string;
    };
  };
  home: {
    seo: {
      title: string;
      description: string;
    };
    hero: {
      title: string;
      subtitle: string;
    };
  };
  news: {
    eyebrow: string;
    title: string;
    subtitle: string;
    feedAriaLabel: string;
    clientLabel: string;
    freshBadge: string;
    seoTitle: string;
    seoDescription: string;
  };
  about: {
    nav: {
      mission: string;
      journey: string;
      vision: string;
      values: string;
    };
    company: {
      name: string;
      slogan: string;
      mission: string;
      vision: string;
      founder: {
        story: string;
        story_2: string;
        story_3: string;
      };
      values: Array<{
        title: string;

        description: string;
      }>;
    };
    values: {
      title: string;
      subtitle: string;
    };
    mission: {
      title: string;
      description: string;
    };
    vision: {
      title: string;
      description: string;
    };
    journey: {
      title: string;
      description: string;
    };
    phylosophy: {
      quote: string;
      subtext: string;
    };
  };
  services: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
      examples: string[];
    }>;
  };
  industries: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  roi: {
    title: string;
    subtitle: string;
    panels: {
      staff: string;
      investment: string;
    };
    inputs: {
      employees: string;
      annualCostPerPerson: string;
      autoTaskPercent: string;
      aiEfficiency: string;
      setupCost: string;
      licensesPerYear: string;
      maintenancePerYear: string;
      analysisHorizon: string;
    };
    help: {
      employees: string;
      annualCostPerPerson: string;
      autoTaskPercent: string;
      aiEfficiency: string;
      setupCost: string;
      licensesPerYear: string;
      maintenancePerYear: string;
      analysisHorizon: string;
    };
    metrics: {
      totalSavings: string;
      totalAiCost: string;
      netRoi: string;
      paybackPeriod: string;
    };
    breakdown: {
      title: string;
      personnelCost: string;
      autoHours: string;
      effectiveSavingsYear: string;
      aiCostYear: string;
    };
    verdict: {
      excellent: string;
      solid: string;
      marginal: string;
      negative: string;
      configure: string;
    };
    chart: {
      title: string;
      savings: string;
      aiCost: string;
      net: string;
    };
    scenarios: {
      title: string;
      items: Array<{ title: string; description: string }>;
    };
    units: {
      now: string;
      year: string;
      months: string;
      lessThanMonth: string;
      na: string;
    };
    footer: string;
  };
  reasons: {
    title: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  contact: {
    title: string;
    subtitle: string;
    whatsappDisclaimer?: string;
    budgetDisclaimer?: string;
    form: {
      name: string;
      email: string;
      company: string;
      industry: string;
      message: string;
      budget: string;
      timeline: string;
      phone: string;
      whatsapp: string;
      /** Prefilled WhatsApp text: the assistant uses it to know the visitor comes from this site. */
      whatsappMessage: string;
      location: string;
      placeholders: {
        name: string;
        email: string;
        company: string;
        industry: string;
        message: string;
        budget: string;
        timeline: string;
        phone: string;
      };
      submit: string;
      successTitle: string;
      successMessage: string;
      industryOptions: {
        construction: string;
        hospitality: string;
        healthcare: string;
        saas: string;
        other: string;
      };
      budgetOptions: {
        under1k: string;
        from1kTo5k: string;
        from5kTo15k: string;
        over15k: string;
      };
      timelineOptions: {
        immediately: string;
        oneToThreeMonths: string;
        threeToSixMonths: string;
        justExploring: string;
      };
    };
  };
  success: {
    title: string;
    subtitle: string;
    items: Array<{
      quote: string;
      role: string;
    }>;
  };
  footer: {
    quickLinks: string;
    brandClarification?: string;
    whatsappDisclaimer?: string;
    legal?: {
      privacyPolicy: string;
      cookiePolicy: string;
      termsOfService: string;
    };
  };
  legal?: {
    privacyPolicy?: {
      title: string;
      lastUpdated: string;
      sections?: unknown;
    };
    termsOfService?: {
      title: string;
      lastUpdated: string;
      sections?: unknown;
    };
  };
  landing: {
    hero: {
      title: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };
    problem: {
      title: string;
      subtitle: string;
      painPoints: string[];
      closing: string;
    };
    vision: {
      title: string;
      subtitle: string;
      message: string;
    };
    services: {
      title: string;
      subtitle: string;
      items: Array<{
        title: string;
        description: string;
      }>;
    };
    aiCapabilities: {
      title: string;
      subtitle: string;
      items: Array<{
        title: string;
        description: string;
      }>;
    };
    // Home "use cases by sector" cards; links in constants/sectors.ts.
    sectors: {
      title: string;
      subtitle: string;
      inItalian: string; // appended to the link of an Italian-only page, e.g. "(in Italian)"
      items: Record<'serigrafie' | 'frontDesk' | 'preventivi' | 'studiProfessionali' | 'documentazione', {
        title: string;
        text: string;
        linkLabel: string;
      }>;
    };
    useCases: {
      title: string;
      subtitle: string;
      representativeBadge: string;
      learnMore?: string;
      items: Array<{
        title: string;
        subtitle: string;
        description: string;
        representative?: boolean;
        link?: string;
      }>;
    };
    howItWorks: {
      title: string;
      subtitle: string;
      steps: Array<{
        title: string;
        description: string;
      }>;
    };
    differentiation: {
      title: string;
      subtitle: string;
      items: Array<{
        title: string;
        description: string;
      }>;
    };
    cta: {
      title: string;
      subtitle: string;
      buttonText: string;
      microcopy: string;
    };
    verticals: {
      emailAutomation: {
        seo: {
          title: string;
          description: string;
        };
        hero: {
          title: string;
          subtitle: string;
          cta: string;
          microcopy: string;
        };
        pain: {
          title: string;
          points: string[];
          closing: string;
        };
        solution: {
          title: string;
          steps: string[];
          closing: string;
        };
        results: {
          title: string;
          items: string[];
        };
        useCase: {
          title: string;
          steps: string[];
        };
        tailored: {
          title: string;
          description: string;
          subcopy: string;
        };
        trust: {
          title: string;
          items: string[];
        };
        cta: {
          title: string;
          buttonText: string;
          microcopy: string;
        };
      };
      preventiviEdilizia: {
        seo: {
          title: string;
          description: string;
          keywords: string;
        };
        hero: {
          title: string;
          subtitle: string;
          highlight: string;
          ctaPrimary: string;
          ctaSecondary: string;
          points: string[];
        };
        voiceDiff: {
          title: string;
          bullets: string[];
        };
        realityCheck: {
          text: string;
        };
        problem: {
          title: string;
          painPoints: string[];
        };
        solution: {
          title: string;
          features: string[];
        };
        howItWorks: {
          title: string;
          steps: string[];
        };
        channels: {
          title: string;
          description: string;
          note: string;
        };
        useCase: {
          title: string;
          examples: string[];
        };
        realCase: {
          title: string;
          description: string;
        };
        faq: {
          title: string;
          items: Array<{ question: string; answer: string }>;
        };
        cta: {
          title: string;
          description: string;
          buttonText: string;
          microcopy: string;
        };
        relatedPages: {
          title: string;
          links: Array<{ label: string; href: string }>;
        };
      };
      voiceAgent: {
        seo: {
          title: string;
          description: string;
          keywords: string;
        };
        hero: {
          title: string;
          killerLine: string;
          subtitle: string;
          highlight: string;
          ctaPrimary: string;
          ctaSecondary: string;
          points: string[];
        };
        impactBlock: {
          lines: string[];
          tracklist: string[];
        };
        positioning: {
          lines: string[];
        };
        problem: {
          title: string;
          painPoints: string[];
        };
        solution: {
          title: string;
          features: string[];
        };
        appointments: {
          title: string;
          description: string;
          actions: string[];
        };
        leadCapture: {
          title: string;
          description: string;
          items: string[];
        };
        integration: {
          title: string;
          description: string;
        };
        realCase: {
          title: string;
          description: string;
        };
        faq: {
          title: string;
          items: Array<{ question: string; answer: string }>;
        };
        cta: {
          title: string;
          description: string;
          buttonText: string;
          microcopy: string;
        };
        relatedPages: {
          title: string;
          links: Array<{ label: string; href: string }>;
        };
      };
      costaSmeralda: {
        seo: {
          title: string;
          description: string;
          keywords: string;
        };
        hero: {
          badge: string;
          title: string;
          subtitle: string;
          description: string;
          cta: string;
        };
        problem: {
          headline: string;
          highlight: string;
          stats: Array<{ number: string; text: string }>;
        };
        solution: {
          title: string;
          highlight: string;
          steps: Array<{ title: string; body: string }>;
        };
        yacht: {
          badge: string;
          title: string;
          highlight: string;
          services: Array<{ title: string; description: string }>;
          targets: string;
        };
        pilot: {
          badge: string;
          title: string;
          highlight: string;
          whatWeDo: { title: string; items: string[] };
          whatYouNeed: { title: string; items: string[] };
        };
        results: {
          title: string;
          highlight: string;
          kpis: Array<{ number: string; label: string }>;
        };
        pricing: {
          title: string;
          highlight: string;
          note: string;
          essential: { badge: string; subtitle: string; features: string[]; cta: string };
          professional: { badge: string; popular: string; subtitle: string; features: string[]; cta: string };
          yachtPlan: { badge: string; subtitle: string; features: string[]; cta: string };
        };
        about: string;
        faq: {
          title: string;
          items: Array<{ question: string; answer: string }>;
        };
        cta: {
          title: string;
          subtitle: string;
          buttonText: string;
        };
      };
      whatsappAutomation: {
        seo: {
          title: string;
          description: string;
          keywords: string;
        };
        hero: {
          title: string;
          killerLine: string;
          subtitle: string;
          highlight: string;
          ctaPrimary: string;
          ctaSecondary: string;
          points: string[];
        };
        impactBlock: {
          lines: string[];
        };
        problem: {
          title: string;
          painPoints: string[];
        };
        solution: {
          title: string;
          features: string[];
        };
        useCase: {
          title: string;
          description: string;
        };
        realCase: {
          title: string;
          description: string;
        };
        faq: {
          title: string;
          items: Array<{ question: string; answer: string }>;
        };
        cta: {
          title: string;
          description: string;
          buttonText: string;
          microcopy: string;
        };
        relatedPages: {
          title: string;
          links: Array<{ label: string; href: string }>;
        };
      };
    };
  };
}
