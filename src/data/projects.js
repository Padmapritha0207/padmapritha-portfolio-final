export const projects = [
  {
    id: 'samadhan',
    index: '01',
    title: 'SAMADHAN',
    subtitle: 'AI-Powered Civic Problem Reporting & Resolution Platform',
    category: 'Civic Tech · AI / Full-Stack',
    featured: true,
    layout: 'flagship',
    shortDescription:
      'A civic technology platform enabling citizens to report public issues using location, images, and live status tracking — paired with AI-based issue classification and duplicate detection.',
    keyHighlight: 'AI-based issue classification and duplicate detection for efficient complaint management.',
    impactLabel: 'Civic Workflow Automation',
    technologies: ['Python', 'Flask', 'AI/ML', 'JavaScript', 'Maps', 'Database'],
    github: 'https://github.com/Padmapritha0207/SAMADHAN',
    demo: '',
    image: '', // Drop screenshot at /projects/samadhan.png and set path here
    schematic: 'samadhan',
    caseStudy: {
      overview:
        'SAMADHAN is a full-stack civic problem reporting platform built to streamline how citizens submit public infrastructure issues and how complaints are organized for resolution.',
      problem:
        'Citizen complaints are frequently filed without structured categories, accurate geolocation, or deduplication — causing repeated tickets and slow administrative triage.',
      solution:
        'Combined a map-assisted reporting interface with image uploads, status tracking, and AI-assisted classification and duplicate detection to group and prioritize incoming issues.',
      workflow: [
        'Citizen submits issue with location pin, image evidence, and description',
        'AI classification pipeline assigns the relevant civic category',
        'Duplicate detection checks for overlapping or repeated reports',
        'Structured ticket enters database for tracking through resolution states',
      ],
      features: [
        'Location-based civic issue reporting with map support',
        'Image attachment and complaint status tracking',
        'AI-powered issue classification',
        'Duplicate complaint detection for cleaner triage',
      ],
      contribution:
        'Built the Flask-backed reporting platform, integrated map and database workflows, and implemented AI-based classification and duplicate detection logic.',
      results: [
        'Unified citizen submission and administrative tracking inside a single web workflow.',
        'Reduced manual sorting overhead through automated categorization and duplicate detection.',
      ],
    },
  },
  {
    id: 'ai-ess-guardian',
    index: '02',
    title: 'AI-ESS GUARDIAN',
    subtitle: 'AI-Based Anomaly Detection & Degradation Forecasting',
    category: 'Machine Learning · SIH / AI-ESS Prototype',
    featured: true,
    layout: 'card',
    shortDescription:
      'An AI-driven prototype for anomaly detection and degradation forecasting in electronic components during environmental stress testing.',
    keyHighlight: '0% defect escape rate in benchmark evaluation.',
    impactLabel: '0% defect escape rate (benchmark)',
    disclaimer: 'Prototype developed as an AI-ESS / SIH-related project — not an official ISRO production system.',
    technologies: ['Python', 'XGBoost', 'Streamlit', 'Machine Learning'],
    github: 'https://github.com/Padmapritha0207/ISRO',
    demo: '',
    image: '',
    schematic: 'guardian',
    caseStudy: {
      overview:
        'AI-ESS GUARDIAN is a machine learning prototype built to detect anomalies and forecast degradation trends in electronic components undergoing environmental stress screening (ESS).',
      problem:
        'Identifying subtle early-stage component degradation during stress testing is critical, as missed anomalies can lead to downstream hardware failure.',
      solution:
        'Developed an XGBoost-based anomaly detection and forecasting pipeline wrapped in an interactive Streamlit interface for inspecting stress-test behavior and flagging at-risk components.',
      workflow: [
        'Ingest environmental stress test telemetry parameters',
        'Run XGBoost anomaly detection and degradation scoring',
        'Surface flagged anomalies inside Streamlit monitoring dashboard',
        'Support engineering review of borderline or degrading units',
      ],
      features: [
        'Automated anomaly detection for electronic components',
        'Degradation forecasting across stress testing cycles',
        'Interactive Streamlit dashboard for visual evaluation',
      ],
      contribution:
        'Designed and implemented the Python ML workflow using XGBoost and built the Streamlit evaluation interface for inspecting anomaly predictions.',
      results: [
        'Achieved 0% defect escape rate in benchmark evaluation.',
        'Demonstrated how ML-assisted screening can surface degradation signals early in an AI-ESS / SIH prototype context.',
      ],
    },
  },
  {
    id: 'ailearn',
    index: '03',
    title: 'AILearn',
    subtitle: 'AI Visual Learning Platform',
    category: 'EdTech · Generative AI',
    featured: true,
    layout: 'card',
    shortDescription:
      'An AI-powered educational platform that dynamically generates interactive learning content, visual explanations, and hands-on exercises to help students learn AI tools.',
    keyHighlight: 'Dynamic visual workflows powered by Gemini and Claude APIs.',
    impactLabel: 'Multi-Model AI Workflow',
    technologies: ['Gemini AI', 'Claude API', 'HTML', 'CSS', 'JavaScript'],
    github: '',
    demo: '',
    image: '',
    schematic: 'ailearn',
    caseStudy: {
      overview:
        'AILearn transforms how students explore modern AI tools by turning dense text documentation into structured visual explanations, interactive lessons, and guided exercises.',
      problem:
        'Students learning rapidly evolving AI tools often face static, text-heavy guides that lack visual clarity or hands-on practice workflows.',
      solution:
        'Built an AI-powered educational platform leveraging both Gemini and Claude APIs to generate tailored visual lessons, conceptual walkthroughs, and interactive exercises.',
      workflow: [
        'Student selects an AI tool or topic to explore',
        'Gemini and Claude APIs synthesize structured lesson modules',
        'Platform presents visual explanations and guided examples',
        'Learner reinforces understanding with hands-on exercises',
      ],
      features: [
        'Dynamic AI-generated learning content',
        'Visual explanations tailored to complex AI concepts',
        'Hands-on practice exercises and structured workflows',
      ],
      contribution:
        'Developed the platform architecture, designed dynamic educational workflows, and integrated Gemini and Claude APIs for interactive learning experiences.',
      results: [
        'Streamlined AI tool onboarding for students through visual, structured learning modules.',
      ],
    },
  },
  {
    id: 'salesgenie-ai',
    index: '04',
    title: 'SalesGenieAI',
    subtitle: 'AI-Powered Multilingual Sales Assistant for Partner Lead Conversion',
    category: 'Conversational AI · NLP',
    featured: true,
    layout: 'row',
    shortDescription:
      'A multilingual AI sales assistant built for partner lead conversion and customer interactions across Hindi, English, and Hinglish.',
    keyHighlight: 'Languages: Hindi · English · Hinglish',
    impactLabel: 'Multilingual Lead Qualification',
    technologies: ['Python', 'Gemini AI', 'NLP', 'Prompt Engineering'],
    github: '',
    demo: '',
    image: '',
    schematic: 'salesgenie',
    caseStudy: {
      overview:
        'SalesGenieAI is a conversational sales automation system designed to handle multilingual customer interactions and support partner lead qualification.',
      problem:
        'Partner sales teams engaging diverse regional audiences often encounter language barriers and repetitive manual lead-qualification conversations.',
      solution:
        'Built a Python and Gemini AI assistant driven by structured prompt engineering and NLP workflows to communicate seamlessly in Hindi, English, and Hinglish.',
      workflow: [
        'Customer initiates conversation in Hindi, English, or Hinglish',
        'NLP & prompt-engineered Gemini AI workflow interprets intent',
        'Assistant responds naturally and guides lead qualification steps',
        'Structured interaction prepares lead context for conversion',
      ],
      features: [
        'Multilingual support: Hindi, English, and Hinglish',
        'Conversational workflows tailored for lead qualification',
        'Prompt-engineered Gemini AI response pipeline',
      ],
      contribution:
        'Built the Python conversational backend, integrated Gemini AI, and crafted prompt engineering workflows for reliable multilingual lead qualification.',
      results: [
        'Enabled automated, language-adaptive customer interaction flows for partner lead conversion.',
      ],
    },
  },
  {
    id: 'smart-soil-iot',
    index: '05',
    title: 'IoT Smart Soil Analysis',
    subtitle: 'Smart Soil Analysis & Crop Recommendation System',
    category: 'IoT · Web Application',
    featured: true,
    layout: 'row',
    shortDescription:
      'An Arduino-based IoT system that collects real-time soil nutrient data and pairs with a web platform recommending crops and fertilizer adjustments from NPK levels.',
    keyHighlight: 'Real-time NPK nutrient sensing with crop & fertilizer recommendations.',
    impactLabel: 'Hardware-to-Web Pipeline',
    technologies: ['Arduino', 'Soil Sensors', 'HTML', 'CSS', 'Database'],
    github: '',
    demo: '',
    image: '',
    schematic: 'soil',
    caseStudy: {
      overview:
        'An end-to-end agricultural technology prototype connecting physical soil nutrient sensing to an accessible web recommendation interface.',
      problem:
        'Farmers and growers often rely on delayed lab testing or guesswork when selecting crops and adjusting soil nutrients.',
      solution:
        'Assembled an Arduino-based sensing unit to capture real-time soil NPK readings and built a database-backed web interface that recommends suitable crops and fertilizer adjustments.',
      workflow: [
        'Soil sensors connected to Arduino capture real-time nutrient data',
        'NPK readings are stored in the backend database',
        'Web interface evaluates soil nutrient profile',
        'System recommends suitable crops and fertilizer adjustments',
      ],
      features: [
        'Real-time soil nutrient data collection via Arduino and sensors',
        'Structured database logging of readings',
        'Crop and fertilizer recommendation guidance based on NPK levels',
      ],
      contribution:
        'Built the Arduino sensor integration and developed the web platform for displaying nutrient data and generating crop/fertilizer recommendations.',
      results: [
        'Demonstrated a practical hardware-to-web pipeline translating live soil sensor readings into actionable agricultural recommendations.',
      ],
    },
  },
];
