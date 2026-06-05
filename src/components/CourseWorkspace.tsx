/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  BookOpen,
  PlusCircle,
  Trash2,
  GitMerge,
  Cpu,
  Download,
  CheckCircle,
  FileSpreadsheet,
  Network
} from "lucide-react";
import { Course, ProgramOutcomeMapping } from "../types";
import { geminiFetch as fetch } from "../lib/clientGeminiProxy";

interface CourseWorkspaceProps {
  courses: Course[];
  onAddCourse: (course: Course) => void;
  onDeleteCourse: (id: string) => void;
  mappings: ProgramOutcomeMapping[];
  onUpsertMapping: (mapping: ProgramOutcomeMapping) => void;
}

export default function CourseWorkspace({
  courses,
  onAddCourse,
  onDeleteCourse,
  mappings,
  onUpsertMapping
}: CourseWorkspaceProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || "");
  const [isAdding, setIsAdding] = useState(false);
  const [isLoadingMapping, setIsLoadingMapping] = useState(false);

  // New course form fields
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [program, setProgram] = useState("Bachelor of Technology in Computer Science");
  const [semester, setSemester] = useState("Semester I");
  const [credits, setCredits] = useState(3);
  const [hours, setHours] = useState(45);
  const [type, setType] = useState<"Core" | "Elective" | "Lab" | "Seminar">("Core");
  const [prerequisites, setPrerequisites] = useState("");
  const [audience, setAudience] = useState("");
  const [difficulty, setDifficulty] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");
  const [bloom, setBloom] = useState("Apply & Analyze");

  const currentCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !name) return;

    const newCourse: Course = {
      id: code,
      code,
      name,
      program,
      semester,
      credits: Number(credits),
      hours: Number(hours),
      type,
      prerequisites,
      audience,
      difficulty,
      bloomLevel: bloom,
      createdAt: new Date().toISOString()
    };

    onAddCourse(newCourse);
    setSelectedCourseId(newCourse.id);
    setIsAdding(false);
    // Reset
    setCode("");
    setName("");
    setPrerequisites("");
    setAudience("");
  };

  // Program Outcomes options
  const PO_LIST = [
    { id: "PO-1", title: "PO-1: Engineering/Subject Knowledge" },
    { id: "PO-2", title: "PO-2: Critical Problem Analysis" },
    { id: "PO-3", title: "PO-3: Design & Development of Solutions" },
    { id: "PO-4", title: "PO-4: Complex Investigations & Auditing" },
    { id: "PO-5", title: "PO-5: Modern Tool Usage" },
    { id: "PO-6", title: "PO-6: Environment and Sustainability" }
  ];

  const activeMapping = mappings.filter((m) => m.courseId === currentCourse?.id) || [];

  const handleAIOutcomeMapping = async () => {
    if (!currentCourse) return;
    setIsLoadingMapping(true);
    try {
      const response = await fetch("/api/generate/outcome-mapping", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          blockData: {
            courseName: `${currentCourse.code}: ${currentCourse.name}`,
            outcomes: ["CO-1", "CO-2", "CO-3"]
          }
        })
      });
      const resData = await response.json();
      if (resData.success) {
        // Upsert all mapping rows
        resData.data.forEach((mapRow: any) => {
          onUpsertMapping({
            id: `${currentCourse.id}-${mapRow.courseOutcomeNo}`,
            courseId: currentCourse.id,
            courseOutcomeNo: mapRow.courseOutcomeNo,
            courseOutcomeText: mapRow.courseOutcomeText,
            poMapping: mapRow.poMapping
          });
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoadingMapping(false);
    }
  };

  const handleLevelChange = (coNo: string, poId: string, level: number) => {
    const row = activeMapping.find((m) => m.courseOutcomeNo === coNo);
    if (!row) return;

    const updatedPoList = row.poMapping.map((p) => {
      if (p.poId.startsWith(poId)) {
        return { ...p, level: level as 0 | 1 | 2 | 3 };
      }
      return p;
    });

    onUpsertMapping({
      ...row,
      poMapping: updatedPoList
    });
  };

  const downloadMappingCSV = () => {
    if (!currentCourse || activeMapping.length === 0) return;
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += `Course Outlines Mapping Grid: ${currentCourse.code} - ${currentCourse.name}\n`;
    csvContent += "Course Outcome,Outcome Text,PO-1,PO-2,PO-3,PO-4,PO-5,PO-6\n";

    activeMapping.forEach((m) => {
      const poValues = PO_LIST.map((po) => {
        const matchingPo = m.poMapping.find((p) => p.poId.startsWith(po.id));
        return matchingPo ? matchingPo.level : 0;
      });
      csvContent += `"${m.courseOutcomeNo}","${m.courseOutcomeText.replace(/"/g, '""')}",${poValues.join(",")}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `co_po_mapping_${currentCourse.code}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-2">
      {/* Selector view and new buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <BookOpen className="h-5 w-5 text-indigo-650" />
          <span className="text-sm font-bold text-slate-800">Select Active Workspace:</span>
          <select
            value={selectedCourseId}
            onChange={(e) => setSelectedCourseId(e.target.value)}
            className="bg-slate-50 border border-slate-300 text-slate-800 font-semibold text-sm rounded-lg py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} - {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="add-course-workspace-btn"
            onClick={() => setIsAdding(!isAdding)}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-3 py-2 rounded-lg flex items-center gap-1.5 transition-all"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Add New Course</span>
          </button>
          {currentCourse && courses.length > 1 && (
            <button
              id={`delete-course-${currentCourse.id}`}
              onClick={() => {
                onDeleteCourse(currentCourse.id);
                setSelectedCourseId(courses[0]?.id || "");
              }}
              className="border border-red-200 hover:bg-red-50 text-red-650 text-xs font-semibold p-2 rounded-lg transition-all"
              title="Delete this course context"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Add New Course Modal form */}
      {isAdding && (
        <form onSubmit={handleAddSubmit} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-md space-y-4">
          <h3 className="font-sans font-bold text-base text-slate-900 border-b pb-2">Add New Active Course</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-slate-500 font-bold block mb-1">Course Code *</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. CS-405"
                required
                className="w-full text-sm border p-2 rounded-lg focus:outline-indigo-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs text-slate-500 font-bold block mb-1">Course Title *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Machine Learning & Statistical Classification"
                required
                className="w-full text-sm border p-2 rounded-lg focus:outline-indigo-500"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 font-bold block mb-1">Program / Degree</label>
              <input
                type="text"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="w-full text-sm border p-2 rounded-lg focus:outline-indigo-500"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 font-bold block mb-1">Semester</label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full text-sm border p-2 rounded-lg focus:outline-indigo-500"
              >
                <option value="Semester I">Semester I</option>
                <option value="Semester II">Semester II</option>
                <option value="Semester III">Semester III</option>
                <option value="Semester IV">Semester IV</option>
                <option value="Semester V">Semester V</option>
                <option value="Semester VI">Semester VI</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-500 font-bold block mb-1">Credits Number</label>
              <input
                type="number"
                value={credits}
                onChange={(e) => setCredits(Number(e.target.value))}
                className="w-full text-sm border p-2 rounded-lg focus:outline-indigo-500"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 font-bold block mb-1">Contact Hours</label>
              <input
                type="number"
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full text-sm border p-2 rounded-lg focus:outline-indigo-500"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 font-bold block mb-1">Course Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full text-sm border p-2 rounded-lg focus:outline-indigo-500"
              >
                <option value="Core">Core</option>
                <option value="Elective">Elective</option>
                <option value="Lab">Lab</option>
                <option value="Seminar">Seminar</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-500 font-bold block mb-1">Difficulty level</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full text-sm border p-2 rounded-lg focus:outline-indigo-500"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <label className="text-xs text-slate-500 font-bold block mb-1">Prerequisites</label>
              <input
                type="text"
                value={prerequisites}
                onChange={(e) => setPrerequisites(e.target.value)}
                placeholder="e.g. Basic algebra, programming foundations..."
                className="w-full text-sm border p-2 rounded-lg focus:outline-indigo-500"
              />
            </div>
            <div className="md:col-span-3">
              <label className="text-xs text-slate-500 font-bold block mb-1">Audience description</label>
              <input
                type="text"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                placeholder="e.g. Engineering juniors who aim for data analytics specializations."
                className="w-full text-sm border p-2 rounded-lg focus:outline-indigo-500"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 border rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold"
            >
              Save Course Context
            </button>
          </div>
        </form>
      )}

      {/* Main Course Details Card */}
      {currentCourse && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Metadata Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <h4 className="font-sans font-extrabold text-sm text-slate-900 border-b pb-2 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-indigo-650" />
              <span>Workspace Specifications</span>
            </h4>
            <div className="space-y-3.5 text-xs">
              <div>
                <span className="text-slate-400 font-bold uppercase block text-[10px]">Title</span>
                <span className="text-slate-800 font-bold">{currentCourse.name}</span>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <span className="text-slate-400 font-bold uppercase block text-[10px]">Code</span>
                  <span className="font-mono text-slate-800 font-semibold">{currentCourse.code}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase block text-[10px]">Type</span>
                  <span className="text-slate-800 font-semibold">{currentCourse.type}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <span className="text-slate-400 font-bold uppercase block text-[10px]">Credits Value</span>
                  <span className="text-slate-800 font-semibold">{currentCourse.credits} L-T-P</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase block text-[10px]">Lecture Hours</span>
                  <span className="text-slate-800 font-semibold">{currentCourse.hours} Hours</span>
                </div>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block text-[10px]">Audience Target</span>
                <span className="text-slate-700 leading-relaxed">{currentCourse.audience || "Standard program candidates"}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block text-[10px]">Prerequisites Matrix</span>
                <span className="text-slate-700 leading-relaxed">{currentCourse.prerequisites || "None Specified"}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block text-[10px]">General Bloom Level</span>
                <span className="text-indigo-600 font-bold">{currentCourse.bloomLevel}</span>
              </div>
            </div>
          </div>

          {/* Program Outcomes Mapping */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-2">
              <div>
                <h4 className="font-sans font-extrabold text-sm text-slate-900 flex items-center gap-2">
                  <Network className="h-4.5 w-4.5 text-indigo-650" />
                  <span>Program outcome alignment (CO-PO Mapping Matrix)</span>
                </h4>
                <p className="text-xs text-slate-500">Align Course Outcomes to accredited PO domains.</p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  id="btn-ai-gen-mapping"
                  onClick={handleAIOutcomeMapping}
                  disabled={isLoadingMapping}
                  className="bg-indigo-50 border border-indigo-250 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all disabled:opacity-50"
                >
                  <Cpu className="h-3.5 w-3.5 animate-pulse" />
                  <span>{isLoadingMapping ? "Analysing POs..." : "Auto-Map using AI"}</span>
                </button>
                {activeMapping.length > 0 && (
                  <button
                    id="btn-download-co-po-csv"
                    onClick={downloadMappingCSV}
                    className="border border-slate-200 hover:bg-slate-50 text-slate-650 font-semibold text-xs py-1.5 px-2.5 rounded-lg flex items-center gap-1 transition-all"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Matrix</span>
                  </button>
                )}
              </div>
            </div>

            {/* Matrix Form Table */}
            {activeMapping.length === 0 ? (
              <div className="py-12 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200 space-y-3">
                <GitMerge className="h-10 w-10 text-slate-350 mx-auto" />
                <div className="space-y-1">
                  <span className="text-sm font-bold text-slate-700 block">No Outcomes Mapping Created</span>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Outcome-based curriculum frameworks require systematic mappings. Hit "Auto-Map using AI" to formulate CO definitions and establish mapping parameters automatically.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="overflow-x-auto rounded-xl border border-slate-250">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider text-[10px] border-b border-slate-250">
                      <tr>
                        <th className="p-3 w-16">CO</th>
                        <th className="p-3 w-72">Course Outcome (Measurable Standard)</th>
                        {PO_LIST.map((po) => (
                          <th key={po.id} className="p-3 text-center" title={po.title}>
                            {po.id}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-150">
                      {activeMapping.map((m) => (
                        <tr key={m.id} className="hover:bg-slate-50/50">
                          <td className="p-3 font-mono font-bold text-indigo-750">{m.courseOutcomeNo}</td>
                          <td className="p-3 font-medium text-slate-750 leading-relaxed pr-4">
                            {m.courseOutcomeText}
                          </td>
                          {PO_LIST.map((po) => {
                            const match = m.poMapping.find((p) => p.poId.startsWith(po.id));
                            const score = match ? match.level : 0;
                            return (
                              <td key={po.id} className="p-3 text-center">
                                <select
                                  value={score}
                                  onChange={(e) => handleLevelChange(m.courseOutcomeNo, po.id, Number(e.target.value))}
                                  className="mx-auto bg-slate-50 border border-slate-200 rounded p-1 text-xs font-bold font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                >
                                  <option value={0}>0</option>
                                  <option value={1}>1</option>
                                  <option value={2}>2</option>
                                  <option value={3}>3</option>
                                </select>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Justifications of mapping reasoning */}
                <div className="space-y-3">
                  <h5 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">AI Analysis mapping justification details:</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeMapping.map((co) => (
                      <div key={co.id} className="bg-slate-50/70 border border-slate-150 rounded-xl p-3.5 space-y-2 text-xs">
                        <span className="font-bold text-indigo-650 font-mono block mb-1">{co.courseOutcomeNo} Rationale</span>
                        <div className="space-y-1.5 leading-relaxed max-h-36 overflow-y-auto pr-1">
                          {co.poMapping.map((poMap, idx) => (
                            <div key={idx} className="border-b border-dashed border-slate-200/55 pb-1.5 last:border-0 last:pb-0">
                              <span className="font-semibold text-slate-800 text-[10px] uppercase block">
                                {poMap.poId} Level: {poMap.level}
                              </span>
                              <span className="text-slate-550 italic leading-normal block">
                                {poMap.justification || "No rationale configured."}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
