/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  GraduationCap,
  Cpu,
  FileDown,
  Printer,
  Sparkles,
  ClipboardList
} from "lucide-react";
import { Course, HandoutData } from "../types";
import { geminiFetch as fetch } from "../lib/clientGeminiProxy";

interface HandoutGeneratorProps {
  courses: Course[];
  onAddHandout: (handout: HandoutData) => void;
  savedHandouts: HandoutData[];
}

export default function HandoutGenerator({
  courses,
  onAddHandout,
  savedHandouts
}: HandoutGeneratorProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || "");
  const [topic, setTopic] = useState("Big-O Notation limits, space complexity paradigms");
  const [learningOutcomes, setLearningOutcomes] = useState("Analyze algorithmic asymptotes, evaluate storage hierarchies");
  const [duration, setDuration] = useState("1 Week Focus");
  const [isGenerating, setIsGenerating] = useState(false);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  // Load existing handouts
  const existingHandout = savedHandouts.find(
    (h) => h.courseId === selectedCourseId && h.topic.toLowerCase() === topic.toLowerCase()
  );
  const [handout, setHandout] = useState<HandoutData | null>(existingHandout || null);

  const handleGenerate = async () => {
    if (!selectedCourse) return;
    setIsGenerating(true);
    setHandout(null);

    const blockData = {
      courseId: selectedCourse.id,
      topic,
      learningOutcomes,
      duration
    };

    try {
      const response = await fetch("/api/generate/handout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blockData })
      });
      const data = await response.json();
      if (data.success) {
        setHandout(data.data);
        onAddHandout(data.data);
      } else {
        alert("Handout generator error: " + data.error);
      }
    } catch (e) {
      console.error(e);
      alert("Error calling handout API.");
    } finally {
      setIsGenerating(false);
    }
  };

  const currentHandout = existingHandout || handout;

  const handleCopy = () => {
    if (!currentHandout) return;
    let text = `STUDENT HANDOUT: ${currentHandout.topic}\n\n`;
    text += `SUMMARY:\n${currentHandout.summary}\n\n`;
    text += `CORE LEARNING VERBS:\n${currentHandout.learningOutcomes.join("\n")}\n\n`;
    text += `KEY TERMINOLOGY:\n`;
    currentHandout.keyTerms.forEach((k) => {
      text += `* ${k.term}: ${k.explanation}\n`;
    });
    navigator.clipboard.writeText(text);
    alert("Handout content copied onto your clipboard!");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto p-2">
      {/* Parameters Panel */}
      <div className="lg:col-span-2 space-y-6 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm self-start">
        <div className="border-b pb-3 flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-indigo-650" />
          <h3 className="font-sans font-extrabold text-sm text-slate-800">Student Handout Setup</h3>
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
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Handout Focus Topic</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-855"
            />
          </div>

          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Target Outcomes Matrix</label>
            <textarea
              value={learningOutcomes}
              onChange={(e) => setLearningOutcomes(e.target.value)}
              rows={2}
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-855 text-xs"
              placeholder="e.g. Master tree heights, calculate min-max branches"
            />
          </div>

          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Estimated completion duration</label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-855"
              placeholder="e.g. 50 mins lecture reference"
            />
          </div>
        </div>

        <button
          id="btn-ai-generate-handout"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm py-2 px-4 rounded-xl flex items-center justify-center gap-2 transform active:scale-95 transition-all outline-none"
        >
          <Cpu className="h-4.5 w-4.5 animate-pulse" />
          <span>{isGenerating ? "AI Formatting Handbook guides..." : "Generate One-Page Handout"}</span>
        </button>
      </div>

      {/* Styled handout layout */}
      <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-h-[500px] flex flex-col justify-between">
        {isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-4 py-20">
            <GraduationCap className="h-12 w-12 text-indigo-550 animate-bounce" />
            <div className="space-y-1 text-center">
              <span className="text-sm font-bold text-slate-800 block">Forming study brief sheet...</span>
              <p className="text-xs text-slate-450 max-w-sm">
                Distilling long concepts, drafting core math summaries, mapping activity loops, and organizing FAQ tables.
              </p>
            </div>
          </div>
        ) : !currentHandout ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <ClipboardList className="h-10 w-10 text-slate-350" />
            <div className="space-y-0.5">
              <span className="text-sm font-sans font-bold text-slate-700 block">Student Handout Flyer Sheet</span>
              <p className="text-xs text-slate-450 max-w-xs leading-normal">
                Input your high-frequency focus areas, specify timeframe thresholds, and trigger generative summary drafting above.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="border-b pb-4 flex items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[9px] font-bold text-indigo-650 bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-200 uppercase">
                  Classroom Cheat Sheet
                </span>
                <h4 className="font-sans font-bold text-base text-slate-900 mt-1">{currentHandout.topic}</h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  id="handout-copy-btn"
                  onClick={handleCopy}
                  className="p-2 border border-slate-200 rounded-lg text-slate-650 hover:bg-slate-50 transition-colors text-xs font-semibold flex items-center gap-1"
                >
                  <span>Copy Text</span>
                </button>
              </div>
            </div>

            {/* Content canvas */}
            <div className="space-y-5 text-xs text-slate-750 max-h-[500px] overflow-y-auto pr-2 leading-relaxed">
              <div className="space-y-1.5">
                <strong className="text-slate-900 uppercase tracking-wide text-[10px] block">High-Level Topic Premise</strong>
                <p className="text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-150 leading-relaxed text-xs">
                  {currentHandout.summary}
                </p>
              </div>

              <div className="space-y-2">
                <strong className="text-slate-900 uppercase tracking-wide text-[10px] block">Target Outcome Achievements</strong>
                <ul className="list-disc pl-4 space-y-1 text-slate-600">
                  {currentHandout.learningOutcomes.map((co, i) => (
                    <li key={i}>{co}</li>
                  ))}
                </ul>
              </div>

              {/* Terms list */}
              <div className="space-y-2">
                <strong className="text-slate-900 uppercase tracking-wide text-[10px] block">Core Terminology Cheat Guide</strong>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentHandout.keyTerms.map((kt, i) => (
                    <div key={i} className="p-3 border border-slate-150 rounded-xl bg-white space-y-0.5">
                      <span className="font-bold text-slate-900 text-xs">{kt.term}</span>
                      <p className="text-slate-550 leading-normal">{kt.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Formular Box */}
              {currentHandout.formulaSheet && (
                <div className="border border-indigo-150 rounded-xl p-4 bg-indigo-50/20 space-y-2 leading-relaxed">
                  <span className="font-bold text-indigo-900 text-[10px] uppercase block tracking-wider">Formula Cheatsheet Matrix</span>
                  <div className="prose prose-slate prose-xs whitespace-pre-wrap leading-normal italic text-slate-805">
                    {currentHandout.formulaSheet}
                  </div>
                </div>
              )}

              {/* Student active tasks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-3">
                <div className="space-y-1.5">
                  <span className="font-bold text-slate-905 uppercase text-[10px]">Independent Active Task Exercises</span>
                  <ul className="list-decimal pl-4 space-y-1 text-slate-550">
                    {currentHandout.activities.slice(0, 3).map((act, i) => (
                      <li key={i}>{act}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1.5">
                  <span className="font-bold text-slate-905 uppercase text-[10px]">Reflective self-evaluation questions</span>
                  <ul className="list-none pl-1 space-y-1 text-slate-550">
                    {currentHandout.reflectionQuestions.slice(0, 3).map((q, i) => (
                      <li key={i} className="pl-2 border-l border-amber-300">
                        "{q}"
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
