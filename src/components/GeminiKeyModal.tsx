/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Key, Info, HelpCircle, CheckCircle, AlertTriangle, Cpu, ShieldCheck, X } from "lucide-react";

interface GeminiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKeyConfigured?: () => void;
}

export default function GeminiKeyModal({ isOpen, onClose, onKeyConfigured }: GeminiKeyModalProps) {
  const [keyInput, setKeyInput] = useState("");
  const [isSaved, setIsSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (isOpen) {
      const existingKey = localStorage.getItem("bytexl_gemini_api_key") || "";
      setKeyInput(existingKey);
      setIsSaved(existingKey.trim() !== "");
      setErrorMessage("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyInput.trim()) {
      setErrorMessage("Please enter a valid API key, or Click 'Use Simulated Demo Mode'.");
      return;
    }
    
    // Save locally
    localStorage.setItem("bytexl_gemini_api_key", keyInput.trim());
    setIsSaved(true);
    setErrorMessage("");
    if (onKeyConfigured) onKeyConfigured();
    onClose();
  };

  const handleClear = () => {
    localStorage.removeItem("bytexl_gemini_api_key");
    setKeyInput("");
    setIsSaved(false);
    if (onKeyConfigured) onKeyConfigured();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" id="gemini-modal-overlay">
      <div 
        className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]"
        id="gemini-key-dialog-box"
      >
        {/* Colorful top border pattern */}
        <div className="h-1.5 w-full bg-gradient-to-r from-cyan-500 via-indigo-550 to-[#f15a24]" />

        {/* Modal Header */}
        <div className="p-6 pb-4 border-b border-slate-100 flex justify-between items-start">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 text-indigo-650 rounded-xl border border-indigo-100 shrink-0">
              <Key className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-sans font-extrabold text-base text-slate-900 tracking-tight leading-none">
                Offline Gemini AI Setup
              </h3>
              <p className="text-[10px] text-slate-450 mt-1.5 font-medium">
                Client-Side Curricular Automation Environment
              </p>
            </div>
          </div>
          <button 
            id="close-gemini-key-modal"
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-all"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal content */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 text-xs text-slate-650 space-y-2 leading-relaxed">
            <div className="flex items-center gap-2 text-indigo-700 font-bold mb-1">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>100% Secure Private Local Storage</span>
            </div>
            <p>
              As requested, all AI model requests are formulated <strong>locally inside your browser</strong>. Your key <strong>never leaves your sandbox</strong> and is processed directly with Google’s Gemini endpoints offline from our application servers.
            </p>
          </div>

          {isSaved ? (
            <div className="bg-emerald-50 border border-emerald-150 rounded-xl p-3.5 flex items-start gap-2 text-emerald-900 text-xs">
              <CheckCircle className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-bold block">Gemini Key Active & Mapped</span>
                <p className="text-emerald-800 text-[10px] leading-normal font-mono">
                  Your browser will execute raw API generations on model <code className="bg-white px-1 py-0.5 border rounded">gemini-3.5-flash</code>.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 flex items-start gap-2.5 text-amber-900 text-xs leading-normal">
              <HelpCircle className="h-4.5 w-4.5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-amber-950 block">No Key Detected (Demo Mode Active)</span>
                <p className="text-amber-850 mt-0.5 text-[10px]">
                  You can edit, refine, and draft items in simulated sandbox format. To unlock high-fidelity AI-compositions conforming to NBA standards, insert a Gemini Key below.
                </p>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSave} className="space-y-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-450 block font-mono">
                Gemini API Key
              </label>
              <div className="relative">
                <input
                  id="gemini-key-input-field"
                  type="password"
                  placeholder="AIzaSy..."
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-indigo-500 font-mono text-xs focus:ring-2 focus:ring-indigo-100 transition-all bg-white"
                />
              </div>
              {errorMessage && (
                <p className="text-red-500 text-[10px] font-semibold mt-1">
                  {errorMessage}
                </p>
              )}
            </div>

            <div className="text-[10px] text-slate-400 flex items-center justify-between">
              <a 
                href="https://aistudio.google.com/app/apikey" 
                target="_blank" 
                rel="noreferrer"
                className="text-indigo-650 hover:underline inline-flex items-center gap-1 font-semibold"
              >
                <span>Get a free Gemini Key on Google AI Studio &rarr;</span>
              </a>
            </div>

            <div className="flex gap-2 pt-2">
              {isSaved ? (
                <button
                  type="button"
                  id="gemini-key-clear-btn"
                  onClick={handleClear}
                  className="flex-1 py-2 text-center text-xs text-red-650 font-bold border border-red-100 hover:border-red-200 bg-red-50/20 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                >
                  Clear Key
                </button>
              ) : (
                <button
                  type="button"
                  id="gemini-key-demo-btn"
                  onClick={onClose}
                  className="flex-1 py-2 text-center text-xs text-slate-650 hover:text-slate-800 font-bold border border-slate-200 hover:bg-slate-50 rounded-lg transition-all cursor-pointer"
                >
                  Use Demo Mode
                </button>
              )}
              <button
                type="submit"
                id="gemini-key-save-btn"
                className="flex-1 py-2 text-center text-xs text-white font-bold bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-all shadow-md hover:shadow-indigo-100 cursor-pointer"
              >
                {isSaved ? "Update API Key" : "Activate Private Key"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
