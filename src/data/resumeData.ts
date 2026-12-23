export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  description: string;
  skills: {
    name: string;
    detail?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  focusLine: string;
  achievements: string[];
  technologies: string[];
}

export interface PipelineStage {
  id: string;
  step: string;
  label: string;
  subtitle: string;
  tool: string;
  description: string;
  outputPreview: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  stack: string[];
  summary: string;
  highlights: string[];
  schematicType: 'hybrid-rag' | 'doc-extraction';
  endpoints?: { method: string; path: string; description: string }[];
  stages: PipelineStage[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  shortInstitution: string;
  graduated: string;
  location: string;
}

export interface CredentialItem {
  index: string;
  title: string;
  issuer: string;
  description: string;
  type: 'Certification' | 'Award';
}

export const RESUME_PDF_PATH = '/assets/aistudio/Resume__9__26675635.pdf';

export const PROFILE = {
  name: 'Arati Jadhavar',
  headline: 'Arati Jadhavar',
  title: 'AI Engineer',
  specialty: 'Generative AI & LLM Specialist',
  location: 'Pune, Maharashtra, India',
  phone: '+91 9359211420',
  phoneHref: 'tel:+919359211420',
  email: 'aratijadhavar07@gmail.com',
  emailHref: 'mailto:aratijadhavar07@gmail.com',
  linkedinLabel: 'linkedin.com/in/aratijadhavar',
  linkedinHref: 'https://linkedin.com/in/aratijadhavar',
  githubLabel: 'github.com/arati1607',
  githubHref: 'https://github.com/arati1607',
  summary:
    'AI Engineer with 3.7+ years of software engineering experience specializing in Python, Generative AI (GenAI), Large Language Models (LLMs), Natural Language Processing (NLP), and Retrieval-Augmented Generation (RAG) pipelines. Experienced in building privacy-safe local LLM applications using Ollama, LangChain, Vector Databases (ChromaDB), and Hugging Face embeddings. Skilled in Hybrid and Semantic Search (dense vectors + BM25), Cross-Encoder re-ranking, chunking hyperparameter tuning, automated RAG evaluation (RAGAS, TruLens), and exposing AI workflows through clean FastAPI REST APIs.',
};

export const HERO_METRICS = [
  { value: '3.7+ Years', label: 'Software & AI Engineering Experience' },
  { value: '2 Roles', label: 'Infosys & Agiliad Technologies' },
  { value: '4 Domains', label: 'GenAI, LLMs, Python APIs & Tooling' },
  { value: '2022', label: 'B.Tech. CSE · SPPU Pune' },
];

export const MARQUEE_ITEMS = [
  'Retrieval-Augmented Generation',
  'Hybrid Search (Dense + BM25)',
  'Ollama · Llama 3.2',
  'ChromaDB Vector Storage',
  'Cross-Encoder Re-ranking',
  'RAGAS & TruLens Evaluation',
  'FastAPI REST APIs',
  'Pydantic Structured Outputs',
  'PostgreSQL & Docker',
];

export const RAG_HERO_STAGES: PipelineStage[] = [
  {
    id: 'ingest',
    step: '01',
    label: 'Ingestion',
    subtitle: 'Multi-format PDF extraction',
    tool: 'PyPDFLoader · pdfplumber',
    description:
      'Extracts clean text, headers, and structured tables from dynamic enterprise PDF, DOCX, and TXT documentation while preserving source metadata.',
    outputPreview: 'sections: 42 · tables: 9 · metadata: role, page, policy_id',
  },
  {
    id: 'chunk',
    step: '02',
    label: 'Layout Chunking',
    subtitle: 'Calibrated boundaries',
    tool: 'Recursive & Section Split',
    description:
      'Splits documents by headers, sections, and metadata tags. Calibrates chunk size, overlap, and Top-K counts instead of expensive fine-tuning.',
    outputPreview: 'access_filter: authorized_only · tuned overlap preserved',
  },
  {
    id: 'hybrid',
    step: '03',
    label: 'Hybrid Search',
    subtitle: 'Dense vectors + sparse BM25',
    tool: 'all-MiniLM-L6-v2 · ChromaDB · BM25',
    description:
      'Pairs dense semantic vector retrieval in ChromaDB with sparse BM25 keyword matching to catch exact policy IDs, acronyms, and domain terminology.',
    outputPreview: 'fusion: semantic recall + exact keyword match',
  },
  {
    id: 'rerank',
    step: '04',
    label: 'Re-ranking',
    subtitle: 'Precision noise filtering',
    tool: 'Cross-Encoder Re-ranker',
    description:
      'Scores candidate passages jointly against the user query to filter out noisy chunks and keep total prompt token payloads lean and accurate.',
    outputPreview: 'filtered top context passed to local LLM prompt',
  },
  {
    id: 'generate',
    step: '05',
    label: 'Local Inference',
    subtitle: 'Zero external API exposure',
    tool: 'Ollama · Llama 3.2 · Pydantic',
    description:
      'Runs fully offline inference via Ollama with structured Pydantic schemas so sensitive enterprise documents never leave local infrastructure.',
    outputPreview: 'runtime: offline · schema: validated JSON / grounded answer',
  },
  {
    id: 'evaluate',
    step: '06',
    label: 'Evaluation',
    subtitle: 'Automated quality checks',
    tool: 'RAGAS · TruLens',
    description:
      'Continuously evaluates faithfulness, context precision, and answer relevance to detect retrieval drops and hallucinations before deployment.',
    outputPreview: 'metrics: faithfulness · context precision · answer relevance',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'genai-rag',
    index: '01',
    title: 'Generative AI (GenAI) & RAG',
    shortLabel: 'GenAI & RAG',
    description:
      'End-to-end retrieval architectures tuned for high precision, access control, and deterministic structured generation.',
    skills: [
      { name: 'Retrieval-Augmented Generation (RAG)' },
      { name: 'Hybrid Search', detail: 'Dense Vector + Sparse BM25' },
      { name: 'Semantic Search' },
      { name: 'Cross-Encoder Re-ranking' },
      { name: 'Recursive & Layout-Aware Chunking' },
      { name: 'Hyperparameter Tuning', detail: 'Chunk Size, Overlap, Top-K' },
      { name: 'Prompt Engineering', detail: 'Zero-Shot, Few-Shot' },
      { name: 'Structured Outputs', detail: 'Pydantic' },
    ],
  },
  {
    id: 'llms-eval',
    index: '02',
    title: 'Large Language Models (LLMs), NLP & Evaluation',
    shortLabel: 'LLMs & Evaluation',
    description:
      'Privacy-safe local model serving, dense representation models, and automated faithfulness evaluation frameworks.',
    skills: [
      { name: 'Ollama', detail: 'Llama 3.2' },
      { name: 'Natural Language Processing (NLP)' },
      { name: 'Hugging Face Transformers' },
      { name: 'Sentence Embeddings', detail: 'all-MiniLM-L6-v2' },
      { name: 'RAGAS' },
      { name: 'TruLens', detail: 'Faithfulness, Context Precision, Answer Relevance' },
    ],
  },
  {
    id: 'python-data',
    index: '03',
    title: 'Python, APIs & Data',
    shortLabel: 'Python & Data',
    description:
      'Production-grade document parsing, asynchronous REST services, relational persistence, and vector storage.',
    skills: [
      { name: 'Python' },
      { name: 'LangChain' },
      { name: 'FastAPI' },
      { name: 'Streamlit' },
      { name: 'RESTful APIs' },
      { name: 'PyPDFLoader' },
      { name: 'pdfplumber' },
      { name: 'Vector Databases', detail: 'ChromaDB' },
      { name: 'PostgreSQL' },
    ],
  },
  {
    id: 'testing-tools',
    index: '04',
    title: 'Testing & Tools',
    shortLabel: 'Testing & Tools',
    description:
      'Contract verification, automated unit testing, container reproducibility, and version-controlled delivery.',
    skills: [
      { name: 'Pytest' },
      { name: 'Postman' },
      { name: 'Swagger UI' },
      { name: 'Docker' },
      { name: 'Git' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infosys',
    role: 'AI Engineer',
    company: 'Infosys',
    period: 'September 2025 – March 2026',
    location: 'Pune, India',
    focusLine: 'Privacy-safe enterprise RAG, hybrid retrieval, automated evaluation & async APIs',
    achievements: [
      'Built an internal, privacy-safe Retrieval-Augmented Generation (RAG) application using Python, LangChain, Ollama (Llama 3.2), and ChromaDB to answer queries over dynamic enterprise PDF documentation.',
      'Engineered a Hybrid Search pipeline combining dense semantic embeddings (all-MiniLM-L6-v2) with sparse BM25 keyword search and Cross-Encoder re-ranking to improve retrieval accuracy on exact policy IDs, acronyms, and domain terms.',
      'Optimized retrieval quality through systematic hyperparameter tuning (calibrating chunk size, chunk overlap, and Top-K retrieval counts) rather than weight-updating fine-tuning, keeping outputs accurate as source documents changed frequently.',
      'Implemented automated RAG evaluation pipelines using RAGAS and TruLens to measure context precision, faithfulness, and answer relevance, catching retrieval drops and hallucinations before deployment.',
      'Exposed RAG ingestion and query workflows through asynchronous FastAPI REST endpoints with Pydantic input/output validation and built a Streamlit interface for internal testing.',
    ],
    technologies: [
      'Python',
      'LangChain',
      'Ollama (Llama 3.2)',
      'ChromaDB',
      'all-MiniLM-L6-v2',
      'BM25',
      'Cross-Encoder',
      'RAGAS',
      'TruLens',
      'FastAPI',
      'Pydantic',
      'Streamlit',
    ],
  },
  {
    id: 'agiliad',
    role: 'AI & Software Engineer',
    company: 'Agiliad Technologies',
    period: 'July 2022 – August 2025',
    location: 'Pune, India',
    focusLine: 'Document preprocessing, access-filtered vector search, JSON extraction & Dockerized APIs',
    achievements: [
      'Developed Python document ingestion and preprocessing pipelines using PyPDFLoader and pdfplumber to extract clean text and tables from multi-format enterprise documents (PDF, DOCX, TXT).',
      'Implemented layout-aware document chunking (splitting by headers, sections, and metadata tags) and metadata-based access filtering in ChromaDB so users only retrieve documents they are authorized to access.',
      'Built a structured data extraction workflow using Python, local LLMs, and Pydantic schemas to convert unstructured enterprise text into validated JSON records stored in PostgreSQL.',
      'Designed and maintained REST APIs and PostgreSQL database integrations in Python, writing automated unit tests with Pytest and verifying API contracts using Postman and Swagger UI.',
      'Containerized Python services with Docker to ensure consistent behavior across local and staging environments.',
    ],
    technologies: [
      'Python',
      'PyPDFLoader',
      'pdfplumber',
      'ChromaDB',
      'Local LLMs',
      'Pydantic',
      'PostgreSQL',
      'RESTful APIs',
      'Pytest',
      'Postman',
      'Swagger UI',
      'Docker',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'local-hybrid-rag',
    index: '01',
    title: 'Local Hybrid RAG & Automated Evaluation System',
    subtitle: 'Offline Enterprise Q&A with Dense + BM25 Fusion & Cross-Encoder Re-ranking',
    stack: ['Python', 'LangChain', 'Ollama', 'ChromaDB', 'BM25', 'RAGAS', 'FastAPI'],
    summary:
      'An offline PDF question-answering system powered by Llama 3.2 via Ollama and persistent ChromaDB storage to protect sensitive documents from external API exposure.',
    highlights: [
      'Built an offline PDF question-answering system using Llama 3.2 via Ollama and persistent ChromaDB storage to protect sensitive documents from external API exposure.',
      'Combined ChromaDB dense vector search with BM25 keyword matching and a Cross-Encoder re-ranker to filter out noisy chunks and keep total prompt token payloads optimized.',
      'Benchmarked multiple chunk size and overlap configurations using RAGAS metrics and exposed the pipeline via clean FastAPI /ingest and /ask endpoints.',
    ],
    schematicType: 'hybrid-rag',
    endpoints: [
      {
        method: 'POST',
        path: '/ingest',
        description: 'Parses PDFs, applies tuned chunk size & overlap, and persists embeddings + BM25 indices in ChromaDB.',
      },
      {
        method: 'POST',
        path: '/ask',
        description: 'Runs dense + BM25 hybrid search, Cross-Encoder re-ranking, and local Llama 3.2 grounded generation.',
      },
    ],
    stages: [
      {
        id: 'p1-ingest',
        step: '01',
        label: 'PDF Ingestion & Storage',
        subtitle: 'Persistent local ChromaDB',
        tool: 'LangChain · ChromaDB',
        description:
          'Documents ingested via /ingest are chunked using benchmarked size/overlap settings and stored persistently inside local ChromaDB without touching external cloud APIs.',
        outputPreview: 'POST /ingest -> indexed into persistent local ChromaDB',
      },
      {
        id: 'p1-hybrid',
        step: '02',
        label: 'Hybrid Retrieval Fusion',
        subtitle: 'Dense vector + BM25 keywords',
        tool: 'ChromaDB · BM25',
        description:
          'Combines semantic similarity with exact lexical matching so both conceptual questions and exact identifiers retrieve high-signal passages.',
        outputPreview: 'candidates merged from dense vector and sparse BM25',
      },
      {
        id: 'p1-rerank',
        step: '03',
        label: 'Cross-Encoder Filtering',
        subtitle: 'Token payload optimization',
        tool: 'Cross-Encoder Re-ranker',
        description:
          'Re-scores retrieved chunks to remove noise before passing the tightest context window to Llama 3.2 via Ollama.',
        outputPreview: 'noise filtered · compact prompt token payload',
      },
      {
        id: 'p1-eval',
        step: '04',
        label: 'RAGAS Benchmarking',
        subtitle: 'Chunk & overlap calibration',
        tool: 'RAGAS · FastAPI',
        description:
          'Benchmarks multiple chunk size and overlap configurations across RAGAS evaluation metrics to verify quality prior to serving on /ask.',
        outputPreview: 'POST /ask -> grounded response verified against benchmarks',
      },
    ],
  },
  {
    id: 'structured-doc-intelligence',
    index: '02',
    title: 'Structured Document Intelligence & JSON Extraction Pipeline',
    subtitle: 'Deterministic PDF Parsing, Pydantic Validation & PostgreSQL Persistence',
    stack: ['Python', 'PyPDFLoader', 'pdfplumber', 'Ollama', 'Pydantic', 'PostgreSQL'],
    summary:
      'A deterministic Python extraction workflow that parses text and tables from digital PDF reports, enforces strict Pydantic output schemas, and writes clean records into PostgreSQL.',
    highlights: [
      'Developed a deterministic Python pipeline that parses text and tables from digital PDF reports and extracts key structured fields using strict Pydantic output schemas.',
      'Added Python validation and retry checks to catch malformed LLM JSON outputs before inserting clean records into PostgreSQL.',
      'Built a Streamlit interface allowing users to upload documents, inspect extracted fields alongside source snippets, and verify accuracy.',
    ],
    schematicType: 'doc-extraction',
    stages: [
      {
        id: 'p2-parse',
        step: '01',
        label: 'Text & Table Parsing',
        subtitle: 'Deterministic layout extraction',
        tool: 'PyPDFLoader · pdfplumber',
        description:
          'Extracts both prose blocks and tabular regions deterministically from digital PDF reports while preserving exact source snippets for human review.',
        outputPreview: 'raw text blocks + structured table rows extracted',
      },
      {
        id: 'p2-extract',
        step: '02',
        label: 'Schema-Guided Extraction',
        subtitle: 'Strict Pydantic contracts',
        tool: 'Ollama · Pydantic',
        description:
          'Prompts a local LLM through Ollama with explicit Pydantic output schemas to turn unstructured text into strongly typed JSON records.',
        outputPreview: 'strict field types, required keys, structured JSON',
      },
      {
        id: 'p2-retry',
        step: '03',
        label: 'Validation & Retry Gate',
        subtitle: 'Malformed JSON protection',
        tool: 'Python Validators',
        description:
          'Automated validation and retry checks intercept malformed LLM JSON outputs and re-prompt before any database write can occur.',
        outputPreview: 'schema verified -> safe insert into PostgreSQL',
      },
      {
        id: 'p2-review',
        step: '04',
        label: 'Streamlit Verification UI',
        subtitle: 'Source-snippet inspection',
        tool: 'Streamlit · PostgreSQL',
        description:
          'Allows users to upload reports, inspect each extracted field side-by-side with its source snippet, and confirm accuracy prior to storage.',
        outputPreview: 'upload -> inspect fields with source snippets -> verify',
      },
    ],
  },
];

export const EDUCATION: EducationItem = {
  degree: 'Bachelor of Engineering (B.Tech.) in Computer Science Engineering',
  institution: 'Savitribai Phule Pune University (SPPU)',
  shortInstitution: 'SPPU',
  graduated: '2022',
  location: 'Pune, Maharashtra, India',
};

export const CREDENTIALS: CredentialItem[] = [
  {
    index: '01',
    title: 'Generative AI & LLM Engineering',
    issuer: 'Specialization',
    description: 'Specialization in RAG Pipelines, LangChain, and Automated Evaluation Frameworks.',
    type: 'Certification',
  },
  {
    index: '02',
    title: 'Enterprise Python APIs',
    issuer: 'Certification',
    description: 'Certification in FastAPI and RESTful Service Design.',
    type: 'Certification',
  },
  {
    index: '03',
    title: 'Innovation Excellence Award',
    issuer: 'Infosys',
    description: 'Recognized at Infosys for delivering a privacy-safe local RAG and automated evaluation pipeline.',
    type: 'Award',
  },
];
