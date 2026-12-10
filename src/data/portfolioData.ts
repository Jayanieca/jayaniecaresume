import { PROJECT_SCREENSHOTS } from './projectMedia';

export type ProjectCategory =
  | 'All'
  | 'Embedded & Hardware'
  | 'AI & Computer Vision'
  | 'Quantum & Security'
  | 'Android & Mobile'
  | 'Backend Systems';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Group Project';

export type SchematicKind = 'mosfet' | 'icu' | 'shareflow' | 'whowasthat';

export interface ProjectScreenshot {
  src: string;
  alt?: string;
  caption: string;
}

export interface ProjectAccentTheme {
  hex: string;
  secondaryHex: string;
  primaryGlow: string;
  secondaryGlow: string;
  ring: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortSummary: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: ProjectStatus;
  accent: ProjectAccentTheme;
  overview: string;
  problemStatement: string;
  objective?: string;
  techStack: string[];
  architecture: string[];
  implementation: string[];
  features?: string[];
  currentProgress: string;
  challenges: string;
  futureImprovements: string;
  conceptImage?: string;
  conceptImageAlt?: string;
  schematicKind?: SchematicKind;
  screenshots?: ProjectScreenshot[];
  demoVideoUrl?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  mediaSlotNote: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  domain: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  focus: string;
  note?: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  relatedSection?: string;
}

