import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Brain,
  CheckCircle2,
  LineChart,
  Network,
  Shield,
  Workflow,
} from "lucide-react";

type Feature = {
  title: string;
  description: string;
  bullets: string[];
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

type Metric = {
  label: string;
  value: string;
  detail: string;
};

type Step = {
  title: string;
  description: string;
  result: string;
};

type UseCase = {
  title: string;
  outcome: string;
  metrics: string[];
};

type FAQ = {
  question: string;
  answer: string;
};

const features: Feature[] = [
  {
    title: "Orchestration multi‑agents",
    description:
      "Composez des scénarios mêlant agents cognitifs, règles métiers et actions humaines grâce à un canevas visuel et un moteur séquentiel/événementiel.",
    bullets: [
      "Designer graphique des flux avec versioning intégré",
      "Exécution orchestrée par priorités, contextes et garde-fous",
      "Bibliothèque d'agents pré-entraînés (NLP, vision, moteur de décision)",
    ],
    icon: Workflow,
  },
  {
    title: "Connecteurs intelligents",
    description:
      "Reliez Agentic Clic à vos applications SaaS, bases internes et APIs partenaires pour créer des boucles d'automatisation fiables et observables.",
    bullets: [
      "50+ connecteurs natifs (CRM, ERP, support, cloud data warehouses)",
      "Mapping automatique des schémas de données et typages fonctionnels",
      "Gestion centralisée des clés d'API et du chiffrement applicatif",
    ],
    icon: Network,
  },
  {
    title: "Supervision et gouvernance",
    description:
      "Suivez l'exécution de vos agents en temps réel, détectez les dérives et appliquez des règles de conformité adaptées à chaque département.",
    bullets: [
      "Tableaux de bord opérateurs et C‑level configurables",
      "Alerting temps réel avec recommandations correctives",
      "Journal d'audit complet, isolations et rollbacks en un clic",
    ],
    icon: Shield,
  },
  {
    title: "Intelligence augmentée",
    description:
      "Capitalisez sur vos données en enrichissant les prompts des agents avec de la RAG, des embeddings propriétaires et des profils de personas dynamiques.",
    bullets: [
      "Moteur RAG plug-and-play + garde-fous de confidentialité",
      "Personnalisation par persona, sentiment et canal de sortie",
      "Fine-tuning itératif assisté par la console d'évaluation",
    ],
    icon: Brain,
  },
];

const metrics: Metric[] = [
  {
    label: "Gain de temps moyen",
    value: "4,2h/jour",
    detail: "par équipe opérationnelle",
  },
  {
    label: "Automatisations fiables",
    value: "98,3 %",
    detail: "de tâches exécutées sans reprise manuelle",
  },
  {
    label: "ROI observé",
    value: "x7",
    detail: "dans les 90 premiers jours",
  },
];

const steps: Step[] = [
  {
    title: "Cartographier vos processus",
    description:
      "Onboardez vos équipes, importez vos bases de connaissances et sélectionnez les agents pertinents en quelques minutes.",
    result: "Processus priorisés et données prêtes à l'ingestion.",
  },
  {
    title: "Assembler et tester",
    description:
      "Composez vos scénarios, définissez vos prompts, ajoutez des règles de validation humaine et pilotez des tests de charge.",
    result: "Workflows validés, performances mesurées, alertes configurées.",
  },
  {
    title: "Déployer et superviser",
    description:
      "Planifiez les déclencheurs, suivez les indicateurs clés et ajustez les agents grâce à la boucle d'amélioration continue.",
    result: "Automatisations scalables et gouvernées pour l'ensemble des équipes.",
  },
];

const useCases: UseCase[] = [
  {
    title: "Support client augmenté",
    outcome:
      "Réduction de 62 % du temps de résolution tout en maintenant une satisfaction supérieure à 95 %.",
    metrics: [
      "Tri automatique des tickets et dispatch vers l'agent le plus compétent",
      "Synthèse post-interaction générée en 8 langues",
      "Escalade humaine assistée par contexte riche",
    ],
  },
  {
    title: "Pilotage financier proactif",
    outcome:
      "Consolidation des flux comptables multi-filiales et scénarios de cash-flow mis à jour quotidiennement.",
    metrics: [
      "Reconciliations automatiques multi-devises",
      "Analyse des écarts avec explications naturelles",
      "Alertes conformité générées à partir des politiques internes",
    ],
  },
  {
    title: "Opérations marketing dynamiques",
    outcome:
      "Activation de campagnes omnicanales personnalisées et itératives sans charge supplémentaire pour les équipes.",
    metrics: [
      "Segmentation dynamique basée sur signaux temps réel",
      "Production de contenus multiformats cohérents à la charte",
      "Attribution incrémentale suivie par dashboard unifié",
    ],
  },
];

const faqs: FAQ[] = [
  {
    question: "Comment Agentic Clic s'intègre-t-il à notre stack existante ?",
    answer:
      "La plateforme propose des connecteurs natifs pour les principales solutions SaaS et expose une API GraphQL/REST pour vos systèmes internes. Un mode webhook et des SDK TypeScript/Python accélèrent les intégrations spécifiques.",
  },
  {
    question: "Peut-on garder le contrôle sur les décisions des agents ?",
    answer:
      "Oui. Chaque étape peut être plafonnée par des règles métiers, des validations humaines ou des budgets tokens. Les logs complets (prompts, contextes, outputs) sont historisés pour audit et ré-entraînement.",
  },
  {
    question: "Quels modèles d'IA sont supportés ?",
    answer:
      "Agentic Clic est agnostique : vous pouvez mixer modèles propriétaires, open-source et LLMs spécialisés via des providers comme OpenAI, Anthropic, Mistral, HuggingFace ou vos propres endpoints hébergés.",
  },
  {
    question: "Comment la sécurité des données est-elle assurée ?",
    answer:
      "Les données sont chiffrées en transit et au repos. Des politiques RBAC granulaires, des espaces isolés par projet et la conformité SOC 2/ISO 27001 garantissent la protection de vos informations sensibles.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-zinc-50 text-zinc-900">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_55%)]" />
      <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500 text-white shadow-lg shadow-cyan-500/40">
              <Workflow className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-700">
                Agentic Clic
              </p>
              <p className="text-xs text-zinc-500">
                Plateforme d&apos;automatisation agentique
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 md:flex">
            <a className="hover:text-cyan-600" href="#features">
              Fonctionnalités
            </a>
            <a className="hover:text-cyan-600" href="#usecases">
              Cas d&apos;usage
            </a>
            <a className="hover:text-cyan-600" href="#workflow">
              Méthode
            </a>
            <a className="hover:text-cyan-600" href="#faq">
              FAQ
            </a>
          </nav>
          <Link
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-cyan-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-600/30 transition hover:bg-cyan-500"
          >
            Planifier une démo
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-16 sm:py-20">
        <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <span className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan-700">
              Agents autonomes, gouvernés de bout en bout
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
              Agentic Clic propulse vos équipes avec des agents IA connectés,
              orchestrés et supervisés.
            </h1>
            <p className="text-lg leading-relaxed text-zinc-600">
              La plateforme unifie intelligence artificielle, automatisation et
              gouvernance pour délivrer des expériences digitales fiables.
              Concevez, exécutez et améliorez vos workflows agentiques sans
              compromis sur la sécurité ni la transparence.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="#features"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-zinc-900/20 transition hover:bg-zinc-800"
              >
                Explorer les fonctionnalités
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="flex items-center gap-2 text-sm text-zinc-500">
                <CheckCircle2 className="h-5 w-5 text-cyan-600" />
                Conforme SOC 2 &amp; ISO 27001
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-cyan-100 bg-white p-8 shadow-lg shadow-cyan-200/40">
            <div className="absolute -left-24 -top-32 h-60 w-60 rounded-full bg-cyan-100 blur-3xl" />
            <div className="space-y-6">
              <h2 className="text-base font-semibold uppercase tracking-[0.3em] text-cyan-700">
                Console de pilotage
              </h2>
              <div className="grid gap-4 text-sm text-zinc-600">
                <div className="rounded-2xl border border-zinc-100 bg-zinc-50/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                    Résumé temps réel
                  </p>
                  <p className="mt-2 text-lg font-semibold text-zinc-900">
                    132 agents actifs · 12 scénarios prioritaires · 6 alertes
                    résolues
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-cyan-100 bg-white/80 p-4 shadow-sm shadow-cyan-100/60"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wide text-cyan-600">
                        {metric.label}
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-zinc-900">
                        {metric.value}
                      </p>
                      <p className="text-[11px] text-zinc-500">{metric.detail}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/80 p-4 text-sm text-emerald-700">
                  <LineChart className="h-5 w-5" />
                  <p>
                    Score de confiance global en hausse de 12 % depuis le
                    dernier sprint d&apos;optimisation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="space-y-12">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.4em] text-cyan-600">
              Fonctionnalités clés
            </span>
            <h2 className="max-w-2xl text-3xl font-semibold text-zinc-900 sm:text-4xl">
              Concevez des expériences agentiques fiables du prototype au
              déploiement global.
            </h2>
            <p className="max-w-3xl text-lg leading-relaxed text-zinc-600">
              Agentic Clic fournit l&apos;infrastructure logicielle et les
              contrôles nécessaires pour passer d&apos;agents isolés à des
              équipes d&apos;agents alignées sur vos objectifs métier.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="flex flex-col gap-6 rounded-3xl border border-zinc-100 bg-white/90 p-8 shadow-sm shadow-zinc-200/60 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-200/40"
              >
                <feature.icon className="h-10 w-10 text-cyan-600" />
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-zinc-900">
                    {feature.title}
                  </h3>
                  <p className="text-base leading-relaxed text-zinc-600">
                    {feature.description}
                  </p>
                </div>
                <ul className="space-y-3 text-sm text-zinc-600">
                  {feature.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <ArrowRight className="mt-1 h-4 w-4 text-cyan-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          id="usecases"
          className="grid gap-10 rounded-3xl border border-cyan-100 bg-cyan-50/60 p-10 shadow-lg shadow-cyan-200/40 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="space-y-4">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-700">
              Cas d&apos;usage
            </span>
            <h2 className="text-3xl font-semibold text-cyan-950">
              Accélérer la transformation de chaque équipe.
            </h2>
            <p className="text-lg leading-relaxed text-cyan-800/80">
              Agentic Clic offre un socle transversal. Les métiers activent des
              scénarios prêts à l&apos;emploi et les adaptent via la gouvernance
              centrale.
            </p>
            <div className="flex flex-col gap-3 text-sm text-cyan-800/70">
              <p className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Mesure d&apos;impact intégrée avec attribution automatique.
              </p>
              <p className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Apprentissage continu grâce à la boucle feedback vers amélioration.
              </p>
            </div>
          </div>
          <div className="grid gap-6">
            {useCases.map((useCase) => (
              <article
                key={useCase.title}
                className="rounded-2xl border border-white/60 bg-white/80 p-6 shadow-sm backdrop-blur"
              >
                <h3 className="text-xl font-semibold text-cyan-900">
                  {useCase.title}
                </h3>
                <p className="mt-2 text-base text-cyan-900/80">
                  {useCase.outcome}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-cyan-800/80">
                  {useCase.metrics.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-cyan-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="workflow" className="space-y-10">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.4em] text-zinc-500">
              Méthodologie
            </span>
            <h2 className="text-3xl font-semibold text-zinc-900 sm:text-4xl">
              Un cycle d&apos;industrialisation centré sur la valeur livrée.
            </h2>
            <p className="max-w-3xl text-lg leading-relaxed text-zinc-600">
              La démarche Agentic Clic combine accompagnement stratégique et
              instrumentation produit pour garantir adoption, performance et
              gouvernance.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="relative flex h-full flex-col gap-4 rounded-3xl border border-zinc-100 bg-white/90 p-6 shadow-sm shadow-zinc-200/50"
              >
                <div className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-cyan-600/10 font-semibold text-cyan-700">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-zinc-900">
                  {step.title}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-zinc-600">
                  {step.description}
                </p>
                <p className="rounded-2xl bg-zinc-50 p-4 text-sm font-medium text-zinc-800">
                  Résultat : {step.result}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="faq"
          className="grid gap-10 rounded-3xl border border-zinc-200 bg-white/90 p-10 shadow-lg shadow-zinc-200/50 lg:grid-cols-[0.8fr_1.2fr]"
        >
          <div className="space-y-4">
            <span className="text-sm font-semibold uppercase tracking-[0.4em] text-zinc-500">
              Questions fréquentes
            </span>
            <h2 className="text-3xl font-semibold text-zinc-900">
              Tout ce qu&apos;il faut savoir pour démarrer sereinement.
            </h2>
            <p className="text-base leading-relaxed text-zinc-600">
              Nous accompagnons vos équipes IT, sécurité et métiers pour un
              déploiement maîtrisé en quelques semaines.
            </p>
          </div>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-zinc-200 bg-white p-6 transition hover:shadow-lg hover:shadow-cyan-100/40"
              >
                <summary className="flex cursor-pointer items-center justify-between text-lg font-semibold text-zinc-900">
                  <span>{faq.question}</span>
                  <ArrowRight className="h-5 w-5 text-cyan-600 transition group-open:rotate-90" />
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="relative overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-500 via-cyan-500 to-sky-500 p-[1px]"
        >
          <div className="relative rounded-[calc(theme(borderRadius.3xl)-1px)] bg-slate-950 p-10 text-white shadow-xl">
            <div className="absolute -left-16 top-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
            <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-200">
                  Passer à l&apos;action
                </span>
                <h2 className="text-3xl font-semibold leading-tight text-white">
                  Lancez votre premier collectif d&apos;agents en moins de 30
                  jours.
                </h2>
                <p className="text-base text-sky-100/90">
                  Nos experts co-construisent la feuille de route, paramètrent
                  vos connecteurs et accompagnent vos équipes jusqu&apos;au
                  succès.
                </p>
              </div>
              <form className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-1">
                  <label className="text-xs font-semibold uppercase tracking-wide text-sky-200">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    placeholder="Alex Martin"
                    className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm placeholder:text-white/40 focus:border-white/60 focus:outline-none"
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="text-xs font-semibold uppercase tracking-wide text-sky-200">
                    Email professionnel
                  </label>
                  <input
                    type="email"
                    placeholder="alex@entreprise.com"
                    className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm placeholder:text-white/40 focus:border-white/60 focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-semibold uppercase tracking-wide text-sky-200">
                    Priorité principale
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Automatiser l'onboarding client, structurer les FAQ dynamiques..."
                    className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm placeholder:text-white/40 focus:border-white/60 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  className="md:col-span-2 flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                >
                  Demander une démo complète
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-white/80 py-8 text-sm text-zinc-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <p>© {new Date().getFullYear()} Agentic Clic. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <a className="hover:text-cyan-600" href="#features">
              Fonctionnalités
            </a>
            <a className="hover:text-cyan-600" href="#faq">
              FAQ
            </a>
            <Link className="hover:text-cyan-600" href="#contact">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
