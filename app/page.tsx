"use client";
import { ShieldCheck } from "lucide-react";
import VerificationComponent from "./components/VerificationComponent";

const Home = () => {
  return (
    <main className="min-h-screen bg-[#F1F5F9] text-slate-900 font-sans selection:bg-blue-100">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">
              MatriShield <span className="text-blue-600">AI</span>
            </span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              System Live
            </span>
          </div>
        </div>
      </nav>

      <VerificationComponent />
    </main>
  );
}

export default Home;