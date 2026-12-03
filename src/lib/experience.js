import logoCancom from '@/images/logos/cancom.png'
import logoAInleuchtend from '@/images/logos/ainleuchtend.png'
import logoBMW from '@/images/logos/bmw.png'
import logoAqarios from '@/images/logos/aqarios.png'
import logoAdesso from '@/images/logos/adesso.png'
import logoT4G from '@/images/logos/t4g.png'
import logoNvidia from '@/images/logos/nvidia.jpg'
import logoMeta from '@/images/logos/meta.png'
import asysAwardImage from '@/images/photos/asys-best-of-technology-2026.jpeg'
import tumKeynoteTokensImage from '@/images/photos/tum-ai-strategy-tokens.jpg'
import tumKeynoteStrategyStageImage from '@/images/photos/tum-ai-strategy-strategy-stage.jpg'
import cancomLiveAudienceImage from '@/images/photos/cancom-live-audience.jpg'
import cancomLiveStrategyStageImage from '@/images/photos/cancom-live-strategy-stage.jpg'
import salesConferenceAgiImage from '@/images/photos/cancom-sales-conference-agi.jpg'
import salesConferenceMoravecImage from '@/images/photos/cancom-sales-conference-moravec.jpg'
import physicalAiFourPhasesImage from '@/images/photos/physical-ai-four-phases.jpg'
import physicalAiStageImage from '@/images/photos/physical-ai-stage.jpg'
import cancomLiveKeynoteImage from '@/images/speaking/thumbnails/cancom-live-ai-2026.jpg'
import salesConferenceKeynoteImage from '@/images/speaking/thumbnails/cancom-sales-conference-ai-iot.jpg'
import physicalAiKeynoteImage from '@/images/speaking/thumbnails/physical-ai-bits-to-bots.jpg'
import tumKeynoteImage from '@/images/speaking/thumbnails/tum-ai-strategy-keynote.jpg'

// PNGs in /public — width/height must match the actual file dimensions.
const ainleuchtendSiteImage = {
  src: '/ainleuchtend-site.png',
  width: 1024,
  height: 562,
}
const lunaSolveImage = { src: '/luna-solve.png', width: 1024, height: 574 }
const wryteAppStoreImage = {
  src: '/wryte-app-store.png',
  width: 1024,
  height: 650,
}
const demohubImage = { src: '/demohub.png', width: 1024, height: 661 }
const discoveryWorkshopImage = {
  src: '/discovery-workshop.png',
  width: 1024,
  height: 510,
}

// Tech badge helper. Pass a logo only when we have a real one; the chip
// renders cleanly without one otherwise.
const tech = (name, logo = null) => ({ name, logo })

/** Deep-link into a role (and optional chapter) on /about — e.g. for video CTAs. */
export function experienceLink(roleId, chapterId) {
  const params = new URLSearchParams({ role: roleId })
  if (chapterId) params.set('chapter', chapterId)
  return `/about?${params.toString()}`
}

/** Direct link to the DGX Spark / Sovereign AI Stack chapter (CANCOM tab 06). */
export const CANCOM_SOVEREIGN_AI_LINK = experienceLink('cancom', 'sovereign')

