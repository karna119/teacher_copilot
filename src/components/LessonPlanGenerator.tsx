/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Calendar,
  Cpu,
  FileDown,
  Printer,
  Sparkles,
  ClipboardList
} from "lucide-react";
import { Course, LessonPlanData } from "../types";
import { geminiFetch as fetch } from "../lib/clientGeminiProxy";

interface LessonPlanGeneratorProps {
  courses: Course[];
  onAddPlan: (plan: LessonPlanData) => void;
  savedPlans: LessonPlanData[];
}

export default function LessonPlanGenerator({
  courses,
  onAddPlan,
  savedPlans
}: LessonPlanGeneratorProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || "");
  const [unitName, setUnitName] = useState("Unit I: Foundational Concepts & Big-O Systems");
  const [numSessions, setNumSessions] = useState(3);
  const [sessionDuration, setSessionDuration] = useState(50);
  const [teachingMethod, setTeachingMethod] = useState("Interactive Lecture & Colab Demonstrations");
  const [isGenerating, setIsGenerating] = useState(false);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  // Load existing plans if present
  const existingPlan = savedPlans.find(
    (p) => p.courseId === selectedCourseId && p.unitName.split(":")[0] === unitName.split(":")[0]
  );
  const [plan, setPlan] = useState<LessonPlanData | null>(existingPlan || null);

  const handleGenerate = async () => {
    if (!selectedCourse) return;
    setIsGenerating(true);
    setPlan(null);

    const blockData = {
      courseName: `${selectedCourse.code}: ${selectedCourse.name}`,
      unitName,
      numSessions,
      sessionDuration,
      teachingMethod
    };

    try {
      const response = await fetch("/api/generate/lesson-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blockData })
      });
      const data = await response.json();
      if (data.success) {
        setPlan(data.data);
        onAddPlan(data.data);
      } else {
        alert("Lesson Plan generation error: " + data.error);
      }
    } catch (e) {
      console.error(e);
      alert("Error reaching Express API.");
    } finally {
      setIsGenerating(false);
    }
  };

  const currentPlan = existingPlan || plan;

  const exportPlanCSV = () => {
    if (!currentPlan) return;
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Session,Topic,Learning Objective,Aegis Teaching Activities,AI Tool Integration,Discussion Prompts,Assignments\n";

    currentPlan.sessions.forEach((s) => {
      const qText = s.discussionQuestions.join(" | ").replace(/"/g, '""');
      csvContent += `${s.sessionNumber},"${s.topic.replace(/"/g, '""')}","${s.learningObjective.replace(/"/g, '""')}","${s.activities.replace(/"/g, '""')}","${s.aiTools.replace(/"/g, '""')}","${qText}","${s.assignments.replace(/"/g, '""')}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.href = encodedUri;
    link.download = `LessonPlan_${selectedCourse?.code || "Unit"}.csv`;
    link.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto p-2">
      {/* Parameter Selection panel */}
      <div className="lg:col-span-2 space-y-6 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm self-start">
        <div className="border-b pb-3 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-indigo-650" />
          <h3 className="font-sans font-extrabold text-sm text-slate-800">Lesson Plan Parameters</h3>
        </div>

        <div className="space-y-4 text-xs font-sans">
          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Select Course Focus</label>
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
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Target Unit Name</label>
            <input
              type="text"
              value={unitName}
              onChange={(e) => setUnitName(e.target.value)}
              placeholder="e.g. Unit I: Adversarial agent game space"
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-850"
            />
          </div>

          <div className="grid grid-cols-2 gap-35">
            <div>
              <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Sessions Count</label>
              <input
                type="number"
                min={1}
                max={15}
                value={numSessions}
                onChange={(e) => setNumSessions(parseInt(e.target.value) || 3)}
                className="w-full bg-slate-50 border p-2 rounded-lg text-slate-850"
              />
            </div>
            <div>
              <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Duration (Mins)</label>
              <input
                type="number"
                value={sessionDuration}
                onChange={(e) => setSessionDuration(parseInt(e.target.value) || 50)}
                className="w-full bg-slate-50 border p-2 rounded-lg text-slate-850"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Core Teaching Methodology</label>
            <input
              type="text"
              value={teachingMethod}
              onChange={(e) => setTeachingMethod(e.target.value)}
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-850"
            />
          </div>
        </div>

        <button
          id="btn-ai-generate-lesson"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm py-2 px-4 rounded-xl flex items-center justify-center gap-2 transform active:scale-95 transition-all outline-none"
        >
          <Cpu className="h-4.5 w-4.5 animate-pulse" />
          <span>{isGenerating ? "Synthesizing Lessons Plans..." : "Generate Lesson Plan Table"}</span>
        </button>
      </div>

      {/* Structured plans render area */}
      <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-h-[500px] flex flex-col justify-between">
        {isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-4 py-20">
            <Calendar className="h-12 w-12 text-indigo-550 animate-bounce" />
            <div className="space-y-1 text-center">
              <span className="text-sm font-bold text-slate-800 block">AI Scheduling Instructor Guidelines...</span>
              <p className="text-xs text-slate-450 max-w-sm">
                Structuring active discussion queries, recommending practical open-source AI tools, and laying outcome matrices.
              </p>
            </div>
          </div>
        ) : !currentPlan ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <ClipboardList className="h-10 w-10 text-slate-350" />
            <div className="space-y-0.5">
              <span className="text-sm font-sans font-bold text-slate-700 block">Lesson Matrix Canvas Ready</span>
              <p className="text-xs text-slate-450 max-w-xs leading-normal">
                Determine your target unit count and session boundaries. Trigger generative scheduler to outline table templates.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="border-b pb-4 flex items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[9px] font-bold text-emerald-650 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Active Schedule
                </span>
                <h4 className="font-sans font-bold text-base text-slate-900 mt-1">{currentPlan.unitName}</h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  id="lessonplan-export-csv-btn"
                  onClick={exportPlanCSV}
                  className="p-2 border border-slate-200 rounded-lg text-slate-650 hover:bg-slate-50 transition-colors"
                  title="Export lesson layout to CSV"
                >
                  <FileDown className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Timetable Grid */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 text-xs">
              <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-150 text-[11px] leading-relaxed">
                <strong>Configured Methodology: </strong>
                <span className="text-slate-600">{currentPlan.teachingMethod || "Traditional lecture models"}</span>
              </div>

              {currentPlan.sessions.map((session) => (
                <div
                  key={session.sessionNumber}
                  className="border border-slate-200 rounded-xl p-4.5 hover:border-slate-350 transition-all space-y-3 bg-white"
                >
                  <div className="flex items-center justify-between border-b pb-1.5 border-dashed border-slate-250">
                    <span className="font-sans font-extrabold text-indigo-750">
                      SESSION {session.sessionNumber}
                    </span>
                    <span className="text-slate-400 text-[10px] font-bold uppercase">
                      50 mins scope
                    </span>
                  </div>

                  <div className="space-y-1.5 leading-normal">
                    <h5 className="font-bold text-slate-900 text-sm">
                      {session.topic}
                    </h5>
                    <p className="text-slate-600 font-medium">
                      <strong className="text-slate-700">Objective:</strong> {session.learningObjective}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-slate-650 border-t pt-2 border-slate-150">
                    <div>
                      <strong className="text-slate-700 text-[11px] block mb-0.5">Classroom Activities:</strong>
                      <p>{session.activities}</p>
                    </div>
                    <div>
                      <strong className="text-slate-700 text-[11px] block mb-0.5">AI Tools Recommended:</strong>
                      <span className="text-indigo-650 font-bold inline-block bg-indigo-50 px-1.5 py-0.5 rounded text-[10px]">
                        {session.aiTools}
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-lg text-[11px] leading-normal text-slate-650 space-y-1">
                    <strong className="text-slate-700 text-[10px] uppercase block mb-1">Peer Socratic Discussion Questions:</strong>
                    {session.discussionQuestions.map((q, idx) => (
                      <p key={idx} className="italic pl-2 border-l-2 border-slate-300">
                        "{q}"
                      </p>
                    ))}
                  </div>

                  {session.assignments && (
                    <div className="text-[11px] text-slate-650">
                      <strong>Deliverable Homework task:</strong> {session.assignments}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
