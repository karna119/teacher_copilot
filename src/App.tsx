/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import DashboardView from "./components/DashboardView";
import CourseWorkspace from "./components/CourseWorkspace";
import SyllabusGenerator from "./components/SyllabusGenerator";
import LessonPlanGenerator from "./components/LessonPlanGenerator";
import LectureNotesGenerator from "./components/LectureNotesGenerator";
import HandoutGenerator from "./components/HandoutGenerator";
import QuestionPaperGenerator from "./components/QuestionPaperGenerator";
import QuestionBankGenerator from "./components/QuestionBankGenerator";
import QuizGenerator from "./components/QuizGenerator";
import RubricsGenerator from "./components/RubricsGenerator";
import AIChatAssistant from "./components/AIChatAssistant";
import ByteXLLogo from "./components/ByteXLLogo";


import {
  Course,
  SyllabusData,
  LessonPlanData,
  LectureNotesData,
  HandoutData,
  QuestionPaperData,
  QuestionBankItem,
  QuizData,
  RubricData,
  ProgramOutcomeMapping
} from "./types";

import {
  MOCK_COURSES,
  MOCK_SYLLABI,
  MOCK_LESSON_PLANS,
  MOCK_LECTURE_NOTES,
  MOCK_HANDOUTS,
  MOCK_QUESTION_PAPERS,
  MOCK_QUESTION_BANK,
  MOCK_QUIZZES,
  MOCK_RUBRICS
} from "./data/mockTemplates";

import { GraduationCap, Sparkles } from "lucide-react";

