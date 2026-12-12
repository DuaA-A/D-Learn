// ============================================================
// Chapter 4: Web and Media Design — Shared Review & Study Types
// ============================================================

export type Ch4LessonId = '4-1' | '4-2' | '4-3' | '4-4';

export type InteractiveLabId =
  | 'media-mixer'
  | 'crap-playground'
  | 'analytics-detective'
  | 'pdca-ab-lab';

export type BlockColorVariant =
  | 'blue'
  | 'emerald'
  | 'violet'
  | 'amber'
  | 'rose'
  | 'cyan'
  | 'slate';

export interface Ch4MiniBlock {
  tag_ar: string;
  tag_en: string;
  title_ar: string;
  title_en: string;
  text_ar: string;
  text_en: string;
  highlight_ar?: string;
  highlight_en?: string;
  colorVariant?: BlockColorVariant;
}

export interface Ch4ComparisonRow {
  aspect_ar: string;
  aspect_en: string;
  col1_ar: string;
  col1_en: string;
  col2_ar: string;
  col2_en: string;
}

export interface Ch4MultiComparisonTable {
  title_ar?: string;
  title_en?: string;
  headers_ar: string[];
  headers_en: string[];
  rows: {
    cells_ar: string[];
    cells_en: string[];
  }[];
}

export interface Ch4ReviewFlashcard {
  id: string;
  cardNumber: number;
  lesson: Ch4LessonId;
  lessonName_ar: string;
  lessonName_en: string;
  category_ar: string;
  category_en: string;
  title_ar: string;
  title_en: string;
  summary_ar: string;
  summary_en: string;
  blocks: Ch4MiniBlock[];
  comparison?: {
    header1_ar: string;
    header1_en: string;
    header2_ar: string;
    header2_en: string;
    rows: Ch4ComparisonRow[];
  };
  multiComparison?: Ch4MultiComparisonTable;
  analogy_ar: string;
  analogy_en: string;
  memoryHook_ar: string;
  memoryHook_en: string;
  ifAsked_ar: string;
  ifAsked_en: string;
  examTraps_ar?: string[];
  examTraps_en?: string[];
  visualImage?: {
    src: string;
    caption_ar: string;
    caption_en: string;
  };
  interactiveLabId?: InteractiveLabId;
  goldenRule_ar: string;
  goldenRule_en: string;
  checkQuestion_ar: string;
  checkQuestion_en: string;
  checkAnswer_ar: string;
  checkAnswer_en: string;
}
