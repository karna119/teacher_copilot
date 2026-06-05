/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = "faculty" | "admin" | "hod";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  institution: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  program: string;
  semester: string;
  credits: number;
  hours: number;
  type: "Core" | "Elective" | "Lab" | "Seminar";
  prerequisites: string;
  audience: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  bloomLevel: string; // e.g., "Apply", "Analyze", "Evaluate"
  createdAt: string;
}

export interface SyllabusUnit {
  title: string;
  topics: string[];
  learningOutcomes: string[];
}

export interface SyllabusData {
  courseId: string;
  courseDescription: string;
  courseObjectives: string[];
  courseOutcomes: string[];
  units: SyllabusUnit[];
  recommendedTools: string[];
  textbooks: string[];
  referenceBooks: string[];
  industryApplications: string[];
  bloomMapping: string; // Describe Bloom's Taxonomy mapping
  assessmentStrategy: string;
}

export interface SessionPlan {
  sessionNumber: number;
  topic: string;
  learningObjective: string;
  activities: string;
  aiTools: string;
  discussionQuestions: string[];
  assignments: string;
  assessmentMethods: string;
}

export interface LessonPlanData {
  courseId: string;
  unitName: string;
  teachingMethod: string;
  duration: string;
  sessions: SessionPlan[];
}

export interface LectureNotesData {
  courseId: string;
  subjectName: string;
  unitName: string;
  topic: string;
  notes: string; // Markdown formatted
  keyConcepts: string[];
  definitions: { term: string; definition: string }[];
  examples: string[];
  caseStudies: string[];
  summary: string;
  faqs: { question: string; answer: string }[];
  practiceQuestions: string[];
}

export interface HandoutData {
  courseId: string;
  topic: string;
  learningOutcomes: string[];
  summary: string;
  keyTerms: { term: string; explanation: string }[];
  formulaSheet?: string; // Markdown content if mathy
  activities: string[];
  reflectionQuestions: string[];
}

export interface QuestionPatternSection {
  name: string; // e.g., "Section A"
  count: number; // e.g., 10
  marksPerQuestion: number; // e.g., 2
  totalMarks: number;
  questionType: "MCQ" | "Short Answer" | "Long Answer" | "Case Study" | "Analytical";
}

export interface QuestionPaperData {
  courseId: string;
  academicYear: string;
  term: string; // Mid Term, End Semester, etc
  durationMinutes: number;
  totalMarks: number;
  easyPercentage: number;
  mediumPercentage: number;
  hardPercentage: number;
  sections: {
    sectionName: string;
    description: string;
    questions: {
      number: number;
      text: string;
      marks: number;
      bloomLevel: string;
      coMapping: string;
      answerKey: string;
    }[];
  }[];
  markingScheme: string; // Markdown overview
}

export interface QuestionBankItem {
  id: string;
  courseId: string;
  unit: string;
  difficulty: "Easy" | "Medium" | "Hard";
  bloomLevel: string;
  type: "MCQ" | "True/False" | "Fill in the Blank" | "Short Answer" | "Long Answer" | "Scenario-Based";
  question: string;
  options?: string[]; // for MCQs
  correctAnswer: string;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  type: "MCQ" | "Multiple Select" | "True/False" | "Matching" | "Fill in the Blank";
  text: string;
  options?: string[]; // MCQs & Matching options
  correctAnswer: string; // or comma separated, or JSON format
  explanation: string;
}

export interface QuizData {
  id: string;
  courseId: string;
  topic: string;
  durationMinutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  questions: QuizQuestion[];
}

export interface RubricRow {
  criteria: string;
  weightage: string; // e.g., "30%"
  excellent: string; // Criteria description for high score
  good: string;
  satisfactory: string;
  needsImprovement: string;
}

export interface RubricData {
  courseId: string;
  taskTitle: string; // e.g., "Term Project Report"
  totalMarks: number;
  rows: RubricRow[];
}

export interface ProgramOutcomeMapping {
  id: string;
  courseId: string;
  courseOutcomeNo: string; // e.g., "CO1"
  courseOutcomeText: string;
  poMapping: {
    poId: string; // PO1, PO2...
    level: 0 | 1 | 2 | 3; // 0 = No correlation, 1 = Low, 2 = Medium, 3 = High
    justification: string;
  }[];
}

export interface DepartmentReport {
  id: string;
  facultyName: string;
  courseName: string;
  moduleGenerated: string;
  status: "Pending Review" | "Approved" | "Revision Requested";
  reviewComments?: string;
  reviewedBy?: string;
  createdAt: string;
}

export interface GeneratedContentCache {
  id: string;
  type: "syllabus" | "lesson-plan" | "lecture-notes" | "handout" | "question-paper" | "question-bank" | "quiz" | "rubric" | "mapping";
  courseId: string;
  title: string;
  data: any;
  createdAt: string;
}
