/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import {
  FALLBACK_SYLLABUS,
  FALLBACK_LESSON_PLAN,
  FALLBACK_LECTURE_NOTES,
  FALLBACK_HANDOUT,
  FALLBACK_QUESTION_PAPER,
  FALLBACK_QUIZ,
  FALLBACK_RUBRIC,
  FALLBACK_MAPPING,
  FALLBACK_QUESTION_BANK
} from "../data/mockTemplates";

// Safe reference to original fetch
export const originalFetch = window.fetch;

// Intercept all fetch requests globally for offline operation
export async function geminiFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const url = typeof input === "string" ? input : (input instanceof Request ? input.url : String(input));
  
  if (url.includes("/api/generate/") || url.includes("/api/chat")) {
    const bodyText = init && init.body ? String(init.body) : "{}";
    let blockData: any = {};
    let messageText = "";
    let messagesArray: any[] = [];
    let systemInstruction = "";
    
    try {
      const parsedBody = JSON.parse(bodyText);
      blockData = parsedBody.blockData || {};
      messageText = parsedBody.message || "";
      messagesArray = parsedBody.messages || [];
      systemInstruction = parsedBody.systemInstruction || "";
    } catch {
      // Ignore parse errors
    }

    const key = localStorage.getItem("bytexl_gemini_api_key");
    const hasKey = key && key.trim() !== "";

    // 1. Simulative "No Key provided (Demo Offline Mode)" fallback
    if (!hasKey) {
      if (url.endsWith("/syllabus")) {
        const responseData = { ...FALLBACK_SYLLABUS };
        responseData.courseId = blockData.courseCode || "CS-301";
        responseData.units = [];
        const count = Math.min(10, Math.max(1, parseInt(blockData.numUnits) || 3));
        for (let i = 1; i <= count; i++) {
          responseData.units.push({
            title: `Unit ${i}: Advanced Principles of ${blockData.courseName || "Selected Topic"} - Module ${i}`,
            topics: [
              `Topic ${i}.1: Core Methodologies and Framework Parameters`,
              `Topic ${i}.2: Case analysis and system mapping standards`,
              `Topic ${i}.3: Practical implementation steps and lab exercises`
            ],
            learningOutcomes: [
              `Align designs with Unit ${i} performance targets`,
              `Solve real-world engineering issues using metrics of modern ${blockData.courseName || "Topic"}`
            ]
          });
        }
        responseData.bloomMapping = `Syllabus aligned dynamically with Bloom's Taxonomy Level: ${blockData.bloomLevel || "Analyze"}. Higher order cognitive limits mapped specifically in assessments.`;
        return new Response(JSON.stringify({ success: true, data: responseData, demoMode: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/lesson-plan")) {
        const responseData = { ...FALLBACK_LESSON_PLAN };
        responseData.courseId = blockData.courseName || "AI Basics";
        responseData.unitName = blockData.unitName || "Unit I";
        responseData.sessions = [];
        const sessCount = Math.min(10, Math.max(1, parseInt(blockData.numSessions) || 3));
        for (let i = 1; i <= sessCount; i++) {
          responseData.sessions.push({
            sessionNumber: i,
            topic: `Session ${i}: Core properties and validation for ${blockData.unitName || "Target Unit"}`,
            learningObjective: `Understand and map performance matrices related to Session ${i} requirements.`,
            activities: `10-min recap, 25-min slide illustrations, 15-min interactive quiz review.`,
            aiTools: "EduGenie Prompt Tracker & Slide Visual Planner",
            discussionQuestions: [
              `What are the typical deployment bottlenecks under Session ${i} specifications?`
            ],
            assignments: `Write a brief outlining Session ${i} core theories.`,
            assessmentMethods: "Diagnostic spot poll."
          });
        }
        return new Response(JSON.stringify({ success: true, data: responseData, demoMode: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/lecture-notes")) {
        const responseData = { ...FALLBACK_LECTURE_NOTES };
        responseData.subjectName = blockData.subject || "Subject Details";
        responseData.unitName = blockData.unit || "Unit II";
        responseData.topic = blockData.topic || "Core Academic Concepts";
        responseData.notes = `### Deep Dive Lecture Brief on **${responseData.topic}**
*   **Target Audience Level**: ${blockData.studentLevel || "Undergraduate"}
*   **Aesthetic Complexity**: ${blockData.difficultyLevel || "Intermediate"}

This lecture explores the fundamental definitions and structural mapping patterns associated with **${responseData.topic}**.
We review the essential equations, real-world constraints, and practical lab models.

#### Key Conceptual Frameworks
We investigate:
1.  Basic design frameworks and structural loops.
2.  Computational metrics and latency patterns.
3.  Integration limits and industrial paradigms.

Our assessment maps directly to outcome measures. Check the summary below for details.`;
        return new Response(JSON.stringify({ success: true, data: responseData, demoMode: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/handout")) {
        const responseData = { ...FALLBACK_HANDOUT };
        responseData.topic = blockData.topic || "Default Topic";
        responseData.summary = `This student handout covers the essential elements of **${blockData.topic}**.
It is structured as a quick-review reference document for preparation before exams and labs.`;
        return new Response(JSON.stringify({ success: true, data: responseData, demoMode: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/question-paper")) {
        const responseData = { ...FALLBACK_QUESTION_PAPER };
        responseData.courseId = blockData.courseName || "General Course";
        return new Response(JSON.stringify({ success: true, data: responseData, demoMode: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/question-bank")) {
        const responseData = [...FALLBACK_QUESTION_BANK];
        responseData.forEach(item => {
          item.courseId = blockData.courseName || "Selected Subject";
        });
        return new Response(JSON.stringify({ success: true, data: responseData, demoMode: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/quiz")) {
        const responseData = { ...FALLBACK_QUIZ };
        responseData.courseId = blockData.topic || "Tech Quiz";
        return new Response(JSON.stringify({ success: true, data: responseData, demoMode: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/rubric")) {
        const responseData = { ...FALLBACK_RUBRIC };
        responseData.taskTitle = blockData.taskTitle || "Laboratory Project Standard";
        return new Response(JSON.stringify({ success: true, data: responseData, demoMode: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/outcome-mapping")) {
        const responseData = [...FALLBACK_MAPPING];
        responseData.forEach(item => {
          item.courseId = blockData.courseName || "Target Course";
        });
        return new Response(JSON.stringify({ success: true, data: responseData, demoMode: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/chat")) {
        const demoReply = `[SIMULATION MODE &bull; OFFLINE] Thank you for asking about "${messageText || "topics"}". Because there is no active Gemini API Key entered yet, the application is running offline with simulated intelligence. For real-time curricular formulation mapped to Bloom's cognitive taxonomy, click the 🔑 icon at the top of the screen to load your Gemini API Key!`;
        return new Response(JSON.stringify({ success: true, text: demoReply, reply: demoReply, demoMode: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    // 2. Active client-side offline integration using personal entry key!
    try {
      const client = new GoogleGenAI({ apiKey: key });

      if (url.endsWith("/syllabus")) {
        const systemPrompt = "You are an expert curriculum design committee head at an elite engineering university under standard NBA outcome guidelines.";
        const userPrompt = `Generate a modern university Syllabus based on the following:
Program: ${blockData.programName}
Course Name: ${blockData.courseName}
Course Code: ${blockData.courseCode}
Credits: ${blockData.credits}
Hours: ${blockData.lectureHours}
Bloom Level: ${blockData.bloomLevel}
Difficulty: ${blockData.difficultyLevel}
Semesters: ${blockData.semester}
Course Type: ${blockData.courseType}
Prerequisites: ${blockData.prerequisites}
Audience: ${blockData.targetAudience}

Create exactly ${blockData.numUnits || 5} units containing detailed topics and outcomes. All outcomes must use verifiable Bloom verbs. Return a highly professional curriculum structured in JSON.`;

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: userPrompt,
          config: {
            systemInstruction: systemPrompt,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                courseId: { type: Type.STRING },
                courseDescription: { type: Type.STRING },
                courseObjectives: { type: Type.ARRAY, items: { type: Type.STRING } },
                courseOutcomes: { type: Type.ARRAY, items: { type: Type.STRING } },
                units: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      topics: { type: Type.ARRAY, items: { type: Type.STRING } },
                      learningOutcomes: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["title", "topics", "learningOutcomes"]
                  }
                },
                recommendedTools: { type: Type.ARRAY, items: { type: Type.STRING } },
                textbooks: { type: Type.ARRAY, items: { type: Type.STRING } },
                referenceBooks: { type: Type.ARRAY, items: { type: Type.STRING } },
                industryApplications: { type: Type.ARRAY, items: { type: Type.STRING } },
                bloomMapping: { type: Type.STRING },
                assessmentStrategy: { type: Type.STRING }
              },
              required: ["courseDescription", "courseObjectives", "courseOutcomes", "units", "recommendedTools", "textbooks", "referenceBooks", "industryApplications", "bloomMapping", "assessmentStrategy"]
            }
          }
        });

        const parsedData = JSON.parse(response.text || "{}");
        return new Response(JSON.stringify({ success: true, data: parsedData }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/lesson-plan")) {
        const prompt = `Generate a Lesson Plan for:
Course Name: ${blockData.courseName}
Unit Name: ${blockData.unitName}
Sessions: ${blockData.numSessions}
Session Duration: ${blockData.sessionDuration} mins
Teaching Method: ${blockData.teachingMethod}

Return week-by-week structured sessions matching these instructions as a structured JSON outcome.`;

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction: "You are an elite academic instructional designer, producing extremely precise lesson plans with clear pacing, activities, assessments, and AI tool integrations.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                courseId: { type: Type.STRING },
                unitName: { type: Type.STRING },
                teachingMethod: { type: Type.STRING },
                duration: { type: Type.STRING },
                sessions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      sessionNumber: { type: Type.INTEGER },
                      topic: { type: Type.STRING },
                      learningObjective: { type: Type.STRING },
                      activities: { type: Type.STRING },
                      aiTools: { type: Type.STRING },
                      discussionQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                      assignments: { type: Type.STRING },
                      assessmentMethods: { type: Type.STRING }
                    },
                    required: ["sessionNumber", "topic", "learningObjective", "activities", "aiTools", "discussionQuestions", "assignments", "assessmentMethods"]
                  }
                }
              },
              required: ["courseId", "unitName", "teachingMethod", "duration", "sessions"]
            }
          }
        });

        const parsedData = JSON.parse(response.text || "{}");
        return new Response(JSON.stringify({ success: true, data: parsedData }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/lecture-notes")) {
        const prompt = `Generate detailed lecture notes for:
Subject: ${blockData.subject}
Unit: ${blockData.unit}
Topic: ${blockData.topic}
Student Level: ${blockData.studentLevel}
Difficulty Level: ${blockData.difficultyLevel}

The response MUST include detailed notes (formatted in solid Markdown), high-contrast schematic text-based diagrams, lists of key concepts, direct definitions, step-by-step examples, case studies, FAQ arrays, and practice questions.`;

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction: "You are a senior academic writer who creates highly comprehensive, detailed, clear lecture notes with robust diagrams (using ASCII or text format), equations in LaTeX notation, and academic terminology appropriate for the target level.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                courseId: { type: Type.STRING },
                subjectName: { type: Type.STRING },
                unitName: { type: Type.STRING },
                topic: { type: Type.STRING },
                notes: { type: Type.STRING, description: "Detailed comprehensive notes formatted in Markdown using bullet points, subsections, LaTeX equations where applicable" },
                keyConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
                definitions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      term: { type: Type.STRING },
                      definition: { type: Type.STRING }
                    },
                    required: ["term", "definition"]
                  }
                },
                examples: { type: Type.ARRAY, items: { type: Type.STRING } },
                caseStudies: { type: Type.ARRAY, items: { type: Type.STRING } },
                summary: { type: Type.STRING },
                faqs: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      question: { type: Type.STRING },
                      answer: { type: Type.STRING }
                    },
                    required: ["question", "answer"]
                  }
                },
                practiceQuestions: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["courseId", "subjectName", "unitName", "topic", "notes", "keyConcepts", "definitions", "examples", "caseStudies", "summary", "faqs", "practiceQuestions"]
            }
          }
        });

        const parsedData = JSON.parse(response.text || "{}");
        return new Response(JSON.stringify({ success: true, data: parsedData }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/handout")) {
        const prompt = `Generate a one-page student Handout for:
Topic: ${blockData.topic}
Learning Outcomes: ${blockData.learningOutcomes}
Duration: ${blockData.duration}

Return Markdown summaries, key terms, formula blocks (if mathy), core activities, and reflective evaluation prompts in JSON format.`;

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction: "You are an educator focused on high-efficiency summary materials. Focus on maximum information density, clear typographic visual cues, and actionable items.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                courseId: { type: Type.STRING },
                topic: { type: Type.STRING },
                learningOutcomes: { type: Type.ARRAY, items: { type: Type.STRING } },
                summary: { type: Type.STRING },
                keyTerms: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      term: { type: Type.STRING },
                      explanation: { type: Type.STRING }
                },
                required: ["term", "explanation"]
              }
            },
                formulaSheet: { type: Type.STRING, description: "A Markdown section containing core formulas, cheat guides, diagram boxes or key procedures" },
                activities: { type: Type.ARRAY, items: { type: Type.STRING } },
                reflectionQuestions: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["courseId", "topic", "learningOutcomes", "summary", "keyTerms", "formulaSheet", "activities", "reflectionQuestions"]
            }
          }
        });

        const parsedData = JSON.parse(response.text || "{}");
        return new Response(JSON.stringify({ success: true, data: parsedData }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/question-paper")) {
        const prompt = `Generate an assessment Question Paper and complete Answer Key.
Course Details: ${blockData.courseName}
Unit Coverage: ${blockData.unitCoverage}
Bloom Taxonomy Level Target: ${blockData.bloomLevel}
Difficulty Distribution: Easy ${blockData.easyPct}%, Medium ${blockData.mediumPct}%, Hard ${blockData.hardPct}%

Structure the exam paper following typical Section guidelines. For each question, output: text, grade value, target Bloom Level mapping, matched Course Outcome (CO) code, model answer key, and specific grading rubric details.`;

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction: "You are a university academic registrar or examination board supervisor, creating professional, mathematically rigorous, highly detailed assessment papers with strict marks matching, outcomes mapping, and exhaustive solutions schemas.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                courseId: { type: Type.STRING },
                academicYear: { type: Type.STRING },
                term: { type: Type.STRING },
                durationMinutes: { type: Type.INTEGER },
                totalMarks: { type: Type.INTEGER },
                easyPercentage: { type: Type.INTEGER },
                mediumPercentage: { type: Type.INTEGER },
                hardPercentage: { type: Type.INTEGER },
                sections: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      sectionName: { type: Type.STRING },
                      description: { type: Type.STRING },
                      questions: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            number: { type: Type.INTEGER },
                            text: { type: Type.STRING },
                            marks: { type: Type.INTEGER },
                            bloomLevel: { type: Type.STRING },
                            coMapping: { type: Type.STRING },
                            answerKey: { type: Type.STRING }
                          },
                          required: ["number", "text", "marks", "bloomLevel", "coMapping", "answerKey"]
                    }
                  }
                },
                    required: ["sectionName", "description", "questions"]
              }
            },
                markingScheme: { type: Type.STRING }
              },
              required: ["courseId", "academicYear", "term", "durationMinutes", "totalMarks", "easyPercentage", "mediumPercentage", "hardPercentage", "sections", "markingScheme"]
            }
          }
        });

        const parsedData = JSON.parse(response.text || "{}");
        return new Response(JSON.stringify({ success: true, data: parsedData }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/question-bank")) {
        const prompt = `Generate a comprehensive Question Bank list.
Course: ${blockData.courseName}
Target Units: ${blockData.unitsCovered}
Difficulty Filter: ${blockData.difficulty}
We seek modern evaluation types: MCQs, True/False, Fill in the Blanks, Short Answers, and detailed Scenario-Based questions. Ensure each entry has multiple-choice lists (if applicable), clean answers, and robust explanations of correct options.`;

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction: "You are a university academic subject matter expert. Create 4 to 6 diverse questions across multiple templates with distinct, non-trivial answer explanations.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  courseId: { type: Type.STRING },
                  unit: { type: Type.STRING },
                  difficulty: { type: Type.STRING },
                  bloomLevel: { type: Type.STRING },
                  type: { type: Type.STRING },
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Array of choice options, empty if not MCQs" },
                  correctAnswer: { type: Type.STRING },
                  explanation: { type: Type.STRING }
                },
                required: ["id", "courseId", "unit", "difficulty", "bloomLevel", "type", "question", "correctAnswer", "explanation"]
              }
            }
          }
        });

        const parsedData = JSON.parse(response.text || "[]");
        return new Response(JSON.stringify({ success: true, data: parsedData }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/quiz")) {
        const prompt = `Generate an interactive digital Online Quiz on:
Topic: ${blockData.topic}
Number of Questions: ${blockData.numQuestions}
Difficulty: ${blockData.difficulty}
Include MCQs, Multiple Select with comma-separated outcomes, True/False, and Fill-in-the-Blanks. Ensure clear explanations are generated for instant student feedback.`;

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction: "You are an online course specialist designed to prepare assessments for university LMS models. Return highly interactive questions with clear explanations in JSON format.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                courseId: { type: Type.STRING },
                topic: { type: Type.STRING },
                durationMinutes: { type: Type.INTEGER },
                difficulty: { type: Type.STRING },
                questions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      type: { type: Type.STRING },
                      text: { type: Type.STRING },
                      options: { type: Type.ARRAY, items: { type: Type.STRING } },
                      correctAnswer: { type: Type.STRING },
                      explanation: { type: Type.STRING }
                    },
                    required: ["id", "type", "text", "correctAnswer", "explanation"]
                  }
                }
              },
              required: ["id", "courseId", "topic", "durationMinutes", "difficulty", "questions"]
            }
          }
        });

        const parsedData = JSON.parse(response.text || "{}");
        return new Response(JSON.stringify({ success: true, data: parsedData }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/rubric")) {
        const prompt = `Generate an Assessment Rubric.
Task Details: ${blockData.taskTitle}
Scale Range: Outstanding, Accomplished, Satisfactory, and Critical Action. Total Marks: ${blockData.totalMarks || 100}
Provide clear analytical quality metrics for grading performance objectives.`;

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction: "You are an accreditation expert auditing rubric evaluation criteria. Detail unique, actionable standards for all 4 performance tiers across 3 to 4 core rows.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                courseId: { type: Type.STRING },
                taskTitle: { type: Type.STRING },
                totalMarks: { type: Type.INTEGER },
                rows: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      criteria: { type: Type.STRING },
                      weightage: { type: Type.STRING },
                      excellent: { type: Type.STRING },
                      good: { type: Type.STRING },
                      satisfactory: { type: Type.STRING },
                      needsImprovement: { type: Type.STRING }
                    },
                    required: ["criteria", "weightage", "excellent", "good", "satisfactory", "needsImprovement"]
                  }
                }
              },
              required: ["courseId", "taskTitle", "totalMarks", "rows"]
            }
          }
        });

        const parsedData = JSON.parse(response.text || "{}");
        return new Response(JSON.stringify({ success: true, data: parsedData }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/outcome-mapping")) {
        const prompt = `Generate a Program Outcomes (PO) and Course Outcomes (CO) mapping matrix under standard outcomes-based education (OBE) and NBA guidelines.
Course: ${blockData.courseName}
Outcomes List to Map: ${JSON.stringify(blockData.outcomes || ["CO-1", "CO-2"])}

Assign values (0 = None, 1 = Low, 2 = Medium, 3 = High) targeting generic engineering outcomes PO-1 (Knowledge), PO-2 (Analysis), PO-3 (Design), and PO-5 (Modern Tools) complete with extensive analytical justification for each mapping assignment.`;

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction: "You are an outcome-based education (OBE) specialist mapping curriculum alignment parameters. Return structural matrices matching mappings criteria with logical rationales.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  courseId: { type: Type.STRING },
                  courseOutcomeNo: { type: Type.STRING },
                  courseOutcomeText: { type: Type.STRING },
                  poMapping: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        poId: { type: Type.STRING },
                        level: { type: Type.INTEGER },
                        justification: { type: Type.STRING }
                      },
                      required: ["poId", "level", "justification"]
                    }
                  }
                },
                required: ["id", "courseId", "courseOutcomeNo", "courseOutcomeText", "poMapping"]
              }
            }
          }
        });

        const parsedData = JSON.parse(response.text || "[]");
        return new Response(JSON.stringify({ success: true, data: parsedData }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }

      if (url.endsWith("/chat")) {
        let textQuery = messageText;
        if (!textQuery && messagesArray.length > 0) {
          textQuery = messagesArray[messagesArray.length - 1]?.text || messagesArray[messagesArray.length - 1]?.parts?.[0]?.text || "Hello";
        }

        const contents = messagesArray.length > 0
          ? messagesArray.map((m: any) => ({
              role: m.role === "assistant" || m.role === "model" ? "model" : "user",
              parts: [{ text: m.text || m.parts?.[0]?.text || "" }]
            }))
          : [{ role: "user", parts: [{ text: textQuery }] }];

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents,
          config: {
            systemInstruction: systemInstruction || "You are EduGenie, an advanced empathetic artificial intelligence specialist helping university faculty members layout courseware, draft syllabi, map program outcomes, and formulate exams.",
          }
        });

        const replyText = response.text || "I was unable to formulate a response.";
        return new Response(JSON.stringify({ success: true, text: replyText, reply: replyText }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      }
    } catch (err: any) {
      console.error("Client Gemini generation failed:", err);
      return new Response(JSON.stringify({ success: false, error: err.message || String(err) }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
  }

  return originalFetch.apply(window, [input, init]);
}

// Safely attempt global window/globalThis fetch interception
try {
  Object.defineProperty(window, "fetch", {
    value: geminiFetch,
    writable: true,
    configurable: true
  });
} catch (e1) {
  try {
    Object.defineProperty(globalThis, "fetch", {
      value: geminiFetch,
      writable: true,
      configurable: true
    });
  } catch (e2) {
    try {
      (window as any).fetch = geminiFetch;
    } catch (e3) {
      console.warn("Could not globally override fetch. Local imports of geminiFetch will be used.", e3);
    }
  }
}
