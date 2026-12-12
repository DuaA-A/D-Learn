// ============================================================
// Chapter 4: Web and Media Design — Shared Real Quiz Types
// ============================================================

import type { Ch4LessonId } from './ch4_review_types';
export type { Ch4LessonId };

export interface Ch4QuizMcq {
  id: string;
  type: 'MCQ';
  lesson: Ch4LessonId;
  difficulty: 'MEDIUM' | 'HARD';
  lessonName_ar: string;
  lessonName_en: string;
  question_ar: string;
  question_en: string;
  option_a_ar: string;
  option_a_en: string;
  option_b_ar: string;
  option_b_en: string;
  option_c_ar: string;
  option_c_en: string;
  option_d_ar: string;
  option_d_en: string;
  correct_option: 'A' | 'B' | 'C' | 'D';
  explanation_ar: string;
  explanation_en: string;
}

export interface Ch4QuizWritten {
  id: string;
  type: 'WRITTEN';
  lesson: Ch4LessonId;
  difficulty: 'MEDIUM' | 'HARD';
  lessonName_ar: string;
  lessonName_en: string;
  question_ar: string;
  question_en: string;
  ideal_answer_ar: string;
  ideal_answer_en: string;
  grading_criteria_ar: string[];
  grading_criteria_en: string[];
  marks: number;
}

export type Ch4QuizQuestion = Ch4QuizMcq | Ch4QuizWritten;
