"use client";
import { useState } from "react";
import { ShieldCheck, Search, ExternalLink, User, Globe, CheckCircle2, Building2, GraduationCap } from "lucide-react";
import { verifyBio } from "../api/verify";

const VerificationComponent = () => {
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<any>(null);

    const handleVerify = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);

        try {
            const data = await verifyBio(formData);
            setResults(data);
        } catch (err) {
            alert("Backend connection failed. Is FastAPI running?");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <section className="mb-12">
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-extrabold text-slate-900 mb-3">Verify Digital Identity</h2>
                    <p className="text-slate-500">Automated background screening for matrimony profiles</p>
                </div>

                <form onSubmit={handleVerify} className="bg-white rounded-3xl p-8 shadow-2xl shadow-blue-100 border border-white flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Candidate Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                                <input name="name" placeholder="Ex: John Doe" required className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Current Employer</label>
                            <div className="relative">
                                <Building2 className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                                <input name="company" placeholder="Ex: Google" required className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Education (Optional)</label>
                            <div className="relative">
                                <GraduationCap className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                                <input name="college" placeholder="Ex: XXX University" className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                        </div>
                        <div className="md:col-span-2 p-6 border-2 border-dashed border-slate-200 rounded-2xl hover:border-blue-400 transition-colors bg-slate-50">
                            <input type="file" name="file" className="w-full cursor-pointer text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                        </div>
                    </div>
                    <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98] flex justify-center items-center gap-3">
                        {loading ? (
                            <>
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                <span>Scanning Deep Web...</span>
                            </>
                        ) : (
                            <>
                                <Search className="w-5 h-5" />
                                <span>Execute Verification</span>
                            </>
                        )}
                    </button>
                </form>
            </section>

            {results && (
                <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-emerald-100 rounded-lg">
                                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                                </div>
                                <h3 className="text-xl font-bold">Identity Integrity</h3>
                            </div>
                            <div className="space-y-4">
                                <p className="text-slate-600 leading-relaxed italic">
                                    "{results.photo_analysis?.facial_features}"
                                </p>

                                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm ${results.photo_analysis?.is_ai_generated
                                        ? "bg-red-50 text-red-600 border border-red-100"
                                        : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                    }`}>
                                    <ShieldCheck className="w-4 h-4" />
                                    {results.photo_analysis?.is_ai_generated
                                        ? "AI-Generated Image Detected"
                                        : "Verified Natural Photograph"}
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                            <span className="text-xs font-black text-slate-400 uppercase mb-4 tracking-widest">Trust Score</span>
                            <div className="relative flex items-center justify-center">
                                <svg className="w-32 h-32">
                                    <circle className="text-slate-100" strokeWidth="10" stroke="currentColor" fill="transparent" r="50" cx="64" cy="64" />
                                    <circle
                                        className="text-blue-600 transition-all duration-1000"
                                        strokeWidth="10"
                                        strokeDasharray={314}
                                        strokeDashoffset={314 - (314 * (results.photo_analysis?.trust_score || 0)) / 10}
                                        strokeLinecap="round"
                                        stroke="currentColor"
                                        fill="transparent"
                                        r="50" cx="64" cy="64"
                                    />
                                </svg>
                                <span className="absolute text-3xl font-black">{results.photo_analysis?.trust_score || results.document_analysis?.trust_score}<span className="text-sm text-slate-400">/10</span></span>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-2xl font-bold flex items-center gap-2">
                                <Globe className="w-6 h-6 text-blue-600" /> Digital Footprint
                            </h3>
                            <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-500">
                                {results.search_results.length} Matches Found
                            </span>
                        </div>

                        <div className="grid gap-4">
                            {results.search_results.map((item: any, i: number) => (
                                <div key={i} className="group bg-white p-6 rounded-3xl border border-slate-200 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-50 transition-all duration-300">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
                                                {item.source.charAt(0).toUpperCase()}
                                            </div>
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{item.source}</span>
                                        </div>
                                        <a href={item.link} target="_blank" className="p-2 bg-slate-50 rounded-full text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors">
                                            <ExternalLink className="w-4 h-4" />
                                        </a>
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-800 group-hover:text-blue-700 transition-colors">{item.title}</h4>
                                    <p className="text-slate-500 text-sm mt-2 leading-relaxed line-clamp-2">{item.snippet}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VerificationComponent;