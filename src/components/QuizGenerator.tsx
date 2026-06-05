/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  HelpCircle,
  Cpu,
  FileCode,
  Download,
  Flame,
  Award,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw
} from "lucide-react";
import { Course, QuizData, QuizQuestion } from "../types";
import { geminiFetch as fetch } from "../lib/clientGeminiProxy";

interface QuizGeneratorProps {
  courses: Course[];
  onAddQuiz: (quiz: QuizData) => void;
  savedQuizes: QuizData[];
}

export default function QuizGenerator({
  courses,
  onAddQuiz,
  savedQuizes
}: QuizGeneratorProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || "");
  const [topic, setTopic] = useState("Introduction to expert systems & backward chaining inference");
  const [numQuestions, setNumQuestions] = useState(4);
  const [difficulty, setDifficulty] = useState("Medium");
  const [isGenerating, setIsGenerating] = useState(false);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  // Retrieve active saved quiz
  const existingQuiz = savedQuizes.find(
    (q) => q.courseId === selectedCourseId && q.topic.toLowerCase() === topic.toLowerCase()
  );
  const [activeQuiz, setActiveQuiz] = useState<QuizData | null>(existingQuiz || null);

  // Playing simulation state
  const [isPlaying, setIsPlaying] = useState(false);
  const [answers, setAnswers] = useState<{ [qId: string]: string }>({});
  const [score, setScore] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleGenerate = async () => {
    if (!selectedCourse) return;
    setIsGenerating(false);
    setIsGenerating(true);
    setActiveQuiz(null);
    setIsPlaying(false);
    setScore(null);
    setAnswers({});
    setQuizSubmitted(false);

    const blockData = {
      courseName: `${selectedCourse.code}: ${selectedCourse.name}`,
      topic,
      numQuestions,
      difficulty
    };

    try {
      const response = await fetch("/api/generate/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blockData })
      });
      const data = await response.json();
      if (data.success) {
        setActiveQuiz(data.data);
        onAddQuiz(data.data);
      } else {
        alert("Quiz builder error: " + data.error);
      }
    } catch (e) {
      console.error(e);
      alert("Error contacting the quiz generator.");
    } finally {
      setIsGenerating(false);
    }
  };

  const currentQuiz = existingQuiz || activeQuiz;

  const handleOptionSelect = (qId: string, opt: string) => {
    if (quizSubmitted) return;
    setAnswers({ ...answers, [qId]: opt });
  };

  const handleSubmitQuiz = () => {
    if (!currentQuiz) return;
    let correctCount = 0;
    currentQuiz.questions.forEach((q) => {
      const selected = answers[q.id]?.trim().toLowerCase();
      const actual = q.correctAnswer?.trim().toLowerCase();
      // Simple substring helper to accommodate slightly multi-verbal correct bounds
      if (selected && (selected === actual || actual.includes(selected))) {
        correctCount++;
      }
    });
    setScore(correctCount);
    setQuizSubmitted(true);
  };

  const handleResetQuizPlay = () => {
    setAnswers({});
    setScore(null);
    setQuizSubmitted(false);
  };

  // Export Moodle XML Scheme
  const handleExportMoodle = () => {
    if (!currentQuiz) return;
    let xmlStr = `<?xml version="1.0" encoding="UTF-8"?>\n<quiz>\n`;

    currentQuiz.questions.forEach((q, idx) => {
      xmlStr += `  <!-- Question ${idx + 1} -->\n`;
      xmlStr += `  <question type="multichoice">\n`;
      xmlStr += `    <name><text>${q.text.slice(0, 30)}...</text></name>\n`;
      xmlStr += `    <questiontext format="html"><text><![CDATA[${q.text}]]></text></questiontext>\n`;
      if (q.options) {
        q.options.forEach((opt) => {
          const isCorrect = opt.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
          xmlStr += `    <answer fraction="${isCorrect ? 100 : 0}">\n`;
          xmlStr += `      <text><![CDATA[${opt}]]></text>\n`;
          xmlStr += `      <feedback><text><![CDATA[${q.explanation}]]></text></feedback>\n`;
          xmlStr += `    </answer>\n`;
        });
      }
      xmlStr += `  </question>\n`;
    });
    xmlStr += `</quiz>\n`;

    const blob = new Blob([xmlStr], { type: "text/xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `MoodleXML_Quiz_${currentQuiz.id}.xml`;
    link.click();
  };

  // Export Google Form text script representation
  const handleExportGoogleForm = () => {
    if (!currentQuiz) return;
    let script = `// Google Apps Script to build classroom quiz automatically\n`;
    script += `function buildEduGenieQuiz() {\n`;
    script += `  var form = FormApp.create('Quiz: ${currentQuiz.topic.replace(/'/g, "\\'")}');\n`;
    script += `  form.setIsQuiz(true);\n\n`;

    currentQuiz.questions.forEach((q) => {
      if (q.type === "MCQ") {
        script += `  var item = form.addMultipleChoiceItem();\n`;
        script += `  item.setTitle('${q.text.replace(/'/g, "\\'")}');\n`;
        if (q.options) {
          const optScript = q.options.map((opt) => {
            const isCorrect = opt.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
            return `item.createChoice('${opt.replace(/'/g, "\\'")}', ${isCorrect})`;
          });
          script += `  item.setChoices([\n    ${optScript.join(",\n    ")}\n  ]);\n\n`;
        }
      } else {
        script += `  var item = form.addTextItem();\n`;
        script += `  item.setTitle('${q.text.replace(/'/g, "\\'")}');\n\n`;
      }
    });
    script += `  Logger.log('Form created successfully! URL: ' + form.getEditUrl());\n}`;

    const blob = new Blob([script], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `GoogleFormScript_Quiz_${currentQuiz.id}.js`;
    link.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto p-2">
      {/* Parameters Panel */}
      <div className="lg:col-span-2 space-y-6 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm self-start">
        <div className="border-b pb-3 flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-indigo-650" />
          <h3 className="font-sans font-extrabold text-sm text-slate-800">Online Quiz Parameters</h3>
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
            <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Quiz Topic</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-slate-50 border p-2 rounded-lg text-slate-855 font-semibold"
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Questions Number</label>
              <input
                type="number"
                min={1}
                max={15}
                value={numQuestions}
                onChange={(e) => setNumQuestions(parseInt(e.target.value) || 4)}
                className="w-full bg-slate-50 border p-2 rounded-lg text-slate-855"
              />
            </div>
            <div>
              <label className="text-slate-500 font-bold block mb-1 uppercase tracking-wider">Difficulty Setting</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full bg-slate-50 border p-2 rounded-lg text-slate-700 font-bold"
              >
                <option value="Easy">Beginner (Basic Recall)</option>
                <option value="Medium">Medium (Application Cases)</option>
                <option value="Hard">Advanced (Complex proofs)</option>
              </select>
            </div>
          </div>
        </div>

        <button
          id="btn-ai-generate-quiz"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm py-2 px-4 rounded-xl flex items-center justify-center gap-2 transform active:scale-95 transition-all outline-none"
        >
          <Cpu className="h-4.5 w-4.5 animate-pulse" />
          <span>{isGenerating ? "AI Formatting Online Assessments..." : "Generate Interactive Quiz"}</span>
        </button>
      </div>

      {/* Structured Quiz Play Preview Area */}
      <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-h-[500px] flex flex-col justify-between">
        {isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-4 py-20">
            <HelpCircle className="h-12 w-12 text-indigo-550 animate-bounce" />
            <span className="text-sm font-bold text-slate-800">Crating Digital MCQ assessments...</span>
          </div>
        ) : !currentQuiz ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <HelpCircle className="h-10 w-10 text-slate-350" />
            <div className="space-y-0.5">
              <span className="text-sm font-sans font-bold text-slate-700 block">MCQ assessment canvas</span>
              <p className="text-xs text-slate-450 max-w-xs leading-normal">
                Assign specific MCQ counts, set evaluation patterns, and generate a live playing simulator session.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header controls */}
            <div className="border-b pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[9px] font-bold text-amber-650 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 uppercase">
                  Digital Active LMS Quiz
                </span>
                <h4 className="font-sans font-bold text-base text-slate-900 mt-1">{currentQuiz.topic}</h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  id="quiz-moodle-xml-btn"
                  onClick={handleExportMoodle}
                  className="px-2.5 py-1.5 border border-slate-250 rounded-lg text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1 leading-none shadow-sm"
                  title="Download Moodle Compliant XML"
                >
                  <FileCode className="h-3.5 w-3.5" />
                  <span>Moodle XML</span>
                </button>
                <button
                  id="quiz-gforms-script-btn"
                  onClick={handleExportGoogleForm}
                  className="px-2.5 py-1.5 border border-slate-250 rounded-lg text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1 leading-none shadow-sm"
                  title="Download Google Forms Setup script"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Google Sheets API script</span>
                </button>
              </div>
            </div>

            {/* Quiz view selector: List Schema vs Play Session */}
            <div className="flex items-center gap-2 border-b pb-2">
              <button
                id="btn-quiz-view-schema"
                onClick={() => setIsPlaying(false)}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg border ${!isPlaying ? "bg-slate-8 w-max font-semibold text-slate-800 bg-slate-100 border-slate-200" : "text-slate-400 hover:bg-slate-50 border-transparent"}`}
              >
                Structure Outlines Review
              </button>
              <button
                id="btn-quiz-view-playground"
                onClick={() => setIsPlaying(true)}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg border flex items-center gap-1 ${isPlaying ? "bg-slate-8 w-max font-semibold text-slate-800 bg-slate-100 border-slate-200" : "text-slate-400 hover:bg-slate-50 border-transparent"}`}
              >
                <Flame className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
                <span>Faculty Test Run Preview</span>
              </button>
            </div>

            {/* Rendering body */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1 text-xs">
              {!isPlaying ? (
                /* Outline review mode */
                <div className="space-y-4">
                  {currentQuiz.questions.map((q, idx) => (
                    <div key={q.id} className="p-4 border rounded-xl space-y-2.5 bg-white">
                      <span className="font-bold text-indigo-750 font-mono text-[10px] uppercase block">
                        QUESTION {idx + 1} ({q.type})
                      </span>
                      <p className="font-semibold text-slate-905 mt-1 leading-relaxed">{q.text}</p>
                      {q.options && q.options.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-2">
                          {q.options.map((opt, i) => (
                            <div key={i} className="flex items-start gap-1 text-slate-650 text-[11px]">
                              <span className="font-bold text-slate-400">{String.fromCharCode(65 + i)}.</span>
                              <span>{opt}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="border-t pt-2 mt-2 leading-relaxed text-[11px] text-slate-550 border-dashed border-slate-200">
                        <strong className="text-slate-800">Target Correct Answer: &nbsp;</strong>
                        <span className="text-slate-700 bg-slate-100 px-1 py-0.5 font-bold rounded">{q.correctAnswer}</span>
                        <div className="mt-1 pb-1 pr-2">
                          <strong className="text-slate-700 block">AI Rational Explanation: &nbsp;</strong>
                          <span className="italic block mt-0.5">{q.explanation}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Live Play Preview Simulator Mode */
                <div className="space-y-5">
                  <div className="bg-amber-50 p-3 rounded-lg border border-amber-250 font-sans text-[11px] leading-relaxed select-none">
                    <strong className="text-amber-800 uppercase block mb-1">Interactive play session:</strong>
                    Submit solutions below. Confirm whether automatic grading outcomes, explanations and score metrics update accurately.
                  </div>

                  {currentQuiz.questions.map((q, idx) => (
                    <div key={q.id} className="p-4 border border-slate-200 rounded-xl space-y-3 bg-white">
                      <div className="font-bold text-slate-450 block font-mono text-[10px]">
                        QUESTION {idx + 1}
                      </div>
                      <p className="font-bold text-slate-850 text-sm leading-relaxed">{q.text}</p>

                      {/* Display MCQs or basic options */}
                      {q.options && q.options.length > 0 ? (
                        <div className="grid grid-cols-1 gap-2">
                          {q.options.map((opt) => {
                            const isSelected = answers[q.id] === opt;
                            const isActual = opt.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
                            return (
                              <button
                                key={opt}
                                id={`quiz-play-q-${q.id}-${opt.slice(0, 10)}`}
                                type="button"
                                onClick={() => handleOptionSelect(q.id, opt)}
                                className={`w-full text-left text-[11px] p-2.5 rounded-lg border font-medium leading-relaxed transition-all flex items-center justify-between ${
                                  isSelected
                                    ? "bg-indigo-50 border-indigo-500 font-bold text-indigo-750 text-indigo-900"
                                    : "bg-slate-50/50 hover:bg-slate-100 border-slate-200 text-slate-705"
                                }`}
                              >
                                <span>{opt}</span>
                                {quizSubmitted && isActual && (
                                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 ml-2" />
                                )}
                                {quizSubmitted && isSelected && !isActual && (
                                  <XCircle className="h-4.5 w-4.5 text-red-500 ml-2" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        /* Text Fill-ups or Basic logic entry box */
                        <div>
                          <input
                            type="text"
                            value={answers[q.id] || ""}
                            onChange={(e) => handleOptionSelect(q.id, e.target.value)}
                            disabled={quizSubmitted}
                            placeholder="Enter matching evaluation response..."
                            className="w-full border rounded-lg p-2 bg-slate-50 focus:outline-indigo-500 text-xs"
                          />
                        </div>
                      )}

                      {/* Immediate Explanation outcome box if quiz is grading */}
                      {quizSubmitted && (
                        <div className="bg-slate-50 p-2.5 rounded-lg border text-[11px] leading-relaxed text-slate-500">
                          <strong className="text-slate-700">Explaining answer: &nbsp;</strong>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Submission triggers */}
                  {!quizSubmitted ? (
                    <button
                      id="btn-quiz-submit-play"
                      onClick={handleSubmitQuiz}
                      className="w-full bg-emerald-600 hover:bg-emerald-505 hover:bg-emerald-500 text-white font-bold text-sm py-2 px-4 rounded-xl shadow-md transform active:scale-95 transition-all text-center"
                    >
                      Audit & submit Quiz responses
                    </button>
                  ) : (
                    <div className="bg-indigo-50/40 p-4 border border-indigo-200 rounded-xl space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Award className="h-5 w-5 text-indigo-600" />
                          <span className="font-sans font-bold text-slate-800">Play Scoreboard Grading Outcomes:</span>
                        </div>
                        <span className="font-mono font-extrabold text-indigo-750 text-sm bg-indigo-50 px-2 py-0.5 rounded">
                          {score} / {currentQuiz.questions.length} Correct
                        </span>
                      </div>
                      <button
                        id="btn-quiz-reset-play"
                        onClick={handleResetQuizPlay}
                        className="w-full border border-slate-350 bg-white hover:bg-slate-50 text-slate-650 font-bold text-xs py-2 px-3 rounded-lg flex items-center justify-center gap-1 transition-all"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>Play quiz session again</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
