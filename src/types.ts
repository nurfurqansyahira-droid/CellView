export type CategoryType = 'cell_type' | 'organelle' | 'process';

export type MicroscopeType = 
  | 'Brightfield Microscopy'
  | 'Fluorescence Microscopy'
  | 'Confocal Microscopy'
  | 'Phase Contrast Microscopy'
  | 'SEM (Scanning Electron Microscopy)'
  | 'TEM (Transmission Electron Microscopy)';

export interface AnnotationPoint {
  id: string;
  label: string;
  description: string;
  x: number; // percentage from left
  y: number; // percentage from top
}

export interface CellItem {
  id: string;
  name: string;
  category: CategoryType;
  description: string;
  function: string;
  size: string;
  location: string;
}

export interface ImageExplanation {
  what_observed: string;
  biological_significance: string;
  visible_structures: string[];
  technique_explanation: string;
  stains_markers: string;
  learning_notes: string;
}

export interface MicroscopeImage {
  id: string;
  cell_id: string;
  title: string;
  image_url: string;
  microscope_type: MicroscopeType;
  magnification: string;
  stain_used: string;
  source: string;
  date_uploaded: string;
  explanation: ImageExplanation;
  annotations?: AnnotationPoint[];
}

export interface MicroscopeVideo {
  id: string;
  cell_id: string;
  title: string;
  video_url: string;
  microscope_type: MicroscopeType;
  explanation: string;
  poster_url?: string;
  interactive_annotations?: AnnotationPoint[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface SearchFiltersState {
  searchQuery: string;
  category: CategoryType | 'all';
  microscopeType: MicroscopeType | 'all';
}
