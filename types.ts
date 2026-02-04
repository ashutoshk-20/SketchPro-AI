
export interface SketchHistoryItem {
  id: string;
  original: string;
  generated: string;
  timestamp: number;
}

export enum AppView {
  EDITOR = 'EDITOR',
  GALLERY = 'GALLERY',
  TESTING = 'TESTING'
}

export interface BrushSettings {
  color: string;
  size: number;
}
