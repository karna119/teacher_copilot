/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  ClipboardList,
  Cpu,
  Search,
  Filter,
  Download,
  Copy,
  Sparkles,
  BookmarkCheck,
  Check
} from "lucide-react";
import { Course, QuestionBankItem } from "../types";
import { geminiFetch as fetch } from "../lib/clientGeminiProxy";

interface QuestionBankGeneratorProps {
  courses: Course[];
  onAddQuestions: (questions: QuestionBankItem[]) => void;
  savedQuestions: QuestionBankItem[];
}

export default function QuestionBankGenerator({
  courses,
  onAddQuestions,
  savedQuestions
}: QuestionBankGeneratorProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || "");
  const [unitsCovered, setUnitsCovered] = useState("Unit I, Unit II and Unit III");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  const handleGenerate = async () => {
    if (!selectedCourse) return;
    setIsGenerating(true);

    const blockData = {
      courseName: `${selectedCourse.code}: ${selectedCourse.name}`,
      unitsCovered,
      difficulty: difficultyFilter
    };

    try {
      const response = await fetch("/api/generate/question-bank", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blockData })
      });
      const data = await response.json();
      if (data.success) {
        onAddQuestions(data.data);
      } else {
        alert("Question Bank AI error: " + data.error);
      }
    } catch (e) {
      console.error(e);
      alert("Error contacting structural bank API.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyQuestion = (item: QuestionBankItem) => {
    let text = `${item.question}\n`;
    if (item.options && item.options.length > 0) {
      item.options.forEach((opt, idx) => {
        text += `${String.fromCharCode(65 + idx)}. ${opt}\n`;
      });
    }
    text += `Answer: ${item.correctAnswer}\n`;
    text += `Rationale: ${item.explanation}\n`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  // Filter conditions
  const filteredQuestions = savedQuestions.filter((q) => {
    const courseMatch = q.courseId === selectedCourseId;
    const diffMatch = difficultyFilter === "All" || q.difficulty === difficultyFilter;
    const typeMatch = typeFilter === "All" || q.type === typeFilter;
    const searchMatch =
      searchQuery === "" ||
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.explanation.toLowerCase().includes(searchQuery.toLowerCase());

    return courseMatch && diffMatch && typeMatch && searchMatch;
  });

  const downloadBankCSV = () => {
    if (filteredQuestions.length === 0) return;
    let csvStr = "data:text/csv;charset=utf-8,";
    csvStr += "ID,Type,Difficulty,Bloom Level,Question,Alternatives,Correct Answer,Rationale Explanation\n";

    filteredQuestions.forEach((q) => {
      const optionsStr = q.options ? q.options.join(" | ").replace(/"/g, '""') : "";
      csvStr += `"${q.id}","${q.type}","${q.difficulty}","${q.bloomLevel}","${q.question.replace(/"/g, '""')}","${optionsStr}","${q.correctAnswer.replace(/"/g, '""')}","${q.explanation.replace(/"/g, '""')}"\n`;
    });

    const encodedUri = encodeURI(csvStr);
    const link = document.createElement("a");
    link.href = encodedUri;
    link.download = `QuestionBank_${selectedCourse?.code || "Course"}.csv`;
    link.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto p-2">
      {/* Parameters Controls */}
      <div className="lg:col-span-2 space-y-6 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm self-start">
        <div className="border-b pb-3 flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-indigo-650" />
          <h3 className="font-sans font-extrabold text-sm text-slate-800">Dynamic Bank Pool Designer</h3>
        </div>

        <div className="space-y-4 text-xs font-sans">
          <div>
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Target Course Focus</label>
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
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Units / Modules coverage</label>
            <input
              type="text"
              value={unitsCovered}
              onChange={(e) => setUnitsCovered(e.target.value)}
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-855 font-semibold"
            />
          </div>

          <div className="bg-indigo-50/40 border border-indigo-100 p-3 rounded-lg space-y-2">
            <span className="font-bold text-[10px] text-indigo-800 block uppercase">Continuous Pool Accelerators</span>
            <p className="text-[11px] text-slate-650">
              Generates discrete questions matching complex taxonomy standards. Supports MCQs, True/False, and analytical cases.
            </p>
          </div>
        </div>

        <button
          id="btn-ai-generate-bank"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm py-2 px-4 rounded-xl flex items-center justify-center gap-2 transform active:scale-95 transition-all outline-none"
        >
          <Cpu className="h-4.5 w-4.5 animate-pulse" />
          <span>{isGenerating ? "Curation of evaluations..." : "Generate Bank Pools"}</span>
        </button>
      </div>

      {/* Styled bank view lists */}
      <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-h-[500px] flex flex-col justify-between space-y-4">
        {/* Search & Filter Header bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3.5">
          <div className="relative flex-1">
            <Search className="h-4 w-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search concepts, questions, or explanations..."
              className="w-full text-xs bg-slate-50 border rounded-lg pl-9 pr-3 py-2 outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2">
            {/* Filters */}
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="text-xs border rounded-lg p-1.5 focus:outline-none bg-slate-50 text-slate-700"
            >
              <option value="All">All Levels</option>
              <option value="Easy">Easy Only</option>
              <option value="Medium">Medium Only</option>
              <option value="Hard">Hard Only</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="text-xs border rounded-lg p-1.5 focus:outline-none bg-slate-50 text-slate-700"
            >
              <option value="All">All Types</option>
              <option value="MCQ">MCQs</option>
              <option value="True/False">True/False</option>
              <option value="Scenario-Based">Scenario-Based</option>
            </select>

            {filteredQuestions.length > 0 && (
              <button
                id="bank-download-csv-btn"
                onClick={downloadBankCSV}
                className="p-1.5 border hover:bg-slate-50 rounded-lg text-slate-600"
                title="Download matching bank pool"
              >
                <Download className="h-4.5 w-4.5" />
              </button>
            )}
          </div>
        </div>

        {/* List render box */}
        {isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-4 py-20">
            <ClipboardList className="h-12 w-12 text-indigo-550 animate-bounce" />
            <span className="text-sm font-bold text-slate-800">Compiling Evaluation items Pool...</span>
          </div>
        ) : filteredQuestions.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-2 py-20 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <BookmarkCheck className="h-8 w-8 text-slate-350" />
            <div className="text-center">
              <span className="text-xs font-bold text-slate-755 block">No Questions Found</span>
              <p className="text-[11px] text-slate-450 max-w-xs leading-normal">
                Query did not match elements. Trigger generating pools or reset active search filters.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 space-y-4 max-h-[500px] overflow-y-auto pr-1 text-xs">
            {filteredQuestions.map((item) => (
              <div
                key={item.id}
                className="border border-slate-200 hover:border-slate-350/80 p-4 rounded-xl space-y-2.5 bg-white relative group"
              >
                <div className="flex items-center justify-between border-b pb-1 border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] font-bold text-indigo-650 bg-indigo-50 border border-indigo-200 px-1.5 rounded">
                      {item.id}
                    </span>
                    <span className="text-slate-450 font-sans text-[10px]">{item.unit}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-100 text-slate-500 font-bold px-1.5 py-0.5 rounded text-[9px] border uppercase">
                      {item.difficulty}
                    </span>
                    <span className="bg-violet-50 text-violet-650 font-bold px-1.5 py-0.5 rounded text-[9px] border border-violet-200">
                      {item.bloomLevel}
                    </span>
                    <button
                      id={`btn-copy-q-${item.id}`}
                      onClick={() => handleCopyQuestion(item)}
                      className="p-1 hover:bg-slate-50 rounded border text-slate-400 group-hover:text-slate-600 transition-colors"
                      title="Copy item parameters"
                    >
                      {copiedId === item.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2 leading-relaxed">
                  <p className="font-semibold text-slate-905 text-sm">{item.question}</p>

                  {/* MCQ Choices representation */}
                  {item.options && item.options.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-2">
                      {item.options.map((opt, i) => (
                        <div key={i} className="flex items-start gap-1 text-[11px] text-slate-650">
                          <span className="font-bold font-mono text-indigo-550 select-none">
                            {String.fromCharCode(65 + i)}.
                          </span>
                          <span>{opt}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pl-3.5 border-l-2 border-emerald-500 text-[11px] leading-relaxed py-0.5">
                    <strong className="text-emerald-850">Correct Target: &nbsp;</strong>
                    <span className="font-medium text-slate-750">{item.correctAnswer}</span>
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-lg border text-[11px] leading-relaxed text-slate-550 font-sans">
                    <strong className="text-slate-700">Rationale logic: &nbsp;</strong>
                    {item.explanation}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
