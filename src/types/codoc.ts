export interface SiteSettings {
  heroTitle: string;
  aboutParagraph: string;
  heroImageUrl: string;
  groupPhotoUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
}

export interface LineExample {
  quote: string;
  explanation: string;
}

export interface ResearchLine {
  id: string;
  tag: string;
  title: string;
  description: string;
  examples: LineExample[];
  antiexamples: LineExample[];
  displayOrder: number;
}

export type TeamRoleGroup =
  | 'direccion'
  | 'investigadores'
  | 'tecnico'
  | 'tesistas'
  | 'ayudantes'
  | 'colaboradores';

export interface TeamMember {
  id: string;
  slug: string;
  fullName: string;
  roleTitle: string;
  roleGroup?: TeamRoleGroup;
  academicDegree: string;
  bioThirdPerson: string;
  personalLines: string[];
  photoUrl: string | null;
  photoPosition: string;
  monogram: string;
  institutionalEmail?: string;
  showEmail?: boolean;
  orcidUrl?: string;
  scholarUrl?: string;
  researchgateUrl?: string;
  academiaUrl?: string;
  linkedinUrl?: string;
  websiteUrl?: string;
  displayOrder: number;
  isActive?: boolean;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  fundingAgency: string;
  period: string;
  status: 'Vigente' | 'Finalizado' | 'Antecedente';
  principalInvestigator: string;
  hostResearcher?: string;
  summary: string;
  displayOrder: number;
}

export type PublicationType =
  | 'Artículo'
  | 'Capítulo'
  | 'Ponencia'
  | 'Póster'
  | 'Tesis asociada'
  | 'Seminario'
  | 'Reseña';

export interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  memberSlugs: string[];
  year: number;
  yearLabel?: string;
  pubType: PublicationType;
  venue: string;
  doiOrUrl?: string;
  pdfUrl?: string;
  awardNote?: string;
  apaCitation: string;
  bibtex: string;
}

export interface CorpusCard {
  id: string;
  code: string;
  name: string;
  platform: string;
  description: string;
  ethicalNote: string;
  displayOrder?: number;
}

export interface KwicEntry {
  id: string;
  corpusCode: string;
  sourcePlatform: string;
  interactionType: 'Comentario' | 'Respuesta';
  leftContext: string;
  interestUnit: string;
  rightContext: string;
  functionalCategory: string;
  syntacticPosition: string;
  pragmaticFunction: string;
  fixationNote: string;
  isAntiexample: boolean;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  summary: string;
  body: string;
  imageUrl?: string;
  imagePosition?: string;
  galleryUrls?: string[];
  pdfUrl?: string;
  pdfLabel?: string;
  externalUrl?: string;
  youtubeUrl?: string;
  isFeatured?: boolean;
  isPublished?: boolean;
}

export interface ContactMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  institution: string;
  subjectCategory: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface CodocDatabase {
  siteSettings: SiteSettings;
  researchLines: ResearchLine[];
  teamMembers: TeamMember[];
  projects: ProjectItem[];
  publications: PublicationItem[];
  corpora: CorpusCard[];
  kwicEntries: KwicEntry[];
  news: NewsItem[];
  contactMessages: ContactMessage[];
}
