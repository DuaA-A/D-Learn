// ============================================================
// Chapter 4: Web and Media Design — Shared Practice Bank Types
// ============================================================

import type { Ch4LessonId } from './ch4_review_types';

export interface Ch4PracticeQuestion {
  id: string;
  lesson: Ch4LessonId;
  type: 'MCQ' | 'TF' | 'MATCHING' | 'WRITTEN';
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  source_ar: string;
  source_en: string;
  question_ar: string;
  question_en: string;
  options_ar?: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  options_en?: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correct_option?: 'A' | 'B' | 'C' | 'D';
  ideal_answer_ar: string;
  ideal_answer_en: string;
  explanation_ar?: string;
  explanation_en?: string;
  keywords?: string[];
}
