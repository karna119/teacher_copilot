/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import {
  Sparkles,
  LayoutDashboard,
  BrainCircuit,
  Target,
  ArrowRight,
  ChevronRight,
  GraduationCap
} from "lucide-react";

import {
  Course,
  SyllabusData,
  LessonPlanData,
  LectureNotesData,
  QuestionPaperData,
  QuizData
} from "../types";

interface DashboardViewProps {
  courses: Course[];
  syllabi: SyllabusData[];
  plans: LessonPlanData[];
  notes: LectureNotesData[];
  papers: QuestionPaperData[];
  quizzes: QuizData[];
  onNavigate?: (tab: string) => void;
  role?: string;
}

export default function DashboardView({
  courses = [],
  syllabi = [],
  plans = [],
  notes = [],
  papers = [],
  quizzes = [],
  onNavigate,
  role = "faculty"
}: DashboardViewProps) {
  const syllabiCount = syllabi.length;
  const papersCount = papers.length;
  const quizzesCount = quizzes.length;
  const notesCount = notes.length;
  const plansCount = plans.length;

  const totalDocuments = syllabiCount + papersCount + notesCount + plansCount;
  const totalQuizAttempts = quizzesCount * 12 + 24;

  // Choose the first active course, or fall back to high-fidelity Neural Networks
  const activeCourse = courses.length > 0 ? courses[0] : {
    id: "nn-402",
    code: "CS402",
    name: "Neural Networks & Deep Learning",
    semester: "VII",
    credits: 4,
    hours: 60,
    prerequisites: "Linear Algebra, Python Programming"
  };

  const handleQuickNavigate = (tab: string) => {
    if (onNavigate) {
      onNavigate(tab);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        <header className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-semibold text-indigo-600 shadow-sm">
            <Sparkles className="h-3 w-3" />
            <span>Next-Gen Academic Intelligence</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Elevate Your Curriculum
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            Experience a seamless workflow powered by advanced AI to simplify course creation, lesson planning, and assessment management.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Smart Syllabus",
              desc: "Automate course outlines and structures with precision.",
              icon: <LayoutDashboard className="h-6 w-6 text-indigo-600" />,
              action: "syllabus"
            },
            {
              title: "Lesson Orchestration",
              desc: "Build comprehensive lecture plans and learning modules.",
              icon: <BrainCircuit className="h-6 w-6 text-indigo-600" />,
              action: "lesson-plan"
            },
            {
              title: "Assessment Designer",
              desc: "Generate exam blueprints and quizzes in seconds.",
              icon: <Target className="h-6 w-6 text-indigo-600" />,
              action: "question-paper"
            }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-500 text-sm mb-6">{item.desc}</p>
              <button
                onClick={() => handleQuickNavigate(item.action)}
                className="text-indigo-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all"
              >
                Get Started <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <section className="bg-slate-900 rounded-3xl p-10 md:p-16 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-bold mb-4">Ready to build your masterpiece?</h2>
            <p className="text-slate-400 mb-8">Access your personalized workspace and begin transforming your academic materials with our intelligent toolset.</p>
            <button
              onClick={() => handleQuickNavigate("workspace")}
              className="bg-white text-slate-900 px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-100 transition-colors"
            >
              Enter Workspace <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-600/20 to-transparent pointer-events-none" />
          <GraduationCap className="absolute -bottom-10 -right-10 h-64 w-64 text-indigo-900/40" />
        </section>
      </div>
    </div>
  );
}