export const PROFILE = {
  brand: 'Jayanieca.exe',
  name: 'M Jayanieca',
  tagline: 'From Silicon to Intelligence.',
  role: 'B.Tech Electronics and Computer Engineering',
  institution: 'VIT Chennai',
  year: 'Second Year',
  graduationYear: '2029',
  intro:
    'I am an Electronics and Computer Engineering student at VIT Chennai, exploring the intersection of artificial intelligence, embedded systems, quantum computing and software development. I enjoy transforming ideas into intelligent applications, hardware prototypes and practical engineering solutions.',
  email: 'jayanieca@gmail.com',
  github: 'https://github.com/jayanieca',
  linkedin: 'https://linkedin.com/in/m-jayanieca-66b528426',
  footerNote: 'Designed with AI. Built with curiosity.',
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Embedded & Hardware',
  'AI & Computer Vision',
  'Quantum & Security',
  'Android & Mobile',
  'Backend Systems',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'digital-stethoscope',
    screenshots: PROJECT_SCREENSHOTS['digital-stethoscope'],
    title: 'Digital Stethoscope',
    shortSummary:
      'Arduino and microphone amplification-based hardware prototype with MATLAB heart-sound filtering, waveform analysis and FFT analysis.',
    category: 'Embedded & Hardware',
    status: 'Completed',
    accent: {
      hex: '#00E5FF',
      secondaryHex: '#0EA5E9',
      primaryGlow: 'rgba(0, 229, 255, 0.22)',
      secondaryGlow: 'rgba(14, 165, 233, 0.14)',
      ring: 'rgba(0, 229, 255, 0.35)',
    },
    overview:
      'An acoustic-to-digital biomedical instrumentation prototype capturing cardiac auscultation audio through an analog microphone preamplifier stage connected to an Arduino, paired with MATLAB signal processing for noise suppression and spectral visualization.',
    problemStatement:
      'Traditional acoustic stethoscopes provide no persistent waveform record or frequency-domain isolation, making subtle heart sound characteristics difficult to inspect outside clinical audio equipment.',
    techStack: ['Arduino', 'Microphone Amplifier', 'MATLAB', 'Signal Filtering', 'FFT Analysis'],
    architecture: [
      'Acoustic chestpiece coupled to electret/condenser microphone element',
      'Analog microphone preamplifier stage conditioning signal levels for ADC sampling',
      'Arduino microcontroller capturing digitized time-series audio frames',
      'MATLAB signal processing pipeline for bandpass filtering, waveform plotting, and FFT decomposition',
    ],
    implementation: [
      'Built the hardware front-end using an acoustic pickup, microphone amplification circuit, and Arduino acquisition setup.',
      'Exported captured audio signals into MATLAB to apply digital filtering tailored to heart-sound frequency bands.',
      'Generated time-domain waveform plots alongside Fast Fourier Transform (FFT) spectral views to inspect dominant frequency components.',
    ],
    currentProgress:
      'Hardware prototype assembled and MATLAB heart-sound filtering, waveform analysis, and FFT spectral pipelines completed.',
    challenges:
      'Balancing microphone amplification gain to pick up low-amplitude acoustic signals without clipping or introducing excessive ambient noise before MATLAB filtering.',
    futureImprovements:
      'Add an onboard OLED display or wireless telemetry module for portable standalone waveform inspection without tethering to a workstation.',
    conceptImage: '/src/assets/images/digital_stethoscope_hardware_1796797771626.png',
    conceptImageAlt:
      'Concept visualization of an acoustic chestpiece wired to a microphone preamp and microcontroller prototype',
    mediaSlotNote:
      'Temporary concept render shown. Hardware bench photos, MATLAB waveform screenshots, and auscultation demo clip can be linked here.',
  },
  {
    id: 'ai-iot-health-band',
    screenshots: PROJECT_SCREENSHOTS['ai-iot-health-band'],
    title: 'AI-IoT Health Band',
    shortSummary:
      'Wearable health monitoring system combining ESP32 Mini, Raspberry Pi, MPU6050, MAX30102, machine learning and ongoing KiCad PCB development.',
    category: 'Embedded & Hardware',
    status: 'In Progress',
    accent: {
      hex: '#38BDF8',
      secondaryHex: '#8B5CF6',
      primaryGlow: 'rgba(56, 189, 248, 0.22)',
      secondaryGlow: 'rgba(139, 92, 246, 0.16)',
      ring: 'rgba(56, 189, 248, 0.35)',
    },
    overview:
      'A multi-sensor wearable IoT health monitoring platform integrating motion and optical biometric sensing on an ESP32 Mini, edge processing with Raspberry Pi and machine learning, and custom PCB layout design in KiCad.',
    problemStatement:
      'Breadboarded wearable prototypes are bulky and fragile for continuous biometric acquisition, requiring unified sensor fusion and compact custom PCB integration.',
    techStack: ['ESP32 Mini', 'Raspberry Pi', 'MPU6050', 'MAX30102', 'Machine Learning', 'KiCad'],
    architecture: [
      'Wearable sensing node built around ESP32 Mini, MPU6050 (IMU), and MAX30102 (optical pulse/SpO2 sensor)',
      'Telemetry link forwarding multi-channel physiological and motion streams to Raspberry Pi',
      'Machine learning inference layer analyzing patterns across motion and vitals',
      'Custom KiCad schematic and PCB layout consolidating wearable electronics',
    ],
    implementation: [
      'Interfaced MPU6050 inertial measurements and MAX30102 optical readings with the ESP32 Mini.',
      'Structured data flow between the microcontroller node, Raspberry Pi compute layer, and machine learning models.',
      'Initiated schematic capture and PCB layout routing in KiCad to transition from modular prototyping to an integrated board.',
    ],
    currentProgress:
      'In progress — sensor interfacing and ML integration underway alongside ongoing KiCad PCB layout development.',
    challenges:
      'Managing I2C bus stability, power budgeting, and compact trace routing in KiCad for optical and motion sensors on a wrist-scale footprint.',
    futureImprovements:
      'Complete PCB fabrication and enclosure design, refine on-device power sleep cycles, and validate real-world wearable telemetry.',
    conceptImage: '/src/assets/images/ai_iot_health_band_1796797771395.jpg',
    conceptImageAlt:
      'Concept visualization of an ESP32 wearable PCB with optical pulse sensor and inertial measurement unit',
    mediaSlotNote:
      'Temporary concept render shown. KiCad PCB layout captures, hardware prototype photos, and live telemetry video will appear here.',
  },
  {
    id: 'smart-garbage-detection',
    screenshots: PROJECT_SCREENSHOTS['smart-garbage-detection'],
    title: 'Smart Garbage Detection System',
    shortSummary:
      'Computer vision object detection model trained on custom-annotated and labelled waste imagery.',
    category: 'AI & Computer Vision',
    status: 'Completed',
    accent: {
      hex: '#10B981',
      secondaryHex: '#00E5FF',
      primaryGlow: 'rgba(16, 185, 129, 0.20)',
      secondaryGlow: 'rgba(0, 229, 255, 0.14)',
      ring: 'rgba(16, 185, 129, 0.32)',
    },
    overview:
      'An automated visual waste classification and localization system built around a supervised object detection pipeline with structured dataset annotation and bounding-box labelling.',
    problemStatement:
      'Manual waste sorting is slow and inconsistent; automated sorting workflows depend on accurately labelled multi-class datasets capable of distinguishing common waste categories under varied lighting.',
    techStack: ['Python', 'Object Detection', 'Image Annotation', 'Dataset Labelling', 'Computer Vision'],
    architecture: [
      'Curated image dataset preparation with bounding-box annotation and class labelling',
      'Supervised object detection model training pipeline',
      'Inference stage outputting class predictions and spatial bounding boxes on test imagery',
    ],
    implementation: [
      'Performed image annotation and class labelling across target waste categories to construct a clean training dataset.',
      'Configured and trained the object detection model to localize and classify garbage items in visual frames.',
      'Validated visual detection outputs across varied waste sample images.',
    ],
    currentProgress:
      'Core object detection model training, dataset annotation, and labelling workflow completed.',
    challenges:
      'Maintaining consistent bounding-box boundaries and balanced class representation across visually irregular or overlapping waste items.',
    futureImprovements:
      'Deploy quantized inference onto an edge camera node such as a Raspberry Pi for real-time conveyor or smart-bin sorting.',
    conceptImage: '/src/assets/images/smart_garbage_detection_1796797773428.png',
    conceptImageAlt:
      'Concept visualization of an optical sensor module detecting and framing categorized recyclable items',
    mediaSlotNote:
      'Temporary concept render shown. Annotated dataset samples, detection output screenshots, and test video can be attached here.',
  },
  {
    id: 'mosfet-adaptive-charging',
    screenshots: PROJECT_SCREENSHOTS['mosfet-adaptive-charging'],
    title: 'MOSFET-Based Adaptive Charging System',
    shortSummary:
      'Power-electronics adaptive charging architecture utilizing MOSFET switching with a planned control dashboard.',
    category: 'Embedded & Hardware',
    status: 'In Progress',
    accent: {
      hex: '#F59E0B',
      secondaryHex: '#00E5FF',
      primaryGlow: 'rgba(245, 158, 11, 0.18)',
      secondaryGlow: 'rgba(0, 229, 255, 0.14)',
      ring: 'rgba(245, 158, 11, 0.30)',
    },
    overview:
      'An intelligent power-management hardware project utilizing MOSFET-based switching control to adapt charging behaviour dynamically, paired with a planned monitoring and control dashboard.',
    problemStatement:
      'Fixed-profile charging circuits lack adaptive regulation and live visibility into switching states, limiting protection and flexibility across varying load conditions.',
    techStack: ['MOSFET Power Switching', 'Embedded Control', 'LTspice', 'Control Dashboard (Planned)'],
    architecture: [
      'MOSFET switching stage regulating current/voltage delivery to the charging load',
      'Feedback sensing and control logic adjusting duty behavior adaptively',
      'Planned telemetry and control dashboard interface for real-time state inspection',
    ],
    implementation: [
      'Designed the MOSFET-based adaptive switching topology for controlled charging behavior.',
      'Defined telemetry parameters and control requirements for the companion software dashboard.',
    ],
    currentProgress:
      'In progress — adaptive MOSFET charging design active with control dashboard development planned.',
    challenges:
      'Ensuring safe MOSFET gate drive switching transitions and thermal stability while designing clean telemetry hooks for the upcoming dashboard.',
    futureImprovements:
      'Build out the live control dashboard, add hardware over-current protection interlocks, and log charging curves.',
    schematicKind: 'mosfet',
    mediaSlotNote:
      'Temporary circuit schematic shown. LTspice simulation waveforms, bench hardware photos, and planned dashboard captures will be placed here.',
  },
  {
    id: 'quantum-kernel-phishing',
    screenshots: PROJECT_SCREENSHOTS['quantum-kernel-phishing'],
    title: 'Quantum Kernel-Based Phishing Website Detection',
    shortSummary:
      'Quantum and classical machine learning detection pipelines built using Qiskit, paired with a separate results dashboard.',
    category: 'Quantum & Security',
    status: 'Completed',
    accent: {
      hex: '#8B5CF6',
      secondaryHex: '#00E5FF',
      primaryGlow: 'rgba(139, 92, 246, 0.24)',
      secondaryGlow: 'rgba(0, 229, 255, 0.16)',
      ring: 'rgba(139, 92, 246, 0.38)',
    },
    overview:
      'A comparative cybersecurity research implementation evaluating quantum kernel methods alongside classical machine learning classifiers for phishing website detection using Qiskit, accompanied by a dedicated results visualization dashboard.',
    problemStatement:
      'Phishing URLs evolve rapidly with subtle feature interactions; exploring quantum feature maps alongside classical ML models provides insight into separability in high-dimensional Hilbert spaces.',
    techStack: ['Python', 'Qiskit', 'Quantum Kernels', 'Classical ML', 'Results Dashboard'],
    architecture: [
      'Feature extraction and preprocessing pipeline for phishing URL characteristics',
      'Classical machine learning baseline classifiers',
      'Qiskit quantum feature map and quantum kernel estimation pipeline',
      'Separate results dashboard presenting comparative outputs across pipelines',
    ],
    implementation: [
      'Implemented parallel classical ML and Qiskit-based quantum kernel classification pipelines.',
      'Structured repeatable evaluation runs across shared feature subsets.',
      'Developed a separate results dashboard to inspect and compare quantum and classical pipeline outputs clearly.',
    ],
    currentProgress:
      'Quantum and classical detection pipelines implemented in Qiskit with separate results dashboard completed.',
    challenges:
      'Managing quantum circuit simulation overhead and feature dimensionality constraints when encoding tabular phishing features into qubit rotations.',
    futureImprovements:
      'Benchmark circuit depth optimizations, noise-aware simulations, and expanded feature encoding strategies.',
    conceptImage: '/src/assets/images/quantum_phishing_detection_1796797773355.jpg',
    conceptImageAlt:
      'Concept visualization of quantum circuit gates and entanglement pathways over a cybersecurity lattice',
    mediaSlotNote:
      'Temporary concept render shown. Qiskit circuit diagrams, results dashboard screenshots, and walkthrough video can be added here.',
  },
  {
    id: 'icu-bed-priority-allocator',
    screenshots: PROJECT_SCREENSHOTS['icu-bed-priority-allocator'],
    title: 'ICU Bed Priority Allocator',
    shortSummary:
      'Group engineering project combining predictive model training and an interactive dashboard for patient-priority visualization.',
    category: 'AI & Computer Vision',
    status: 'Group Project',
    accent: {
      hex: '#6366F1',
      secondaryHex: '#0EA5E9',
      primaryGlow: 'rgba(99, 102, 241, 0.22)',
      secondaryGlow: 'rgba(14, 165, 233, 0.14)',
      ring: 'rgba(99, 102, 241, 0.34)',
    },
    overview:
      'A collaborative engineering project designed to assist hospital triage workflows by combining structured model training for patient prioritization with a visual allocation dashboard.',
    problemStatement:
      'During high ICU occupancy, clinical coordinators need clear, structured prioritization visibility rather than fragmented manual spreadsheets.',
    techStack: ['Python', 'Machine Learning', 'Model Training', 'Visualization Dashboard', 'Team Collaboration'],
    architecture: [
      'Clinical feature ingestion and preprocessing pipeline',
      'Trained machine learning prioritization model',
      'Patient-priority visualization dashboard surfacing ranked allocation views',
    ],
    implementation: [
      'Collaborated within a project group to train and refine the patient-priority model.',
      'Built the dashboard interface to present priority scores and allocation states in an interpretable layout.',
    ],
    currentProgress:
      'Group project completed across model training and patient-priority visualization dashboard.',
    challenges:
      'Aligning model output interpretability with clear dashboard visual hierarchy so priority orderings remain transparent to end users.',
    futureImprovements:
      'Incorporate configurable hospital capacity constraints and real-time queue simulation scenarios.',
    schematicKind: 'icu',
    mediaSlotNote:
      'Temporary architecture schematic shown. Dashboard screenshots and group demo recording can be attached here.',
  },
  {
    id: 'airboard-ai',
    screenshots: PROJECT_SCREENSHOTS['airboard-ai'],
    title: 'AirBoard AI',
    shortSummary:
      'Touchless gesture-controlled virtual whiteboard built with Python, OpenCV and MediaPipe.',
    category: 'AI & Computer Vision',
    status: 'Completed',
    accent: {
      hex: '#00E5FF',
      secondaryHex: '#A855F7',
      primaryGlow: 'rgba(0, 229, 255, 0.24)',
      secondaryGlow: 'rgba(168, 85, 247, 0.15)',
      ring: 'rgba(0, 229, 255, 0.36)',
    },
    overview:
      'A real-time computer vision virtual canvas allowing users to draw, select tools, and erase in mid-air using webcam hand-landmark tracking powered by MediaPipe and OpenCV.',
    problemStatement:
      'Standard digital whiteboards require physical touchscreens or styluses; touchless gesture interaction enables accessible sketching and presentations with only a webcam.',
    techStack: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision', 'Gesture Recognition'],
    architecture: [
      'Webcam frame capture and preprocessing loop via OpenCV',
      '21-point hand landmark detection and finger-state classification using MediaPipe',
      'Gesture state machine switching between drawing, selection, and erase modes',
      'Real-time canvas overlay composited onto live video feed',
    ],
    implementation: [
      'Integrated MediaPipe hand tracking in Python to extract fingertip coordinates at interactive frame rates.',
      'Implemented intuitive finger-pose rules to separate active drawing gestures from cursor hovering and tool selection.',
      'Rendered smooth vector strokes and color/tool controls over the OpenCV canvas window.',
    ],
    currentProgress:
      'Completed — real-time hand tracking, gesture mode switching, and virtual whiteboard rendering working smoothly.',
    challenges:
      'Reducing stroke jitter from micro-movements in fingertip landmark coordinates and preventing accidental ink marks during mode transitions.',
    futureImprovements:
      'Add multi-hand zoom gestures, stroke smoothing splines, and one-click export of whiteboard canvases to PNG or PDF.',
    conceptImage: '/src/assets/images/airboard_cv_whiteboard_1796797772876.jpg',
    conceptImageAlt:
      'Concept visualization of MediaPipe hand landmark mesh sketching cyan strokes above a dark canvas',
    githubUrl: 'https://github.com/Jayanieca/airboard-ai',
    mediaSlotNote:
      'Temporary concept render shown. Live webcam drawing screenshots and gesture demo video can be linked here.',
  },
  {
    id: 'shareflow',
    screenshots: PROJECT_SCREENSHOTS['shareflow'],
    title: 'ShareFlow',
    shortSummary:
      'Offline-first Android link-management application crafted with Kotlin, Jetpack Compose and Room.',
    category: 'Android & Mobile',
    status: 'Completed',
    accent: {
      hex: '#14B8A6',
      secondaryHex: '#8B5CF6',
      primaryGlow: 'rgba(20, 184, 166, 0.20)',
      secondaryGlow: 'rgba(139, 92, 246, 0.14)',
      ring: 'rgba(20, 184, 166, 0.34)',
    },
    overview:
      'A fast, local-first Android utility enabling users to capture, organize, and revisit saved web links completely offline using modern Jetpack Compose UI and Room persistence.',
    problemStatement:
      'Links shared across messaging apps and browsers get buried quickly, while cloud bookmark managers often require accounts, connectivity, and bloated subscriptions.',
    techStack: ['Kotlin', 'Jetpack Compose', 'Room Database', 'Android', 'Offline-First'],
    architecture: [
      'Jetpack Compose declarative UI layer with clean navigation and responsive lists',
      'Android share-intent receiver / quick link entry workflow',
      'Local Room SQLite database persistence with DAO queries for offline retrieval',
    ],
    implementation: [
      'Built the Android UI declaratively in Kotlin and Jetpack Compose.',
      'Designed Room entities and DAOs to store, categorize, and query saved links reliably without network access.',
      'Structured offline state flows so saved collections remain instantaneous even in airplane mode.',
    ],
    currentProgress:
      'Completed — offline link storage, Compose UI, and Room persistence layer implemented.',
    challenges:
      'Designing a friction-free capture flow and keeping local Room state synchronized cleanly across Compose screens.',
    futureImprovements:
      'Add encrypted local JSON backup/export and custom collection folders with tag filtering.',
    schematicKind: 'shareflow',
    githubUrl: 'https://github.com/Jayanieca/ShareFlow',
    mediaSlotNote:
      'Temporary mobile UI schematic shown. Android emulator screenshots and walkthrough screencast can be attached here.',
  },
  {
    id: 'whowasthat',
    screenshots: PROJECT_SCREENSHOTS['whowasthat'],
    title: 'WhoWasThat',
    shortSummary:
      'Offline Android contact-notes application featuring instant search, custom tags and contact import.',
    category: 'Android & Mobile',
    status: 'Completed',
    accent: {
      hex: '#A855F7',
      secondaryHex: '#38BDF8',
      primaryGlow: 'rgba(168, 85, 247, 0.20)',
      secondaryGlow: 'rgba(56, 189, 248, 0.14)',
      ring: 'rgba(168, 85, 247, 0.34)',
    },
    overview:
      'A privacy-conscious, offline Android companion app for recording context notes about people you meet—complete with structured tags, fast local search, and native contact import.',
    problemStatement:
      'Standard phone contact apps offer minimal support for tagging people by context, event, or project and lack fast cross-note retrieval without cloud sync.',
    techStack: ['Kotlin', 'Jetpack Compose', 'Room Database', 'Android Contacts Provider', 'Offline Search'],
    architecture: [
      'Android Contacts Provider integration for selective local contact import',
      'Relational Room storage pairing contact entries with timestamped notes and tags',
      'Local search and tag-filtering pipeline across contact metadata and note bodies',
    ],
    implementation: [
      'Implemented permission-safe contact import from the device address book.',
      'Created tagging and rich contextual note flows stored strictly offline on-device.',
      'Built instant search filtering across names, tags, and remembered details.',
    ],
    currentProgress:
      'Completed — offline contact notes, search, tag organization, and device contact import implemented.',
    challenges:
      'Handling contact import edge cases cleanly (missing fields, duplicate entries) while preserving strictly offline privacy.',
    futureImprovements:
      'Add optional biometric app lock and reminder follow-up scheduling.',
    schematicKind: 'whowasthat',
    githubUrl: 'https://github.com/Jayanieca/WhoWasThat',
    mediaSlotNote:
      'Temporary mobile UI schematic shown. App screenshots and feature walkthrough video can be added here.',
  },
  {
    id: 'ai-investment-platform',
    screenshots: PROJECT_SCREENSHOTS['ai-investment-platform'],
    title: 'AI-Powered Investment Research & Portfolio Management Platform',
    shortSummary:
      'Backend engineering with FastAPI, PostgreSQL and TimescaleDB featuring authentication and database integration.',
    category: 'Backend Systems',
    status: 'In Progress',
    accent: {
      hex: '#8B5CF6',
      secondaryHex: '#10B981',
      primaryGlow: 'rgba(139, 92, 246, 0.22)',
      secondaryGlow: 'rgba(16, 185, 129, 0.15)',
      ring: 'rgba(139, 92, 246, 0.36)',
    },
    overview:
      'A scalable backend platform engineered with FastAPI, PostgreSQL, and TimescaleDB to power investment research workflows, time-series market data storage, and authenticated portfolio tracking.',
    problemStatement:
      'Financial research and portfolio analytics require high-integrity relational records for user holdings alongside optimized time-series storage for historical price and indicator queries.',
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'TimescaleDB', 'Authentication', 'REST APIs'],
    architecture: [
      'FastAPI asynchronous REST service layer with structured schema validation',
      'Authentication and user-scoped access middleware',
      'PostgreSQL relational schema for user accounts, portfolios, and transactions',
      'TimescaleDB hypertables tailored for time-series financial and market data queries',
    ],
    implementation: [
      'Architected FastAPI backend endpoints for authentication, portfolio entities, and research data access.',
      'Integrated PostgreSQL and TimescaleDB to separate relational portfolio metadata from high-volume time-series streams.',
      'Wired database migrations, connection pooling, and authenticated request flows.',
    ],
    currentProgress:
      'In progress — FastAPI core routes, authentication layer, and PostgreSQL/TimescaleDB integration under active development.',
    challenges:
      'Coordinating relational portfolio constraints with TimescaleDB hypertable partitioning and maintaining clean asynchronous database session boundaries.',
    futureImprovements:
      'Integrate automated research summarization pipelines, portfolio risk analytics endpoints, and Dockerized deployment profiles.',
    conceptImage: '/src/assets/images/investment_platform_arch_1796797772651.jpg',
    conceptImageAlt:
      'Concept visualization of layered glass server planes displaying financial time-series waveforms and database nodes',
    mediaSlotNote:
      'Temporary concept render shown. OpenAPI/Swagger screenshots, TimescaleDB schema views, and API demo clips will be added here.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    domain: 'Core Languages',
    items: ['Python', 'C', 'C++', 'Java', 'Kotlin'],
  },
  {
    id: 'web-android',
    title: 'Web & Android',
    domain: 'Application Interfaces',
    items: ['HTML', 'CSS', 'JavaScript', 'Jetpack Compose', 'Room Database'],
  },
  {
    id: 'electronics-embedded',
    title: 'Electronics & Embedded Systems',
    domain: 'Silicon & Hardware',
    items: ['Arduino IDE', 'ESP32', 'Raspberry Pi', 'KiCad'],
  },
  {
    id: 'ai-ml-cv',
    title: 'AI, ML & Computer Vision',
    domain: 'Intelligence & Quantum',
    items: ['Machine Learning', 'Qiskit', 'MediaPipe', 'OpenCV'],
  },
  {
    id: 'backend-db',
    title: 'Backend & Databases',
    domain: 'Data & APIs',
    items: ['FastAPI', 'PostgreSQL', 'TimescaleDB'],
  },
  {
    id: 'tools',
    title: 'Engineering Tools',
    domain: 'Simulation & DevOps',
    items: ['MATLAB', 'LTspice', 'ModelSim', 'Xilinx Vivado', 'Git', 'GitHub', 'Linux', 'Docker'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'lt-vlsi',
    title: 'Certificate in VLSI Chip Design and Simulation for Industrial Applications',
    issuer: 'L&T EduTech',
    date: 'July 2026',
    focus: 'Industrial VLSI digital design workflows, logic simulation, and silicon verification methodologies.',
  },
  {
    id: 'nptel-hci',
    title: 'Design & Implementation of Human-Computer Interfaces',
    issuer: 'NPTEL — IIT Guwahati',
    date: 'October 2026',
    focus: 'User-centered interface engineering, empirical usability evaluation, and interaction paradigms.',
  },
  {
    id: 'azure-ai103',
    title: 'Azure AI Apps and Agents Developer Associate (AI-103) Course',
    issuer: 'Ethnus — Codemithra',
    date: 'July 2026',
    focus: 'Cloud AI application architecture, agent orchestration, and production service integration.',
    note: 'Course-completion certificate issued by Ethnus — Codemithra; not an independently earned official Microsoft certification.',
  },
];