export const experience = [
  {
    id: 'cancom',
    company: 'CANCOM',
    title: 'Team Leader AI',
    period: 'May 2025 — Present',
    location: 'Munich, Germany',
    logo: logoCancom,
    tech: [
      tech('NVIDIA AI Enterprise', logoNvidia),
      tech('NIMs', logoNvidia),
      tech('TensorRT-LLM', logoNvidia),
      tech('DGX Spark', logoNvidia),
      tech('DGX H200', logoNvidia),
      tech('Nemotron'),
      tech('vLLM'),
      tech('Azure AI Foundry'),
      tech('Azure OpenAI Realtime'),
      tech('LangGraph'),
      tech('LiveKit'),
      tech('Realtime & full-duplex voice'),
      tech('Voice UX & latency'),
      tech('watsonx Orchestrate'),
    ],
    tabs: [
      {
        id: 'mandate',
        label: 'Role & Mandate',
        title:
          'From hands-on engineer to leader of 10+ Forward Deployed Engineers',
        body: 'I joined CANCOM as the first dedicated AI engineer in a new business unit and started hands-on as a Forward Deployed Engineer: discovering customer problems, building the first systems and carrying them toward production. I later took leadership for 10+ Forward Deployed Engineers and helped scale the unit’s portfolio, customer journey and delivery model. Across 20+ DACH engagements, the mandate grew from individual contribution into team and product leadership — spanning low-latency voice, VLM and RAG products, agentic workflows, sovereign inference and C-level technology decisions.',
        exploreCta: {
          text: 'The following chapters walk through the concrete projects and artefacts.',
          label: 'Explore',
          targetChapterId: 'discovery',
        },
      },
      {
        id: 'keynotes',
        label: 'Keynotes & Talks',
        title: 'The public face of AI — on stage and in the room',
        body: 'As one of the public faces of AI at CANCOM, I regularly deliver keynotes, conference talks and customer sessions — translating complex technology into clear, useful stories for executive and technical audiences.',
        media: {
          kind: 'keynoteGallery',
          eyebrow: 'Selected stages',
          items: [
            {
              id: 'tum-ai-strategy',
              label: 'TUM AI@Strategy',
              meta: '8 October 2026 · Munich',
              title: 'Where AI Meets the German Mittelstand',
              description:
                'Use cases, value and infrastructure — a keynote at the Technical University of Munich on turning AI strategy into operational reality.',
              image: tumKeynoteImage,
              imageAlt:
                'Keynote artwork for Where AI Meets the German Mittelstand at TUM',
              href: 'https://www.youtube.com/watch?v=Xw2am7PWjnQ',
              linkLabel: 'Watch the keynote',
              photos: [
                {
                  image: tumKeynoteTokensImage,
                  alt: 'Christian explaining tokens on stage at the TUM AI Strategy Conference',
                },
                {
                  image: tumKeynoteStrategyStageImage,
                  alt: 'Christian presenting AI strategy at the TUM conference',
                },
              ],
            },
            {
              id: 'cancom-live',
              label: 'CANCOM Live',
              meta: '2026 · Customer keynote',
              title: 'AI 2026: Vom Prompt zur produktiven Organisation',
              description:
                'A practical view of the journey from experimentation to measurable business processes and a scalable AI operating model.',
              image: cancomLiveKeynoteImage,
              imageAlt: 'CANCOM Live AI 2026 keynote artwork',
              photos: [
                {
                  image: cancomLiveAudienceImage,
                  alt: 'Christian presenting the AI 2026 keynote to the CANCOM Live audience',
                },
                {
                  image: cancomLiveStrategyStageImage,
                  alt: 'Christian speaking in front of the strategy stage at CANCOM Live',
                },
              ],
            },
            {
              id: 'sales-conference',
              label: 'Sales Conference',
              meta: '2026 · Main stage',
              title: 'AI & IoT — End-to-End AI from Use Case to Production',
              description:
                'A main-stage keynote connecting the complete delivery chain: use cases, data, software, infrastructure, integration and production.',
              image: salesConferenceKeynoteImage,
              imageAlt: 'AI and IoT CANCOM Sales Conference keynote artwork',
              photos: [
                {
                  image: salesConferenceAgiImage,
                  alt: 'Christian speaking about AGI on the CANCOM Sales Conference main stage',
                },
                {
                  image: salesConferenceMoravecImage,
                  alt: 'Christian explaining Moravec’s paradox at the CANCOM Sales Conference',
                },
              ],
            },
            {
              id: 'physical-ai',
              label: 'Physical AI',
              meta: '2026 · CANCOM × NVIDIA',
              title: 'From Bits to Bots',
              description:
                'A CANCOM and NVIDIA session on why robotics is scaling now — across data generation, training, simulation, validation and deployment.',
              image: physicalAiKeynoteImage,
              imageAlt: 'From Bits to Bots Physical AI keynote artwork',
              photos: [
                {
                  image: physicalAiFourPhasesImage,
                  alt: 'Christian presenting the four phases of Physical AI',
                },
                {
                  image: physicalAiStageImage,
                  alt: 'Physical AI breakout session with CANCOM and NVIDIA',
                },
              ],
            },
          ],
        },
      },
      {
        id: 'discovery',
        label: 'AI Discovery Workshop',
        title: 'Designed CANCOM\u2019s flagship two-day AI Discovery Workshop',
        body: 'A structured 2-day journey that takes organisations from "we should do something with AI" to a concrete, prioritised PoC plan. I designed the concept, the content, the deliverables and the brand — and have personally delivered it 20+ times across DACH, mostly with C-Suite audiences.',
        media: {
          kind: 'browser',
          url: 'demo.cancom-ds.de/discovery-workshop',
          href: 'https://demo.cancom-ds.de/discovery-workshop',
          title: 'AI Discovery Workshop',
          subtitle:
            'Two structured days that move organisations from idea to executable AI roadmap.',
          imageSrc: discoveryWorkshopImage.src,
          imageWidth: discoveryWorkshopImage.width,
          imageHeight: discoveryWorkshopImage.height,
        },
      },
      {
        id: 'demohub',
        label: 'AI Demo Hub',
        title:
          'Architected and built the public AI Demo Hub of the business unit',
        body: 'The single destination that makes our three pillars (AI · IoT · Platform) tangible. I designed, implemented and now maintain the entire website end-to-end — a dozen interactive demos spanning VLM document extraction, computer-vision pipelines, multi-agent flows, RAG playgrounds and on-prem inference comparisons. It is the central digital touchpoint of the business unit for customer briefings, sales enablement and external showcasing, used company-wide by prospects, customers and internal teams.',
        media: {
          kind: 'browser',
          url: 'demo.cancom-ds.de',
          href: 'https://demo.cancom-ds.de/',
          title: 'CANCOM AI Demo Hub',
          subtitle:
            'AI · IoT · Platform — live demos, webinars and customer-ready PoCs.',
          imageSrc: demohubImage.src,
          imageWidth: demohubImage.width,
          imageHeight: demohubImage.height,
        },
      },
      {
        id: 'asys',
        label: 'ASYS Customer Story',
        title:
          'ASYS Vision Extractor — from four-week PoC to a scaled AI product',
        body: "I designed CANCOM's end-to-end AI journey — Discovery → PoC → Scale — and led the ASYS engagement from use-case prioritisation to a production-ready mobile workflow. The first release removed manual naming and filing from roughly 100 weekly machine documentations. Version 2.0 scales the same Vision-Language foundation across HTC component evidence, shipping documentation and general capture flows, with measurable impact surfaced in an operational cockpit.",
        media: {
          kind: 'videoLibrary',
          featured: {
            id: 'recognition',
            kind: 'recognition',
            label: 'Award',
            meta: 'WirtschaftsWoche · 2026',
            title: 'Best of Technology Award 2026',
            distinction: 'Exzellent',
            category: 'Process Management',
            description:
              'The ASYS manufacturing-documentation project received the “Exzellent” distinction for turning a focused AI use case into measurable process improvement.',
            href: 'https://award.wiwo.de/bot/gewinner-2026/',
            image: asysAwardImage,
            imageAlt:
              'CANCOM receiving the Best of Technology Award 2026 distinction for the ASYS project',
          },
          items: [
            {
              id: 'asys-2-de',
              flag: '🇩🇪',
              label: 'Vision Extractor 2.0',
              meta: 'German',
              src: 'https://www.youtube-nocookie.com/embed/-x3j7mJi1Q4?start=1&rel=0&modestbranding=1',
              title: 'ASYS Vision Extractor 2.0 — German success story',
              description:
                'The scaled story: HTC component evidence, shipping documentation and general capture flows — supported by an ROI cockpit and a model-agnostic evaluation pipeline.',
            },
            {
              id: 'asys-2-en',
              flag: '🇬🇧',
              label: 'Vision Extractor 2.0',
              meta: 'English · AI-translated',
              src: 'https://www.youtube-nocookie.com/embed/d-LIQ8DNNu8?rel=0&modestbranding=1',
              title: 'ASYS Vision Extractor 2.0 — English success story',
              description:
                'The English-language edition of the 2.0 success story. The final film uses an AI-generated translation of the German original.',
            },
            {
              id: 'asys-1-de',
              flag: '🇩🇪',
              label: 'Vision Extractor 1.0',
              meta: 'Original film',
              src: 'https://www.youtube.com/embed/KVwdUCgrfEU?start=74&rel=0&modestbranding=1',
              title: 'ASYS Vision Extractor 1.0 — original customer story',
              description:
                'The original film documents the first production use case: a mobile AI workflow that went from Discovery Workshop to productive PoC in under four weeks.',
            },
          ],
        },
        coverage: {
          eyebrow: 'Awards & media recognition',
          title: 'Selected coverage',
          featured: [
            {
              publisher: 'WirtschaftsWoche',
              kind: 'Official award result',
              title: 'Best of Technology Award — recipients 2026',
              href: 'https://award.wiwo.de/bot/gewinner-2026/',
            },
            {
              publisher: 'IT&Production',
              kind: 'Independent trade media',
              title: 'Ein kleiner Use Case als KI-Startschuss',
              href: 'https://it-production.com/automation-und-robotik/ein-kleiner-use-case-als-ki-startschuss/',
            },
            {
              publisher: 'Dr. Web',
              kind: 'Independent media',
              title: 'KI-Fertigungsdokumentation: Wie viel Zeit spart das?',
              href: 'https://www.drweb.de/ki-fertigungsdokumentation-asys-cancom/',
            },
            {
              publisher: 'cloudmagazin',
              kind: 'Independent media',
              title: 'CANCOM setzt bei KI-Projekten auf Mensch und KI',
              href: 'https://www.cloudmagazin.com/2026/11/11/cancom-vom-copilot-zum-steuerbaren-agenten/',
            },
            {
              publisher: 'CANCOM Newsroom',
              kind: 'Official customer reference',
              title: 'Intelligente Fertigungsdokumentation bei ASYS',
              href: 'https://newsroom.cancom.de/referenz/intelligente-fertigungsdokumentation-asys-startet-seine-ai-journey-mit-cancom/',
            },
          ],
          additional: [
            {
              publisher: 'WirtschaftsWoche',
              kind: 'Finalist listing',
              title: 'Best of Technology Award — finalists 2026',
              href: 'https://award.wiwo.de/bot/finalisten-2026/',
            },
            {
              publisher: 'CANCOM Newsroom',
              kind: 'Award announcement · DE',
              title: 'Auszeichnung für das KI-Projekt bei ASYS',
              href: 'https://newsroom.cancom.de/news/cancom-fuer-ki-projekt-zur-fertigungsdokumentation-mit-asys-beim-best-of-technology-award-ausgezeichnet',
            },
            {
              publisher: 'CANCOM Newsroom',
              kind: 'Award announcement · EN',
              title: 'Best of Technology recognition for the ASYS project',
              href: 'https://newsroom.cancom.com/news/cancom-honored-with-best-of-technology-award-for-ai-project-on-manufacturing-documentation-with-asys',
            },
            {
              publisher: 'CANCOM Career Blog',
              kind: 'Project interview',
              title: 'Von der Idee zur produktiven KI-Lösung in vier Wochen',
              href: 'https://karriere.cancom.de/karriere-blog/2026/10/von-der-idee-zur-produktiven-ki-loesung-in-nur-vier-wochen/',
            },
            {
              publisher: 'IT&Production',
              kind: 'Print edition',
              title: 'Issue 9 · November 2026',
              href: 'https://it-production.com/ausgabe/itproduction-9-november-2026/',
            },
            {
              publisher: 'CANCOM',
              kind: 'Official PDF',
              title: 'ASYS customer reference',
              href: 'https://omext.cancom.de/dam/?mdocs-file=21575',
            },
            {
              publisher: 'CANCOM',
              kind: 'Official video',
              title: 'ASYS Vision Extractor 1.0 success story',
              href: 'https://www.youtube.com/watch?v=KVwdUCgrfEU',
            },
            {
              publisher: 'ASYS Group',
              kind: 'Company post',
              title: 'Best of Technology Award endorsement',
              href: 'https://de.linkedin.com/posts/asys-group_herzlichen-gl%C3%BCckwunsch-an-das-cancom-team-activity-7501581246490234881-k8Zo',
            },
            {
              publisher: 'ASYS Group',
              kind: 'Company post',
              title: 'Vision Extractor 2.0 success story',
              href: 'https://de.linkedin.com/posts/asys-group_cancom-success-story-der-vision-extractor-activity-7513867476464627712-FQ9N',
            },
            {
              publisher: 'CANCOM',
              kind: 'Company post',
              title: 'Best of Technology finalist announcement',
              href: 'https://de.linkedin.com/posts/cancom_bestoftechnologyaward-aiwithcancom-aijourney-activity-7496143306708443136-Jn0O',
            },
            {
              publisher: 'CANCOM',
              kind: 'Company post',
              title: 'Best of Technology award announcement',
              href: 'https://de.linkedin.com/posts/cancom_aitransformation-bestoftechnology-aiwithcancom-activity-7501569955247616000-C9W8',
            },
          ],
        },
      },
      {
        id: 'dva',
        label: 'Digital Voice Agent',
        title:
          'Built a productised voice-first AI assistant — from scratch to live deployment',
        body: 'I initiated the product with a first working prototype, then led its design and productisation with my team. The engineering challenge went far beyond speech in and text out: we compared cascaded STT–LLM–TTS pipelines, realtime speech-to-speech models and full-duplex approaches; evaluated providers around latency, interruption handling and response quality; connected enterprise knowledge, tools and custom integrations; and tested digital-avatar front ends. The result is a multilingual assistant for physical touchpoints that can understand context and take real actions across reception, clinic, campus and trade-show scenarios.',
        links: [
          {
            label: 'More details ↗',
            href: 'https://demo.cancom-ds.de/ai/voice-agents',
          },
        ],
        media: {
          kind: 'videoSwitcher',
          eyebrow: 'Official product film & feature series',
          items: [
            {
              id: 'official',
              label: 'Product film',
              src: 'https://www.youtube-nocookie.com/embed/M2IrdmObOeM?start=13&rel=0&modestbranding=1',
              title: 'Digital Voice Agent — official product video',
              description: 'The official CANCOM product overview.',
            },
            {
              id: 'feature-spotlight',
              label: 'My feature I',
              src: 'https://www.youtube-nocookie.com/embed/Ox-OujwYSco?rel=0&modestbranding=1',
              title:
                'Digital Voice Agent — feature spotlight by Christian Nicolussi',
              description:
                'A focused walkthrough highlighting one of the product\u2019s features.',
            },
            {
              id: 'feature-spotlight-2',
              label: 'My feature II',
              src: 'https://www.youtube-nocookie.com/embed/y9KHpGkmumw?rel=0&modestbranding=1',
              title:
                'Digital Voice Agent — second feature spotlight by Christian Nicolussi',
              description:
                'A second short feature film from the Digital Voice Agent series.',
            },
          ],
        },
      },
      {
        id: 'sovereign',
        label: 'Sovereign AI Stack',
        title: 'Sovereign AI from DGX Spark prototypes to scaled production',
        titleFlag: 'en',
        body: 'I concept the company-wide AI strategy and portfolio for the on-prem market — and translate it into a customer journey that starts with the DGX Spark for rapid prototyping, all the way to scaled production on data-center AI servers such as H200, B300 and beyond. Hands-on inference optimisation on the NVIDIA AI Enterprise stack, plus webinars and developer briefings to enable customers along the way.',
        media: {
          kind: 'videoSwitcher',
          eyebrow: 'Sovereign AI in practice',
          items: [
            {
              id: 'dgx-spark',
              label: 'DGX Spark',
              src: 'https://player.vimeo.com/video/1188051694?h=c0a5436c6d&badge=0&autopause=0&player_id=0&app_id=58479',
              title: 'DGX Spark — technical demo I scripted and built',
              description:
                'A compact technical demonstration of the prototyping entry point into the sovereign AI stack.',
            },
            {
              id: 'ai-factory',
              label: 'AI Factory',
              src: 'https://www.youtube-nocookie.com/embed/JoDsJaBI23A?rel=0&modestbranding=1',
              title: 'CANCOM AI Factory powered by NVIDIA',
              description:
                'Built on NVIDIA DGX B300, the platform supports model evaluation, inference optimisation and production-ready enterprise AI workloads — balancing performance, quality and cost for each use case.',
            },
          ],
        },
      },
    ],
  },

  {
    id: 'ainleuchtend',
    company: 'AInleuchtend',
    title: 'Founder',
    period: 'Sep 2023 — Present',
    location: 'Munich, Germany',
    logo: logoAInleuchtend,
    headline:
      'My own consultancy — advising, training and building AI for the people who decide.',
    summary:
      'AInleuchtend is the company I founded to make AI accessible, actionable and impactful. I advise organisations and executives on AI strategy, build custom AI software, and run 100+ workshops, talks and trainings across Germany — from city halls and Volkshochschule classrooms to global enterprises and the office of a former Federal President.',
    tabs: [
      {
        id: 'overview',
        bullets: [
          'Executive advisory: two-day programme for former German President Christian Wulff and his office.',
          'Works-council advisory at Expedia on AI adoption and the impact on the workforce.',
          'Upskilling programme for KVB\u2019s ~200-person IT team.',
          '100+ Volkshochschule courses across Bavaria — bringing modern AI to the general public.',
        ],
        media: {
          kind: 'browser',
          url: 'ainleuchtend.de',
          href: 'https://www.ainleuchtend.de/',
          title: 'AInleuchtend',
          subtitle:
            'My consultancy — AI consulting, custom software and trainings across Germany.',
          imageSrc: ainleuchtendSiteImage.src,
          imageWidth: ainleuchtendSiteImage.width,
          imageHeight: ainleuchtendSiteImage.height,
        },
      },
    ],
  },

  {
    id: 'bmw',
    company: 'BMW',
    title: 'AI Researcher',
    period: 'Jan 2025 — May 2025',
    location: 'Munich, Germany',
    logo: logoBMW,
    headline:
      'Master\u2019s research on Retrieval-Augmented Generation — fine-tuning retrievers and generators on H100s.',
    summary:
      'My Master\u2019s thesis at BMW (1.4 grade) investigated how far fine-tuning of both retriever AND generator can push end-to-end RAG quality across very different domains. The goal: understand exactly where fine-tuning effort pays off — and where it doesn\u2019t. All training and inference ran on a 2× NVIDIA H100 DGX cluster with TensorRT-LLM, with a reusable evaluation pipeline that combined classical metrics with LLM-as-a-Judge. The research has since been published on arXiv. Alongside it I published a series of short technical explainers — the same instinct that drives my workshops and pre-sales work today.',
    tabs: [
      {
        id: 'thesis',
        bullets: [
          'LoRA fine-tuning on LLaMA-3.1-8B and LLaMA-3.3-70B.',
          'Fine-tuned embedding models to lift retrieval quality measurably.',
          'Cross-domain study: how do retriever / generator gains transfer between domains?',
          'End-to-end evaluation pipeline with classical metrics + LLM-as-a-Judge.',
        ],
        publication: {
          eyebrow: 'Research paper · BMW Group',
          title:
            'Assessment of RAG and Fine-Tuning for Industrial Question-Answering-Applications',
          authorLine: 'Co-authored and published under Christian Bernhard',
          meta: 'arXiv:2605.09533v1 · May 2026 · cs.CL / cs.AI',
          description:
            'A cost–accuracy study comparing RAG, fine-tuning and their combination on two proprietary automotive question-answering datasets. The results identify RAG as the most effective and cost-efficient adaptation method across both closed- and open-source models.',
          imageSrc: '/assessment-rag-finetuning-industrial-qa-preview.png',
          imageWidth: 885,
          imageHeight: 1151,
          pdfHref: '/assessment-rag-finetuning-industrial-qa.pdf',
          onlineHref: 'https://arxiv.org/html/2605.09533v1',
        },
        media: {
          kind: 'articleGrid',
          eyebrow: 'Published explainers',
          caption:
            'Short, sharp technical explainers I published on LinkedIn alongside the research.',
          items: [
            {
              title: 'Context Engineering in 2 Minutes',
              label: 'Explainer',
              href: '/articles/context-engineering',
              image: { src: '/context-engineering.png' },
            },
            {
              title: 'Boost Your RAG Pipeline with Fine-Tuning',
              label: 'Tutorial',
              href: '/articles/rag-embedding-finetuning',
              image: { src: '/rag-embedding-finetuning.png' },
            },
            {
              title: 'Memory Requirements for Finetuning LLMs',
              label: 'Explainer',
              href: '/articles/linkedin-ai-video',
              image: { src: '/memory-requirements-llms.png' },
            },
          ],
        },
      },
    ],
  },

  {
    id: 'aqarios',
    company: 'Aqarios',
    title: 'Head of Operations',
    period: 'Apr 2023 — May 2025',
    location: 'Munich, Germany',
    logo: logoAqarios,
    headline:
      'Joined as backend developer, grew into Head of Operations leading 10+ engineers on the Luna Platform.',
    summary:
      'I started as a backend engineer shipping Python microservices, then grew into engineering leadership for Luna — Aqarios\u2019 production-grade quantum optimisation platform — leading a 10+ engineer team and owning the 2024 go-to-market end-to-end. Luna lets enterprises and researchers run optimisation problems on diverse quantum and classical backends through a single, consistent interface; my work spanned engineering, marketing and HR, with technical demos for SAP, BASF, Siemens and BMW.',
    tabs: [
      {
        id: 'overview',
        body: 'Luna abstracts the hardware complexity behind one API. LunaSolve orchestrates classical and quantum solvers across QUBO, BQM, CQM and LP formats; LunaModel provides a full modelling toolset; LunaBench benchmarks algorithm/backend combinations end-to-end.',
        bullets: [
          'Owned engineering delivery across a 10+ engineer team — tech interviews, hiring, sprint cadence.',
          'Algorithms: QAOA, Fire Opal, FlexQAOA, VQE, simulated / quantum / population annealing, QAGA, SAGA, Tabu Search, SCIP.',
          'Backends: D-Wave, IBM Quantum (via Q-CTRL), IonQ, IQM, Rigetti + AWS/IBM/Aqarios simulators and classical solvers.',
          'Convention presence and technical demos for SAP, BASF, Siemens and BMW.',
        ],
        links: [
          {
            label: 'Luna documentation ↗',
            href: 'https://docs.aqarios.com/home/intro/',
          },
        ],
        media: {
          kind: 'browser',
          url: 'docs.aqarios.com/home/intro',
          href: 'https://docs.aqarios.com/home/intro/',
          title: 'Luna Platform',
          subtitle:
            'Integrated quantum optimisation — LunaSolve, LunaModel and LunaBench behind one API.',
          imageSrc: lunaSolveImage.src,
          imageWidth: lunaSolveImage.width,
          imageHeight: lunaSolveImage.height,
        },
      },
    ],
  },

  {
    id: 't4g',
    company: 'Tech4Germany',
    title: 'Engineering Fellow',
    period: 'Aug 2022 — Nov 2022',
    location: 'Berlin, Germany',
    logo: logoT4G,
    headline:
      '12-week Berlin fellowship building digital products inside the federal administration.',
    summary:
      'Tech4Germany is one of Germany\u2019s most selective tech fellowships — only 32 fellows are placed across federal ministries each year. I was the engineering fellow for the Federal Ministry of Finance, embedded in a cross-disciplinary squad that shipped a working investment-management dashboard prototype in 12 weeks.',
    tabs: [
      {
        id: 'overview',
        bullets: [
          'Embedded inside the Federal Ministry of Finance (BMF) for the full fellowship.',
          'Cross-disciplinary squad: product, design and engineering.',
          'Digitised parts of the federal investment-management workflow.',
          'Shipped a working prototype that handed off cleanly to the ministry team.',
        ],
        links: [
          {
            label: 'Tech4Germany fellowship ↗',
            href: 'https://digitalservice.bund.de/fellowships/tech4germany',
          },
        ],
      },
    ],
  },

  {
    id: 'adesso',
    company: 'Adesso SE',
    title: 'Software Engineer',
    period: 'Sep 2020 — Mar 2023',
    location: 'Munich, Germany',
    logo: logoAdesso,
    headline:
      'Software engineer & team leader — shipped a top-ranked iPadOS app and led an international team.',
    summary:
      'Two and a half years as a full-stack software engineer, including building and launching the iPadOS notetaking app "wryte" — from 0 → 1 alongside the founders through to App Store launch and post-launch iteration. The app temporarily ranked #1 in the App Store Education category, crossed 100k+ downloads and was featured on the German version of Shark Tank. In parallel I worked on a production deep-learning project for an Adesso client — my first taste of taking ML out of notebooks and into something a customer could rely on.',
    tabs: [
      {
        id: 'overview',
        bullets: [
          'Developed wryte from scratch with the founding team (Swift / SwiftUI) before the project scaled up through Adesso.',
          'Team leader for an international engineering team — owned App Store launch, releases and post-launch iteration.',
          '100k+ downloads, #1 App Store Education (DE) and a TV appearance on the German Shark Tank.',
          'Parallel production deep-learning project for an Adesso client — first ML work outside of notebooks.',
        ],
        media: {
          kind: 'browser',
          url: 'apps.apple.com/de/app/wryte-notizen',
          href: 'https://www.wryte.io/',
          title: 'wryte — Notizen in Schule schreiben',
          subtitle:
            'iPadOS notetaking app I built and launched while at Adesso — featured on the German Shark Tank.',
          imageSrc: wryteAppStoreImage.src,
          imageWidth: wryteAppStoreImage.width,
          imageHeight: wryteAppStoreImage.height,
        },
      },
    ],
  },
]

