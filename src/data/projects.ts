export type Category = 'AI' | 'Full-Stack' | 'Automation';

export interface Project {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  category: Category;
}

export const projects: Project[] = [
  {
    name: 'EduDraft',
    tagline: 'WhatsApp bot for on-demand educational worksheet generation',
    description:
      'An 11-state conversation machine that lets teachers request customized worksheets via WhatsApp. Gemini 2.5 Flash generates questions in JSON mode, Puppeteer renders A4 PDFs, and Supabase Storage delivers the document — fully async, zero friction.',
    tech: ['Node.js', 'TypeScript', 'Gemini 2.5 Flash', 'Puppeteer', 'Supabase', 'WhatsApp Cloud API'],
    category: 'AI',
  },
  {
    name: 'Caught',
    tagline: 'Real-time multiplayer social deduction game',
    description:
      'Browser-based game where players join rooms and race to identify the odd one out. Decoupled Vite + React client and Express + Socket.io server — deployable and scalable independently.',
    tech: ['React', 'Socket.io', 'Express', 'TypeScript', 'Node.js'],
    category: 'Full-Stack',
  },
  {
    name: 'Sarpanch News',
    tagline: 'Automated governance news aggregation and analysis pipeline',
    description:
      'Hybrid Python + Node.js pipeline that pulls RSS feeds, writes structured data to Google Sheets via Apps Script, and serves it through Netlify Functions. Includes a separate HuggingFace space for on-demand sentiment analysis and summarization.',
    tech: ['Python', 'Node.js', 'Netlify Functions', 'Google Sheets API', 'HuggingFace'],
    category: 'Automation',
  },
  {
    name: 'Nexus PMT',
    tagline: 'Internal project management SaaS for distributed teams',
    description:
      'Full-featured SPA with milestone tracking, goal management, and four-tier RBAC (Admin, Vertical Lead, Member, Viewer). Built on React 19 + Supabase with optimistic updates. Live in production at sarpanch.samvaad.app.',
    tech: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL'],
    category: 'Full-Stack',
  },
  {
    name: 'Sarpanch RAG',
    tagline: 'Retrieval-augmented chatbot for Indian Panchayati Raj governance',
    description:
      'RAG system over government PDFs — acts, GPDP plans, and finance commission reports. Hybrid dense + BM25 search with Reciprocal Rank Fusion, parent/child chunking for retrieval precision and LLM context quality. Gemini OCR handles scanned pages; Claude Sonnet 4.6 generates cited answers.',
    tech: ['Python', 'FastAPI', 'pgvector', 'OpenRouter', 'Claude Sonnet 4.6', 'Supabase'],
    category: 'AI',
  },
];
