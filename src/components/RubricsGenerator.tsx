/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  CheckSquare,
  Cpu,
  FileDown,
  Printer,
  Sparkles,
  ClipboardList,
  BookmarkCheck
} from "lucide-react";
import { Course, RubricData, RubricRow } from "../types";
import { geminiFetch as fetch } from "../lib/clientGeminiProxy";

interface RubricsGeneratorProps {
  courses: Course[];
  onAddRubric: (rubric: RubricData) => void;
  savedRubrics: RubricData[];
}

export default function RubricsGenerator({
  courses,
  onAddRubric,
  savedRubrics
}: RubricsGeneratorProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || "");
  const [taskTitle, setTaskTitle] = useState("Industrial Internship report and dynamic code demonstration");
  const [totalMarks, setTotalMarks] = useState(100);
  const [isGenerating, setIsGenerating] = useState(false);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  // Retrieve existing rubric
  const existingRubric = savedRubrics.find(
    (r) => r.courseId === selectedCourseId && r.taskTitle.toLowerCase() === taskTitle.toLowerCase()
  );
  const [rubric, setRubric] = useState<RubricData | null>(existingRubric || null);

  const handleGenerate = async () => {
    if (!selectedCourse) return;
    setIsGenerating(true);
    setRubric(null);

    const blockData = {
      courseName: `${selectedCourse.code}: ${selectedCourse.name}`,
      taskTitle,
      totalMarks
    };

    try {
      const response = await fetch("/api/generate/rubric", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blockData })
      });
      const data = await response.json();
      if (data.success) {
        setRubric(data.data);
        onAddRubric(data.data);
      } else {
        alert("Rubrics engine error: " + data.error);
      }
    } catch (e) {
      console.error(e);
      alert("Error contacting the rubrics generator API.");
    } finally {
      setIsGenerating(false);
    }
  };

  const currentRubric = existingRubric || rubric;

  const exportMarkdownCSV = () => {
    if (!currentRubric) return;
    let csv = "data:text/csv;charset=utf-8,";
    csv += `Grading Evaluation Rubric: ${currentRubric.taskTitle} (Total Marks: ${currentRubric.totalMarks})\n`;
    csv += "Criteria,Weight,Outstanding (A),Good (B),Satisfactory (C),Needs Improvement (F)\n";

    currentRubric.rows.forEach((r) => {
      csv += `"${r.criteria.replace(/"/g, '""')}","${r.weightage}","${r.excellent.replace(/"/g, '""')}","${r.good.replace(/"/g, '""')}","${r.satisfactory.replace(/"/g, '""')}","${r.needsImprovement.replace(/"/g, '""')}"\n`;
    });

    const encodedUri = encodeURI(csv);
    const link = document.createElement("a");
    link.href = encodedUri;
    link.download = `AssessmentRubrics_${selectedCourse?.code || "Task"}.csv`;
    link.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto p-2">
      {/* Parameters Controls */}
      <div className="lg:col-span-2 space-y-6 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm self-start">
        <div className="border-b pb-3 flex items-center gap-2">
          <CheckSquare className="h-5 w-5 text-indigo-650" />
          <h3 className="font-sans font-extrabold text-sm text-slate-800">Rubric Specifications</h3>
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
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Target Tasks Title</label>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-855 font-semibold"
            />
          </div>

          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Total Evaluated Marks</label>
            <input
              type="number"
              value={totalMarks}
              onChange={(e) => setTotalMarks(parseInt(e.target.value) || 100)}
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-855"
            />
          </div>
        </div>

        <button
          id="btn-ai-generate-rubric"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm py-2 px-4 rounded-xl flex items-center justify-center gap-2 transform active:scale-95 transition-all outline-none"
        >
          <Cpu className="h-4.5 w-4.5 animate-pulse" />
          <span>{isGenerating ? "Evaluating grading indicators..." : "Generate Rubrics Grid"}</span>
        </button>
      </div>

      {/* Styled Rubrics Matrix View */}
      <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-h-[500px] flex flex-col justify-between">
        {isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-4 py-20">
            <CheckSquare className="h-12 w-12 text-indigo-550 animate-bounce" />
            <span className="text-sm font-bold text-slate-800">Formulating Grading parameters...</span>
          </div>
        ) : !currentRubric ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <ClipboardList className="h-10 w-10 text-slate-350" />
            <div className="space-y-0.5">
              <span className="text-sm font-sans font-bold text-slate-700 block">Assessment Rubrics Grid Canvas</span>
              <p className="text-xs text-slate-450 max-w-xs leading-normal">
                Input your focus projects, determine cumulative scoring parameters, and trigger generative criteria drafting on the left.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="border-b pb-4 flex items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[9px] font-bold text-indigo-650 bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-200 uppercase">
                  Accreditation Matrix Schema
                </span>
                <h4 className="font-sans font-bold text-base text-slate-900 mt-1">{currentRubric.taskTitle}</h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  id="rubric-export-csv-btn"
                  onClick={exportMarkdownCSV}
                  className="p-2 border border-slate-200 rounded-lg text-slate-650 hover:bg-slate-50 transition-colors"
                  title="Export Rubric to CSV"
                >
                  <FileDown className="h-4.5 w-4.5" />
                </button>
                <button
                  id="rubric-print-btn"
                  onClick={() => window.print()}
                  className="p-2 border border-slate-200 rounded-lg text-slate-650 hover:bg-slate-50 transition-colors"
                  title="Print outline syllabus"
                >
                  <Printer className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Rubrics matrix spreadsheet-like interface */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1 text-xs">
              <div className="bg-slate-50/50 p-3 rounded-lg border text-[11px] select-none text-slate-650">
                Total Grading Marks Score: <strong>{currentRubric.totalMarks} Points</strong>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                <table className="w-full text-xs text-left min-w-[700px]">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-550 font-bold uppercase text-[9px] tracking-wider">
                    <tr>
                      <th className="p-3 w-1/5">Assessment Criteria</th>
                      <th className="p-3 text-center w-12">Weight</th>
                      <th className="p-3 w-1/5 bg-emerald-50/30 text-emerald-800">Outstanding (90-100%)</th>
                      <th className="p-3 w-1/5 bg-blue-50/30 text-blue-800">Good (75-89%)</th>
                      <th className="p-3 w-1/5 bg-amber-50/30 text-amber-800">Satisfactory (50-74%)</th>
                      <th className="p-3 w-1/5 bg-rose-50/30 text-rose-800">Critical Revision (&lt;50%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-150 bg-white">
                    {currentRubric.rows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/20">
                        <td className="p-3 font-bold text-slate-800 leading-normal border-r border-slate-100">
                          {row.criteria}
                        </td>
                        <td className="p-3 text-center font-mono font-bold text-slate-650 border-r border-slate-100">
                          {row.weightage}
                        </td>
                        <td className="p-3 text-[11px] leading-relaxed text-slate-650 select-none border-r border-slate-105 bg-emerald-50/10">
                          {row.excellent}
                        </td>
                        <td className="p-3 text-[11px] leading-relaxed text-slate-650 select-none border-r border-slate-105 bg-blue-50/10">
                          {row.good}
                        </td>
                        <td className="p-3 text-[11px] leading-relaxed text-slate-650 select-none border-r border-slate-105 bg-amber-50/10">
                          {row.satisfactory}
                        </td>
                        <td className="p-3 text-[11px] leading-relaxed text-slate-650 select-none bg-rose-50/10">
                          {row.needsImprovement}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
