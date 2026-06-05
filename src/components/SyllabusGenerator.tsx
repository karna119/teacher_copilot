/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Layers,
  Cpu,
  FileDown,
  Printer,
  BookOpen,
  Plus,
  Trash2,
  Sparkles,
  ClipboardList
} from "lucide-react";
import { Course, SyllabusData } from "../types";
import { geminiFetch as fetch } from "../lib/clientGeminiProxy";

interface SyllabusGeneratorProps {
  courses: Course[];
  onAddSyllabus: (syllabus: SyllabusData) => void;
  savedSyllabi: SyllabusData[];
}

export default function SyllabusGenerator({
  courses,
  onAddSyllabus,
  savedSyllabi
}: SyllabusGeneratorProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || "");
  const [numUnits, setNumUnits] = useState(3);
  const [teachingMethod, setTeachingMethod] = useState("Direct Lectures + Hands-on Lab Sessions");
  const [assessmentStrategy, setAssessmentStrategy] = useState("Continuous Internal Evaluation (40%) + End Term Exam (60%)");
  const [isGenerating, setIsGenerating] = useState(false);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  // Retrieve any existing syllabus created for this course
  const existingSyllabus = savedSyllabi.find((s) => s.courseId === selectedCourseId);
  const [syllabus, setSyllabus] = useState<SyllabusData | null>(existingSyllabus || null);

  const handleGenerate = async () => {
    if (!selectedCourse) return;
    setIsGenerating(true);
    setSyllabus(null);

    const blockData = {
      programName: selectedCourse.program,
      courseName: selectedCourse.name,
      courseCode: selectedCourse.code,
      semester: selectedCourse.semester,
      credits: selectedCourse.credits,
      lectureHours: selectedCourse.hours,
      courseType: selectedCourse.type,
      prerequisites: selectedCourse.prerequisites,
      targetAudience: selectedCourse.audience,
      bloomLevel: selectedCourse.bloomLevel,
      difficultyLevel: selectedCourse.difficulty,
      numUnits
    };

    try {
      const response = await fetch("/api/generate/syllabus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blockData })
      });
      const resJSON = await response.json();
      if (resJSON.success) {
        setSyllabus(resJSON.data);
        onAddSyllabus(resJSON.data);
      } else {
        alert("Syllabus Generation error: " + resJSON.error);
      }
    } catch (e: any) {
      console.error(e);
      alert("Network error generated Syllabus outlines.");
    } finally {
      setIsGenerating(false);
    }
  };

  const currentSyllabus = existingSyllabus || syllabus;

  const exportToTxt = () => {
    if (!currentSyllabus || !selectedCourse) return;
    let content = `UNIVERSITY ACCREDITATION SYLLABUS: ${selectedCourse.code} - ${selectedCourse.name}\n`;
    content += `=========================================================\n\n`;
    content += `DESCRIPTION:\n${currentSyllabus.courseDescription}\n\n`;
    content += `COURSE OBJECTIVES:\n`;
    currentSyllabus.courseObjectives.forEach((o, i) => {
      content += `${i + 1}. ${o}\n`;
    });
    content += `\nCOURSE OUTCOMES:\n`;
    currentSyllabus.courseOutcomes.forEach((co, i) => {
      content += `${co}\n`;
    });
    content += `\nUNITS LAYOUT:\n`;
    currentSyllabus.units.forEach((u, i) => {
      content += `Unit ${i + 1}: ${u.title}\n`;
      content += `Topics: ${u.topics.join(", ")}\n`;
      content += `Expected Outcomes: ${u.learningOutcomes.join(", ")}\n\n`;
    });
    content += `RECOMMENDED TEXTBOOKS:\n`;
    currentSyllabus.textbooks.forEach((b) => {
      content += `- ${b}\n`;
    });

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Syllabus_${selectedCourse.code}.txt`;
    link.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto p-2">
      {/* Parameter Inputs sidebar (width 2/5ths) */}
      <div className="lg:col-span-2 space-y-6 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm self-start">
        <div className="border-b pb-3 flex items-center gap-2">
          <Layers className="h-5 w-5 text-indigo-650" />
          <h3 className="font-sans font-extrabold text-sm text-slate-800">Syllabus Parameter Matrix</h3>
        </div>

        <div className="space-y-4 text-xs font-sans">
          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Select Context Course</label>
            <select
              value={selectedCourseId}
              onChange={(e) => {
                setSelectedCourseId(e.target.value);
                const ex = savedSyllabi.find((s) => s.courseId === e.target.value);
                setSyllabus(ex || null);
              }}
              className="w-full bg-slate-50 border p-2 text-slate-700 font-bold rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code} - {c.name}
                </option>
              ))}
            </select>
          </div>

          {selectedCourse && (
            <div className="bg-indigo-50/50 p-3 rounded-lg border border-indigo-100/50 space-y-2 text-slate-750">
              <span className="font-bold text-[10px] text-indigo-750 uppercase tracking-widest block">Implicit Parameters</span>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div><span className="text-slate-400 font-medium">Semester:</span> <span className="font-semibold">{selectedCourse.semester}</span></div>
                <div><span className="text-slate-400 font-medium">Credits:</span> <span className="font-semibold">{selectedCourse.credits}</span></div>
                <div><span className="text-slate-400 font-medium">Bloom level:</span> <span className="font-semibold text-indigo-600">{selectedCourse.bloomLevel}</span></div>
                <div><span className="text-slate-400 font-medium">Difficulty:</span> <span className="font-semibold">{selectedCourse.difficulty}</span></div>
              </div>
            </div>
          )}

          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Number of Units (1 to 10)</label>
            <input
              type="number"
              min={1}
              max={10}
              value={numUnits}
              onChange={(e) => setNumUnits(parseInt(e.target.value) || 3)}
              className="w-full bg-slate-50 border p-2 text-slate-850 font-bold rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Teaching Methodology Options</label>
            <input
              type="text"
              value={teachingMethod}
              onChange={(e) => setTeachingMethod(e.target.value)}
              className="w-full bg-slate-50 border p-2 text-slate-850 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Desired Assessment Strategy</label>
            <textarea
              value={assessmentStrategy}
              onChange={(e) => setAssessmentStrategy(e.target.value)}
              rows={2}
              className="w-full bg-slate-50 border p-2 text-slate-850 rounded-lg focus:ring-2 focus:ring-indigo-500 text-xs"
            />
          </div>
        </div>

        <button
          id="btn-ai-generate-syllabus"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm py-2 px-4 rounded-xl flex items-center justify-center gap-2 transform active:scale-95 transition-all outline-none"
        >
          <Cpu className="h-4.5 w-4.5 animate-pulse" />
          <span>{isGenerating ? "AI Generative Engine Active..." : "Generate Syllabus Outline"}</span>
        </button>
      </div>

      {/* Styled Syllabus document canvas (width 3/5ths) */}
      <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-h-[500px] flex flex-col justify-between">
        {isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-4 py-20">
            <div className="relative">
              <Layers className="h-12 w-12 text-indigo-550 animate-bounce" />
              <Sparkles className="h-5 w-5 text-indigo-600 absolute -top-1 -right-1 animate-ping" />
            </div>
            <div className="space-y-1 text-center">
              <span className="text-sm font-bold text-slate-800 block">AI Curating Curricular Matrix...</span>
              <p className="text-xs text-slate-450 max-w-sm leading-relaxed">
                Evaluating target Bloom taxonomy difficulty ratios, textbooks repositories, and drafting measurable Course Outcomes.
              </p>
            </div>
          </div>
        ) : !currentSyllabus ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <ClipboardList className="h-10 w-10 text-slate-350" />
            <div className="space-y-0.5">
              <span className="text-sm font-sans font-bold text-slate-700 block">Aegis Canvas Ready</span>
              <p className="text-xs text-slate-450 max-w-xs leading-normal">
                Select your context course parameters on the left and trigger generative modeling to outline the syllabus document.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header controls */}
            <div className="border-b pb-4 flex items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] font-bold text-indigo-650 bg-indigo-55/60 px-2 py-0.5 rounded uppercase border border-indigo-150">
                  {selectedCourse.code} Standard
                </span>
                <h4 className="font-sans font-bold text-base text-slate-900 mt-1">{selectedCourse.name}</h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  id="syllabus-export-txt-btn"
                  onClick={exportToTxt}
                  className="p-2 border border-slate-200 rounded-lg text-slate-650 hover:bg-slate-50 transition-colors"
                  title="Export to text document"
                >
                  <FileDown className="h-4.5 w-4.5" />
                </button>
                <button
                  id="syllabus-print-btn"
                  onClick={handlePrint}
                  className="p-2 border border-slate-200 rounded-lg text-slate-650 hover:bg-slate-50 transition-colors"
                  title="Print outline syllabus"
                >
                  <Printer className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Document Content */}
            <div id="printable-syllabus-sheet" className="space-y-6 text-xs text-slate-800 leading-relaxed max-h-[500px] overflow-y-auto pr-2">
              <div className="space-y-2">
                <h5 className="font-sans font-bold text-slate-900 border-l-2 border-indigo-600 pl-2 uppercase tracking-wide text-[10px]">
                  Course Description & Core Premise
                </h5>
                <p className="text-slate-650 italic leading-relaxed">{currentSyllabus.courseDescription}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <h5 className="font-sans font-bold text-slate-900 uppercase text-[10px]">Course objectives (Auditing Metrics)</h5>
                  <ul className="list-disc pl-4 space-y-1 text-slate-650">
                    {currentSyllabus.courseObjectives.slice(0, 4).map((obj, i) => (
                      <li key={i}>{obj}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1.5">
                  <h5 className="font-sans font-bold text-slate-900 uppercase text-[10px]">Aegis Course Outcomes (COs)</h5>
                  <ul className="list-disc pl-4 space-y-1 text-slate-650">
                    {currentSyllabus.courseOutcomes.map((co, i) => (
                      <li key={i}>{co}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Units array */}
              <div className="space-y-3">
                <h5 className="font-sans font-bold text-slate-900 uppercase text-[10px] tracking-wide border-b pb-1">
                  Technical Core Syllabus Structure ({currentSyllabus.units.length} Modules)
                </h5>
                <div className="space-y-3">
                  {currentSyllabus.units.map((unit, idx) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-150 space-y-2">
                      <h6 className="font-sans font-bold text-slate-800 text-xs">
                        {unit.title}
                      </h6>
                      <div className="text-[11px] grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-650">
                        <div>
                          <strong className="text-slate-700">Lectures topics cover:</strong>
                          <p className="mt-0.5 leading-normal">{unit.topics.join(" • ")}</p>
                        </div>
                        <div>
                          <strong className="text-slate-700">Competency objectives:</strong>
                          <p className="mt-0.5 leading-normal">{unit.learningOutcomes.join(" • ")}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Extras indicators */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-4">
                <div className="space-y-1">
                  <span className="font-bold text-slate-900 text-[10px] uppercase">Recommended Textbooks</span>
                  <ul className="list-decimal pl-4 text-slate-650 space-y-0.5">
                    {currentSyllabus.textbooks.map((bk, i) => (
                      <li key={i}>{bk}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1">
                  <span className="font-bold text-slate-900 text-[10px] uppercase">Industry Applications Scope</span>
                  <ul className="list-disc pl-4 text-slate-650 space-y-0.5">
                    {currentSyllabus.industryApplications.slice(0, 3).map((app, i) => (
                      <li key={i}>{app}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-100 text-[11px]">
                <strong className="text-amber-800 uppercase text-[10px] block mb-1">Taxon Integration Alignment</strong>
                <p className="text-slate-705 italic leading-normal">
                  {currentSyllabus.bloomMapping}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
