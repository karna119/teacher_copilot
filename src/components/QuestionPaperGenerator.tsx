/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  PenTool,
  Cpu,
  FileDown,
  Printer,
  Sparkles,
  ClipboardList,
  Eye,
  EyeOff
} from "lucide-react";
import { Course, QuestionPaperData } from "../types";
import { geminiFetch as fetch } from "../lib/clientGeminiProxy";

interface QuestionPaperGeneratorProps {
  courses: Course[];
  onAddPaper: (paper: QuestionPaperData) => void;
  savedPapers: QuestionPaperData[];
}

export default function QuestionPaperGenerator({
  courses,
  onAddPaper,
  savedPapers
}: QuestionPaperGeneratorProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || "");
  const [unitCoverage, setUnitCoverage] = useState("Unit I and Unit II fully");
  const [bloomTarget, setBloomTarget] = useState("Apply & Analyze Level (L3-L4)");
  const [easyPct, setEasyPct] = useState(30);
  const [mediumPct, setMediumPct] = useState(50);
  const [hardPct, setHardPct] = useState(20);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAnswerKeys, setShowAnswerKeys] = useState(false);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  // Retrieve existing papers
  const existingPaper = savedPapers.find(
    (p) => p.courseId === selectedCourseId && p.easyPercentage === easyPct
  );
  const [paper, setPaper] = useState<QuestionPaperData | null>(existingPaper || null);

  const handleGenerate = async () => {
    if (!selectedCourse) return;
    setIsGenerating(true);
    setPaper(null);

    const blockData = {
      courseName: `${selectedCourse.code}: ${selectedCourse.name} (${selectedCourse.program})`,
      unitCoverage,
      bloomLevel: bloomTarget,
      easyPct,
      mediumPct,
      hardPct
    };

    try {
      const response = await fetch("/api/generate/question-paper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blockData })
      });
      const data = await response.json();
      if (data.success) {
        setPaper(data.data);
        onAddPaper(data.data);
      } else {
        alert("Question Paper designer error: " + data.error);
      }
    } catch (e) {
      console.error(e);
      alert("Error contacting structural exams service API.");
    } finally {
      setIsGenerating(false);
    }
  };

  const currentPaper = existingPaper || paper;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto p-2">
      {/* Parameter Selection panel */}
      <div className="lg:col-span-2 space-y-6 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm self-start">
        <div className="border-b pb-3 flex items-center gap-2">
          <PenTool className="h-5 w-5 text-indigo-650" />
          <h3 className="font-sans font-extrabold text-sm text-slate-800">Exam Blueprint specifications</h3>
        </div>

        <div className="space-y-4 text-xs font-sans">
          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Select Course Context</label>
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
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Target Units coverage</label>
            <input
              type="text"
              value={unitCoverage}
              onChange={(e) => setUnitCoverage(e.target.value)}
              placeholder="e.g. Unit I and II comprehensive, Unit III intro"
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-855"
            />
          </div>

          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Target Bloom Cognitive Levels</label>
            <input
              type="text"
              value={bloomTarget}
              onChange={(e) => setBloomTarget(e.target.value)}
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-855"
            />
          </div>

          <div className="space-y-2 bg-slate-50 p-3 rounded-lg border border-slate-150">
            <span className="font-bold text-[10px] text-slate-500 uppercase tracking-widest block mb-2">
              Difficulty Distribution Weightages
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="text-slate-450 text-[10px] uppercase font-bold block mb-1 font-mono">Easy %</label>
                <input
                  type="number"
                  value={easyPct}
                  onChange={(e) => setEasyPct(Number(e.target.value) || 0)}
                  className="w-full bg-white border p-1 rounded font-mono text-center font-bold text-slate-750"
                />
              </div>
              <div>
                <label className="text-slate-455 text-[10px] uppercase font-bold block mb-1 font-mono">Medium %</label>
                <input
                  type="number"
                  value={mediumPct}
                  onChange={(e) => setMediumPct(Number(e.target.value) || 0)}
                  className="w-full bg-white border p-1 rounded font-mono text-center font-bold text-slate-755"
                />
              </div>
              <div>
                <label className="text-slate-455 text-[10px] uppercase font-bold block mb-1 font-mono">Hard %</label>
                <input
                  type="number"
                  value={hardPct}
                  onChange={(e) => setHardPct(Number(e.target.value) || 0)}
                  className="w-full bg-white border p-1 rounded font-mono text-center font-bold text-slate-755"
                />
              </div>
            </div>
            {easyPct + mediumPct + hardPct !== 100 && (
              <p className="text-[10px] text-amber-600 font-bold animate-pulse mt-1">
                Warning: Current sum is {easyPct + mediumPct + hardPct}%. Accumulate to 100% for optimum consistency.
              </p>
            )}
          </div>
        </div>

        <button
          id="btn-ai-generate-paper"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm py-2 px-4 rounded-xl flex items-center justify-center gap-2 transform active:scale-95 transition-all outline-none"
        >
          <Cpu className="h-4.5 w-4.5 animate-pulse" />
          <span>{isGenerating ? "Formatting Exam sheets..." : "Generate Question Paper"}</span>
        </button>
      </div>

      {/* Styled Question Paper rendering area */}
      <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-h-[500px] flex flex-col justify-between">
        {isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-4 py-20">
            <PenTool className="h-12 w-12 text-indigo-550 animate-bounce" />
            <div className="space-y-1 text-center">
              <span className="text-sm font-bold text-slate-800 block">AI Formulating Test Blueprints...</span>
              <p className="text-xs text-slate-450 max-w-sm">
                Assembling short vs long analytical cases, writing marking evaluation sheets, and anchoring Course Outcomes.
              </p>
            </div>
          </div>
        ) : !currentPaper ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <ClipboardList className="h-10 w-10 text-slate-350" />
            <div className="space-y-0.5">
              <span className="text-sm font-sans font-bold text-slate-700 block">Exam Blueprint Canvas Open</span>
              <p className="text-xs text-slate-450 max-w-xs leading-normal">
                Determine your target syllabus coverage, adjust your cognitive thresholds, and launch generative drafting on the left.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="border-b pb-4 flex items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[9px] font-bold text-red-650 bg-red-50 px-2 py-0.5 rounded border border-red-200 uppercase">
                  {currentPaper.term || "Term Examination"}
                </span>
                <h4 className="font-sans font-bold text-base text-slate-900 mt-1">{selectedCourse.name}</h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  id="paper-toggle-answers-btn"
                  onClick={() => setShowAnswerKeys(!showAnswerKeys)}
                  className="p-2 border border-slate-200 rounded-lg text-slate-650 hover:bg-slate-50 transition-colors text-xs font-semibold flex items-center gap-1.5"
                >
                  {showAnswerKeys ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  <span>{showAnswerKeys ? "Hide keys" : "Show solutions"}</span>
                </button>
                <button
                  id="paper-print-btn"
                  onClick={() => window.print()}
                  className="p-2 border border-slate-200 rounded-lg text-slate-650 hover:bg-slate-50 transition-colors"
                  title="Print paper structure"
                >
                  <Printer className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Timetable/Document content sheet */}
            <div className="space-y-6 text-xs text-slate-750 leading-relaxed max-h-[500px] overflow-y-auto pr-2">
              {/* Question Paper Header Board */}
              <div className="border border-slate-150 p-4 rounded-xl space-y-2 text-center bg-slate-50/50">
                <h5 className="font-sans font-extrabold text-sm text-slate-900">ACADEMIC REGISTRY EXAMINATIONS GATEWAY</h5>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-left font-mono text-[10px] mt-1.5 pt-1.5 border-t border-dashed border-slate-250">
                  <div>CODE: <strong>{selectedCourse.code}</strong></div>
                  <div>MARKS: <strong>{currentPaper.totalMarks} Marks</strong></div>
                  <div>TIME: <strong>{currentPaper.durationMinutes} Minutes</strong></div>
                  <div>YEAR: <strong>{currentPaper.academicYear}</strong></div>
                </div>
              </div>

              {/* Instructions summary */}
              <div className="p-3.5 bg-amber-50/30 border border-amber-100 rounded-xl space-y-1">
                <span className="font-bold text-amber-800 text-[10px] uppercase tracking-wider block">Standard Instructions</span>
                <p className="text-slate-650">
                  Read all parameters before attempting. Write step-by-step logic proofs and equations in LaTeX standard format where details are required.
                </p>
              </div>

              {/* Sections rendering loop */}
              <div className="space-y-6">
                {currentPaper.sections.map((section, idx) => (
                  <div key={idx} className="space-y-3">
                    <div className="border-b pb-1">
                      <h5 className="font-sans font-extrabold text-indigo-750 font-bold uppercase tracking-wide">
                        {section.sectionName}
                      </h5>
                      <span className="text-slate-450 italic text-[10px]">{section.description}</span>
                    </div>

                    <div className="space-y-4">
                      {section.questions.map((q) => (
                        <div key={q.number} className="space-y-2 group">
                          <div className="flex items-start justify-between gap-4 font-sans text-xs">
                            <div className="space-y-1">
                              <span className="font-bold text-slate-900 block leading-relaxed pr-2">
                                Q.{q.number} &nbsp; {q.text}
                              </span>
                              <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                                <span className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                                  Bloom: {q.bloomLevel}
                                </span>
                                <span className="bg-indigo-50/55 text-indigo-500 px-1.5 py-0.5 rounded border border-indigo-100">
                                  Outcome: {q.coMapping}
                                </span>
                              </div>
                            </div>
                            <span className="font-bold font-mono text-slate-900 bg-slate-100/70 p-1.5 rounded shrink-0">
                              [{q.marks} Marks]
                            </span>
                          </div>

                          {/* Show answers if toggled on */}
                          {showAnswerKeys && (
                            <div className="mt-2 bg-emerald-50/50 border border-emerald-150 p-3 rounded-lg text-[11px] leading-relaxed select-none">
                              <span className="font-bold text-emerald-800 block text-[9px] uppercase tracking-wider mb-1">
                                Grading Key / Model Answer:
                              </span>
                              <p className="text-slate-705 italic whitespace-pre-line">{q.answerKey}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Marking scheme description */}
              {currentPaper.markingScheme && (
                <div className="border-t pt-4 space-y-1 bg-slate-50 p-4 rounded-xl">
                  <span className="font-bold text-slate-850 uppercase text-[10px]">
                    Integrated Evaluation & Marking Scheme
                  </span>
                  <div className="text-slate-550 leading-normal text-xs whitespace-pre-wrap font-sans">
                    {currentPaper.markingScheme}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