export const skills = [
  {
    category: 'Build & ship AI applications',
    items: [
      tech('Voice AI agents'),
      tech('RAG & knowledge systems'),
      tech('Multimodal / VLM'),
      tech('Multi-agent workflows'),
      tech('Realtime & full-duplex voice'),
      tech('Cascaded STT · LLM · TTS pipelines'),
      tech('Voice UX · latency · interruption handling'),
      tech('Demos, PoCs & product delivery'),
      tech('Next.js · React · FastAPI'),
    ],
  },
  {
    category: 'Models, agents & quality',
    items: [
      tech('Open & closed LLMs (GPT, LLaMA, Qwen, Nemotron, …)', logoMeta),
      tech('Fine-tuning (LoRA / QLoRA)'),
      tech('Embedding models'),
      tech('LangGraph · LangChain'),
      tech('Context engineering'),
      tech('Eval & observability (RAGAS, Langfuse)'),
      tech('MCP / tool use'),
    ],
  },
  {
    category: 'NVIDIA & production inference',
    items: [
      tech('NVIDIA AI Enterprise', logoNvidia),
      tech('NIMs', logoNvidia),
      tech('TensorRT-LLM', logoNvidia),
      tech('vLLM'),
      tech('Nemotron', logoNvidia),
      tech('DGX Spark · H100 · H200 · DGX B300', logoNvidia),
      tech('GPU sizing & TCO'),
      tech('PyTorch · HuggingFace'),
    ],
  },
  {
    category: 'Cloud, platform & delivery',
    items: [
      tech('Azure AI (Foundry · OpenAI · Search)'),
      tech('Sovereign & on-prem AI'),
      tech('Docker · Kubernetes'),
      tech('Python · TypeScript'),
      tech('Enterprise & regulated deployments'),
    ],
  },
  {
    category: 'Lead & enable',
    fullWidth: true,
    items: [
      tech('Technical workshops & keynotes'),
      tech('C-level & executive advisory'),
      tech('Team leadership (FDE teams)'),
      tech('Pre-sales → production delivery'),
    ],
  },
]

