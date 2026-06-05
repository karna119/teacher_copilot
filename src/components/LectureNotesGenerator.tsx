/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  FileText,
  Cpu,
  FileDown,
  Printer,
  BookOpen,
  HelpCircle,
  Award,
  CheckCircle,
  Lightbulb
} from "lucide-react";
import { Course, LectureNotesData } from "../types";
import { geminiFetch as fetch } from "../lib/clientGeminiProxy";

interface LectureNotesGeneratorProps {
  courses: Course[];
  onAddNotes: (notes: LectureNotesData) => void;
  savedNotes: LectureNotesData[];
}

export default function LectureNotesGenerator({
  courses,
  onAddNotes,
  savedNotes
}: LectureNotesGeneratorProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || "");
  const [unitName, setUnitName] = useState("Unit II: Propositional Syntax and Logic Bounds");
  const [topic, setTopic] = useState("A* Search Optimality & Dynamic Heuristics");
  const [studentLevel, setStudentLevel] = useState("Undergraduate");
  const [difficultyLevel, setDifficultyLevel] = useState("Intermediate");
  const [isGenerating, setIsGenerating] = useState(false);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  // Retrieve existing notes
  const existingNotes = savedNotes.find(
    (n) => n.courseId === selectedCourseId && n.topic.toLowerCase() === topic.toLowerCase()
  );
  const [notes, setNotes] = useState<LectureNotesData | null>(existingNotes || null);

  const handleGenerate = async () => {
    if (!selectedCourse) return;
    setIsGenerating(true);
    setNotes(null);

    const blockData = {
      subject: selectedCourse.name,
      unit: unitName,
      topic,
      studentLevel,
      difficultyLevel
    };

    try {
      const response = await fetch("/api/generate/lecture-notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blockData })
      });
      const data = await response.json();
      if (data.success) {
        setNotes(data.data);
        onAddNotes(data.data);
      } else {
        alert("Lecture Notes Error: " + data.error);
      }
    } catch (e) {
      console.error(e);
      alert("Error contacting the notes API.");
    } finally {
      setIsGenerating(false);
    }
  };

  const currentNotes = existingNotes || notes;

  const exportMarkdownFile = () => {
    if (!currentNotes) return;
    const block = `# LECTURE NOTES SUMMARY: ${currentNotes.topic}
Subject: ${currentNotes.subjectName} | ${currentNotes.unitName}
Difficulty Level: ${difficultyLevel} | Target: ${studentLevel}

## Core Lecture Content
${currentNotes.notes}

## Key Definitions
${currentNotes.definitions.map((d) => `* **${d.term}**: ${d.definition}`).join("\n")}

## Illustrative Examples
${currentNotes.examples.map((e, idx) => `${idx + 1}. ${e}`).join("\n")}

## Deep Dive Case Studies
${currentNotes.caseStudies.map((cs) => `> ${cs}`).join("\n\n")}

## Dynamic FAQs
${currentNotes.faqs.map((f) => `### Q: ${f.question}\nA: ${f.answer}`).join("\n\n")}

## Practice Questions
${currentNotes.practiceQuestions.map((q, idx) => `${idx + 1}. ${q}`).join("\n")}`;

    const blob = new Blob([block], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `LectureNotes_${topic.replace(/\s+/g, "_")}.md`;
    link.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto p-2">
      {/* Parameters layout sidebar */}
      <div className="lg:col-span-2 space-y-6 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm self-start">
        <div className="border-b pb-3 flex items-center gap-2">
          <FileText className="h-5 w-5 text-indigo-650" />
          <h3 className="font-sans font-extrabold text-sm text-slate-800">Lecture Materials parameters</h3>
        </div>

        <div className="space-y-4 text-xs font-sans">
          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Course Reference Context</label>
            <select
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(e.target.value)}
              className="w-full bg-slate-50 border p-2 text-slate-700 font-bold rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code} - {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Unit Identifier</label>
            <input
              type="text"
              value={unitName}
              onChange={(e) => setUnitName(e.target.value)}
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-855"
            />
          </div>

          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Lecture Topic Name</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-855"
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Audience Tier</label>
              <select
                value={studentLevel}
                onChange={(e) => setStudentLevel(e.target.value)}
                className="w-full bg-slate-50 border p-2 rounded-lg text-slate-700 font-bold focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Associate Level">Associate / Junior Diploma</option>
                <option value="Undergraduate">Undergraduate B.Tech/B.A</option>
                <option value="Postgraduate MBA/M.S">Postgraduate MBA/M.S</option>
                <option value="Professional Practice">Professional / Doctoral</option>
              </select>
            </div>
            <div>
              <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Difficulty Setting</label>
              <select
                value={difficultyLevel}
                onChange={(e) => setDifficultyLevel(e.target.value)}
                className="w-full bg-slate-50 border p-2 rounded-lg text-slate-750 font-bold focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Beginner">Beginner Overview</option>
                <option value="Intermediate">Intermediate Advanced</option>
                <option value="Advanced / High Rigor">Advanced (Mathematical Rigor)</option>
              </select>
            </div>
          </div>
        </div>

        <button
          id="btn-ai-generate-notes"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm py-2 px-4 rounded-xl flex items-center justify-center gap-2 transform active:scale-95 transition-all outline-none"
        >
          <Cpu className="h-4.5 w-4.5 animate-pulse" />
          <span>{isGenerating ? "Compiling Lecture summaries..." : "Generate Handout/Notes"}</span>
        </button>
      </div>

      {/* Structured Lecture Notes render Canvas */}
      <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-h-[500px] flex flex-col justify-between">
        {isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-4 py-20">
            <FileText className="h-12 w-12 text-indigo-550 animate-bounce" />
            <div className="space-y-1 text-center">
              <span className="text-sm font-bold text-slate-800 block">AI Formulating Academic Materials...</span>
              <p className="text-xs text-slate-450 max-w-sm">
                Parsing LaTeX equation representations, formulating real-world telemetry case logs, and drafting Practice questions.
              </p>
            </div>
          </div>
        ) : !currentNotes ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <Award className="h-10 w-10 text-slate-350" />
            <div className="space-y-0.5">
              <span className="text-sm font-sans font-bold text-slate-700 block">Lecture Summary Canvas</span>
              <p className="text-xs text-slate-450 max-w-xs leading-normal">
                Determine your topic boundaries, assign cognitive difficulty levels, and trigger Generative drafting above.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="border-b pb-4 flex items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[9px] font-bold text-violet-650 bg-violet-50 px-2 py-0.5 rounded border border-violet-200 uppercase">
                  Classroom Guide Notes
                </span>
                <h4 className="font-sans font-bold text-base text-slate-900 mt-1">{currentNotes.topic}</h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  id="notes-export-md-btn"
                  onClick={exportMarkdownFile}
                  className="p-2 border border-slate-200 rounded-lg text-slate-650 hover:bg-slate-50 transition-colors"
                  title="Export Notes as Markdown (.md)"
                >
                  <FileDown className="h-4.5 w-4.5" />
                </button>
                <button
                  id="notes-print-btn"
                  onClick={() => window.print()}
                  className="p-2 border border-slate-200 rounded-lg text-slate-650 hover:bg-slate-50 transition-colors"
                  title="Print notes layout"
                >
                  <Printer className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Content body layout */}
            <div className="space-y-5 leading-relaxed text-xs text-slate-750 max-h-[500px] overflow-y-auto pr-2">
              <div className="prose prose-slate prose-sm max-w-none bg-slate-50/50 p-4 rounded-xl border border-slate-150/70">
                <div className="font-medium whitespace-pre-wrap leading-relaxed">
                  {currentNotes.notes}
                </div>
              </div>

              {/* Definitions section */}
              <div className="space-y-2 border-t pt-3">
                <span className="font-bold text-slate-900 text-[10px] uppercase block tracking-wider">
                  Academic Dictionary definitions
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentNotes.definitions.map((def, idx) => (
                    <div key={idx} className="p-3 border border-slate-150 rounded-xl space-y-1 bg-white">
                      <strong className="text-slate-800 text-[11px] font-sans block font-semibold">{def.term}</strong>
                      <p className="text-slate-550 pl-2 border-l border-indigo-200">{def.definition}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Case Studies section */}
              {currentNotes.caseStudies && currentNotes.caseStudies.length > 0 && (
                <div className="bg-amber-50/40 border border-amber-100 p-4 rounded-xl space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-800 font-bold uppercase text-[10px] tracking-wider">
                    <Lightbulb className="h-3.5 w-3.5" />
                    <span>Real-world Case Studies</span>
                  </div>
                  <p className="italic text-slate-700 leading-normal">
                    {currentNotes.caseStudies[0]}
                  </p>
                </div>
              )}

              {/* Core FAQ section */}
              <div className="space-y-2 border-t pt-3">
                <span className="font-bold text-slate-900 text-[10px] uppercase block tracking-wider">
                  Socratic Student FAQs
                </span>
                <div className="space-y-3.5">
                  {currentNotes.faqs.slice(0, 3).map((faq, idx) => (
                    <div key={idx} className="space-y-1 pl-2 border-l-2 border-indigo-650/40">
                      <span className="font-bold text-slate-850">Q: {faq.question}</span>
                      <p className="text-slate-550 italic">A: {faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Practice Questions */}
              {currentNotes.practiceQuestions && (
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="font-bold text-slate-850 uppercase text-[10px]">
                    Homework Practice Questions
                  </span>
                  <ul className="list-decimal pl-4 space-y-1 text-slate-650">
                    {currentNotes.practiceQuestions.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
