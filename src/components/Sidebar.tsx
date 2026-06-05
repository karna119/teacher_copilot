/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import ByteXLLogo from "./ByteXLLogo";
import {
  Sparkles,
  LayoutDashboard,
  BookOpen,
  FileText,
  Calendar,
  Layers,
  GraduationCap,
  ClipboardList,
  PenTool,
  HelpCircle,
  CheckSquare,
  MessageSquare
} from "lucide-react";

interface SidebarProps {
  activeView: string;
  onSelectView: (view: string) => void;
}

export default function Sidebar({
  activeView,
  onSelectView
}: SidebarProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "workspace", label: "Course Workspace", icon: BookOpen },
    { id: "syllabus", label: "Syllabus Generator", icon: Layers },
    { id: "lesson-plan", label: "Lesson Plan Builder", icon: Calendar },
    { id: "lecture-notes", label: "Lecture Notes Studio", icon: FileText },
    { id: "handout", label: "Handout Summary", icon: GraduationCap },
    { id: "question-paper", label: "Question Paper Designer", icon: PenTool },
    { id: "question-bank", label: "Question Bank", icon: ClipboardList },
    { id: "online-quiz", label: "Online Quiz Builder", icon: HelpCircle },
    { id: "rubrics", label: "Assessment Rubrics", icon: CheckSquare },
    { id: "chat", label: "EduGenie AI Copilot", icon: MessageSquare }
  ];

  return (
    <div className="w-64 bg-indigo-950 text-slate-200 flex flex-col h-screen border-r border-indigo-900 shrink-0">
      {/* Platform Title */}
      <div className="p-5 border-b border-indigo-900/60 flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-lg text-white shrink-0">
          <Sparkles className="h-5 w-5 animate-pulse" />
        </div>
        <div>
          <h1 className="font-sans font-black tracking-tight text-md text-white leading-tight">EduGenie AI</h1>
          <div className="flex items-center gap-1 mt-1 leading-none">
            <span className="text-[8px] text-indigo-300 font-bold uppercase tracking-wider font-mono">by</span>
            <ByteXLLogo size="sm" />
          </div>
        </div>
      </div>

      {/* Sidebar Navigation Items */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        <div className="text-[9px] text-indigo-450 font-bold uppercase py-1 px-3 tracking-wider select-none">
          Generation Suite
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              id={`nav-tab-${item.id}`}
              key={item.id}
              onClick={() => onSelectView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-all text-left outline-none ${
                isActive
                  ? "bg-indigo-800 text-white shadow-md font-bold"
                  : "text-indigo-200/80 hover:bg-indigo-900/60 hover:text-white"
              }`}
            >
              <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-indigo-400 group-hover:text-indigo-100"}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Platform version footer */}
      <div className="p-4 border-t border-indigo-900/60 text-center select-none">
        <span className="text-[9px] text-indigo-400 uppercase tracking-widest font-mono">
          EduGenie AI · v1.0
        </span>
      </div>
    </div>
  );
}