export const heroKpis = [
  { value: '5+', label: 'Years in software & AI' },
  { value: '10+', label: 'Forward Deployed Engineers led' },
  { value: '0→1', label: 'AI products, platforms & portfolios' },
  { value: 'M.Sc.', label: 'Computer Science, LMU Munich' },
]

export const education = [
  {
    school: 'Ludwig-Maximilians-Universität München',
    degree: 'M.Sc. Computer Science',
    period: '2022 — 2024',
    note: 'Thesis at BMW: "Fine-Tuning Retriever and Generator Components in RAG — a Cross-Domain Study" (1.4).',
  },
  {
    school: 'University of Applied Sciences Munich',
    degree: 'B.Sc. Business Informatics',
    period: '2018 — 2022',
    note: 'Bachelor thesis: "Natural Language Processing — Effort Estimation in Agile Projects" (1.8).',
  },
]

export const certifications = [
  '20+ AI certifications across NVIDIA Deep Learning Institute, DeepLearning.AI and Coursera',
  'Covering LLMs, RAG, Agents, Evaluation, LangChain, LangGraph and MCP',
  'HackaTUM 2023 (TU Munich) · Kaggle: HuBMAP — Hacking the Human Vasculature',
  'LLaMA-2 implemented from scratch in PyTorch for research',
]

export const languages = [
  { name: 'German', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Spanish', level: 'Beginner' },
  { name: 'Mandarin', level: 'Beginner' },
]