export const PORTFOLIO_FAQ: FaqEntry[] = [
  {
    id: 'who',
    question: 'Who is M Jayanieca?',
    answer:
      'M Jayanieca is a second-year B.Tech Electronics and Computer Engineering student at VIT Chennai (expected graduation 2029) working across embedded hardware, AI/computer vision, quantum machine learning, Android apps, and backend systems.',
    relatedSection: '#about',
  },
  {
    id: 'hardware-projects',
    question: 'Which projects involve hardware and embedded systems?',
    answer:
      'Three core projects focus on hardware and embedded systems: Digital Stethoscope (Arduino + microphone amplification + MATLAB FFT), AI-IoT Health Band (ESP32 Mini, Raspberry Pi, MPU6050, MAX30102, ongoing KiCad PCB), and MOSFET-Based Adaptive Charging System (in progress).',
    relatedSection: '#projects',
  },
  {
    id: 'ai-quantum',
    question: 'What AI and quantum computing work is featured?',
    answer:
      'Featured AI and quantum work includes Quantum Kernel-Based Phishing Website Detection (using Qiskit and classical ML), AirBoard AI (OpenCV + MediaPipe gesture whiteboard), Smart Garbage Detection System, ICU Bed Priority Allocator, and an in-progress AI-Powered Investment Research & Portfolio Management Platform.',
    relatedSection: '#projects',
  },
  {
    id: 'android-apps',
    question: 'Are there any mobile apps in the portfolio?',
    answer:
      'Yes—two offline-first Android applications built with Kotlin, Jetpack Compose, and Room Database: ShareFlow (offline link management) and WhoWasThat (offline contact notes with search, tags, and contact import).',
    relatedSection: '#projects',
  },
  {
    id: 'certifications',
    question: 'What certifications does Jayanieca hold?',
    answer:
      'Credentials listed in the vault: L&T EduTech VLSI Chip Design (Grade A+), NPTEL IIT Guwahati HCI (70%), Ethnus Azure AI-103 course-completion certificate (not an official Microsoft certification), and 5 Claude Academy AI course-completion badges.',
    relatedSection: '#education',
  },
  {
    id: 'media-status',
    question: 'Why do some projects show concept renders or schematics?',
    answer:
      'To remain completely transparent and never invent metrics or fake screenshots, projects without uploaded screenshots yet display clearly labeled concept renders or schematics alongside reserved media slots for real photos and demo videos.',
    relatedSection: '#projects',
  },
  {
    id: 'contact',
    question: 'How can I get in touch or view the resume?',
    answer:
      'You can email jayanieca@gmail.com, connect via GitHub (github.com/jayanieca) or LinkedIn, or click "View Resume" in the hero section to open a formatted, print-to-PDF resume.',
    relatedSection: '#contact',
  },
];