export default function App() {
  const [activeView, setActiveView] = useState("dashboard");



  // Global Academic States
  const [courses, setCourses] = useState<Course[]>(MOCK_COURSES);
  const [syllabi, setSyllabi] = useState<SyllabusData[]>(MOCK_SYLLABI);
  const [plans, setPlans] = useState<LessonPlanData[]>(MOCK_LESSON_PLANS);
  const [notes, setNotes] = useState<LectureNotesData[]>(MOCK_LECTURE_NOTES);
  const [handouts, setHandouts] = useState<HandoutData[]>(MOCK_HANDOUTS);
  const [papers, setPapers] = useState<QuestionPaperData[]>(MOCK_QUESTION_PAPERS);
  const [questions, setQuestions] = useState<QuestionBankItem[]>(MOCK_QUESTION_BANK);
  const [quizzes, setQuizzes] = useState<QuizData[]>(MOCK_QUIZZES);
  const [rubrics, setRubrics] = useState<RubricData[]>(MOCK_RUBRICS);
  const [outcomeMappings, setOutcomeMappings] = useState<ProgramOutcomeMapping[]>([]);

  const handleAddCourse = (newCourse: Course) => {
    setCourses((prev) => [...prev, newCourse]);
  };

  const handleDeleteCourse = (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const handleUpsertMapping = (mapping: ProgramOutcomeMapping) => {
    setOutcomeMappings((prev) => {
      const filtered = prev.filter((m) => m.courseId !== mapping.courseId || m.courseOutcomeNo !== mapping.courseOutcomeNo);
      return [...filtered, mapping];
    });
  };

  const handleAddSyllabus = (syll: SyllabusData) => {
    setSyllabi((prev) => {
      const filtered = prev.filter((s) => s.courseId !== syll.courseId);
      return [...filtered, syll];
    });
  };

  const handleAddPlan = (planItem: LessonPlanData) => {
    setPlans((prev) => {
      const filtered = prev.filter((p) => p.courseId !== planItem.courseId || p.unitName !== planItem.unitName);
      return [...filtered, planItem];
    });
  };

  const handleAddNotes = (noteItem: LectureNotesData) => {
    setNotes((prev) => [...prev, noteItem]);
  };

  const handleAddHandout = (hand: HandoutData) => {
    setHandouts((prev) => [...prev, hand]);
  };

  const handleAddPaper = (pap: QuestionPaperData) => {
    setPapers((prev) => [...prev, pap]);
  };

  const handleAddQuestions = (newQues: QuestionBankItem[]) => {
    setQuestions((prev) => [...prev, ...newQues]);
  };

  const handleAddQuiz = (qz: QuizData) => {
    setQuizzes((prev) => [...prev, qz]);
  };

  const handleAddRubric = (rub: RubricData) => {
    setRubrics((prev) => {
      const filtered = prev.filter((r) => r.courseId !== rub.courseId || r.taskTitle !== rub.taskTitle);
      return [...filtered, rub];
    });
  };

  const renderActiveView = () => {
    switch (activeView) {
      case "dashboard":
        return (
          <DashboardView
            courses={courses}
            syllabi={syllabi}
            plans={plans}
            notes={notes}
            papers={papers}
            quizzes={quizzes}
            onNavigate={setActiveView}
            role="faculty"
          />
        );
      case "workspace":
        return (
          <CourseWorkspace
            courses={courses}
            onAddCourse={handleAddCourse}
            onDeleteCourse={handleDeleteCourse}
            mappings={outcomeMappings}
            onUpsertMapping={handleUpsertMapping}
          />
        );
      case "syllabus":
        return (
          <SyllabusGenerator
            courses={courses}
            onAddSyllabus={handleAddSyllabus}
            savedSyllabi={syllabi}
          />
        );
      case "lesson-plan":
        return (
          <LessonPlanGenerator
            courses={courses}
            onAddPlan={handleAddPlan}
            savedPlans={plans}
          />
        );
      case "lecture-notes":
        return (
          <LectureNotesGenerator
            courses={courses}
            onAddNotes={handleAddNotes}
            savedNotes={notes}
          />
        );
      case "handout":
        return (
          <HandoutGenerator
            courses={courses}
            onAddHandout={handleAddHandout}
            savedHandouts={handouts}
          />
        );
      case "question-paper":
        return (
          <QuestionPaperGenerator
            courses={courses}
            onAddPaper={handleAddPaper}
            savedPapers={papers}
          />
        );
      case "question-bank":
        return (
          <QuestionBankGenerator
            courses={courses}
            onAddQuestions={handleAddQuestions}
            savedQuestions={questions}
          />
        );
      case "online-quiz":
        return (
          <QuizGenerator
            courses={courses}
            onAddQuiz={handleAddQuiz}
            savedQuizes={quizzes}
          />
        );
      case "rubrics":
        return (
          <RubricsGenerator
            courses={courses}
            onAddRubric={handleAddRubric}
            savedRubrics={rubrics}
          />
        );
      case "chat":
        return <AIChatAssistant />;
      default:
        return <div className="text-xs text-slate-400 p-8">Section currently under formulation.</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex" id="applet-viewport-root">
      {/* Sidebar navigation context */}
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0" id="applet-primary-panel">
        {/* Main Header navigation */}
        <header className="bg-white border-b border-slate-200 px-6 py-4.5 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-2.5">
            <div className="bg-indigo-600 p-1.5 rounded-xl border border-indigo-500 shadow-sm">
              <GraduationCap className="h-5.5 w-5.5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <h1 className="font-sans font-extrabold text-sm tracking-tight text-slate-900 leading-none">EduGenie AI</h1>
                  <span className="text-[10px] text-slate-400 font-bold font-mono">by</span>
                  <ByteXLLogo size="sm" />
                </div>
                <span className="font-mono text-[9px] font-bold text-indigo-650 bg-indigo-50 px-1.5 py-0.5 rounded-full uppercase border border-indigo-150">SaaS v1.0</span>
              </div>
              <p className="text-[10px] text-slate-450 mt-1 font-medium select-none">University Curricular Automation System</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-xl">
              <Sparkles className="h-3.5 w-3.5 text-indigo-500 animate-pulse" />
              <span className="text-[11px] font-bold text-indigo-700">AI Powered</span>
            </div>
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center font-extrabold text-xs shadow-sm">
              FC
            </div>
          </div>
        </header>

        {/* Dynamic content sandbox */}
        <div className="flex-1 p-6 overflow-y-auto">
          {renderActiveView()}
        </div>
      </div>


    </div>
  );
}
