import React, { useState } from 'react';
import { 
  BookOpen, 
  Settings, 
  TrendingUp, 
  CheckCircle, 
  Users, 
  FileText, 
  Layers, 
  ShieldCheck,
  ChevronRight,
  Info
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('opening');

  const slides = {
    opening: {
      title: "Transformasi Dukungan Keahlian Melalui Standarisasi Naskah Kebijakan",
      subtitle: "Sharing Session: Penyusunan Pedoman Naskah Kebijakan di Setjen DPR RI",
      presenter: "Mohamad Hafid",
      role: "Analis Kebijakan Ahli - Sekretariat Jenderal DPD RI"
    },
    pedoman: {
      title: "Pedoman Standar (Perlan 28/2017)",
      content: "Acuan utama sistematika penulisan naskah kebijakan untuk menjamin kualitas output analis.",
      outputs: [
        { type: "Policy Brief", structure: "Ringkasan Eksekutif, Pendahuluan, Deskripsi Masalah, Pilihan Kebijakan, Rekomendasi." },
        { type: "Policy Memo", structure: "Kop Surat, Tujuan, Ringkasan Masalah, Analisis Singkat, Rekomendasi Tindakan." },
        { type: "Policy Paper", structure: "Daftar Isi, Executive Summary, Pendahuluan, Metodologi, Analisis, Strategi/Rekomendasi." }
      ]
    },
    siklus: {
      title: "Siklus Analisis Kebijakan & 5 Skill Utama",
      content: "Proses komprehensif untuk menghasilkan rekomendasi yang dapat dipertanggungjawabkan.",
      steps: [
        "1. Identifikasi Masalah",
        "2. Formulasi Alternatif",
        "3. Adopsi/Keputusan",
        "4. Implementasi",
        "5. Evaluasi & Feedback"
      ],
      skills: ["Data Analysis", "Policy Research", "Critical Thinking", "Collaboration", "Persuasive Comms"]
    },
    dpd_context: {
      title: "Implementasi Persekjen DPD RI 20/2024",
      content: "Menyeragamkan format melalui Lampiran V untuk Kepastian Hukum hasil kerja JF (AK, AL, AP3L, Perancang).",
      features: [
        { label: "Dukungan Analisis", desc: "Berbasis data empiris dan analisis mendalam." },
        { label: "Pemantauan", desc: "Tracking implementasi regulasi secara berkelanjutan." },
        { label: "Perancangan", desc: "Menerjemahkan analisis menjadi norma hukum." }
      ]
    },
    ebp: {
      title: "Prinsip Evidence-Based Policy (EBP)",
      content: "Memastikan rekomendasi bukan sekadar intuisi, melainkan teruji.",
      comparison: {
        non: "Berdasarkan tekanan politik, intuisi, pengalaman tanpa validasi. Hasil: Low Accuracy.",
        ebp: "Berdasarkan data empiris, riset ilmiah, simulasi dampak. Hasil: High Impact."
      },
      hierarchy: ["Meta-Analysis (Strongest)", "RCT", "Observational/Big Data", "Expert Opinion"]
    },
    history: {
      title: "Transformasi JFAK di Setjen DPD RI",
      stats: [
        { year: "2015", count: "10 AK (Pertama)", context: "Awal adopsi 19 jenis JF" },
        { year: "2020", count: "12 AK (Utama s.d Pertama)", context: "Dilema peran & minim literasi pimpinan" },
        { year: "2024", count: "41 AK (Inklusi PPPK)", context: "Persekjen 20/2024 ditetapkan" },
        { year: "2026", count: "39 AK (Proyeksi)", context: "Optimalisasi peran strategis" }
      ]
    },
    closing: {
      title: "Rekomendasi Strategis untuk Setjen DPR RI",
      points: [
        "Penyusunan Naskah Urgensi JFAK di lingkungan Setjen DPR RI.",
        "Keterlibatan aktif dalam evaluasi IKK (Indeks Kualitas Kebijakan) untuk penilaian RB.",
        "Pemanfaatan Kamus Jabatan Fungsional untuk menjembatani ekspektasi pimpinan."
      ]
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <nav className="w-full md:w-64 bg-slate-900 text-white p-6 flex flex-col">
        <div className="mb-10">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">Analisis Kebijakan</h1>
          <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Sharing Session</p>
        </div>
        
        <div className="space-y-2 flex-grow">
          {Object.keys(slides).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`cursor-pointer w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-3 ${
                activeTab === key ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-400 hover:bg-white/5'
              }`}
            >
              {key === 'opening' && <BookOpen size={18} />}
              {key === 'pedoman' && <FileText size={18} />}
              {key === 'siklus' && <Settings size={18} />}
              {key === 'dpd_context' && <ShieldCheck size={18} />}
              {key === 'ebp' && <CheckCircle size={18} />}
              {key === 'history' && <TrendingUp size={18} />}
              {key === 'closing' && <Users size={18} />}
              <span className="capitalize">{key.replace('_', ' ')}</span>
            </button>
          ))}
        </div>
        
        <div className="mt-10 p-4 bg-white/5 rounded-2xl">
          <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Status Penulis</p>
          <p className="text-xs text-slate-300">Setjen DPD RI</p>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:p-12 flex items-center justify-center overflow-y-auto">
        <div className="max-w-4xl w-full">
          
          {/* Slide: Opening */}
          {activeTab === 'opening' && (
            <div className="text-center space-y-8 animate-in fade-in duration-500">
              <div className="inline-block p-4 bg-blue-100 rounded-3xl text-blue-600 mb-4">
                <Layers size={48} strokeWidth={1.5} />
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">{slides.opening.title}</h1>
              <p className="text-xl text-slate-600">{slides.opening.subtitle}</p>
              <div className="pt-10">
                <div className="inline-flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                  <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">MH</div>
                  <div className="text-left">
                    <p className="font-bold text-slate-800">{slides.opening.presenter}</p>
                    <p className="text-xs text-slate-500">{slides.opening.role}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Slide: Pedoman Penulisan */}
          {activeTab === 'pedoman' && (
            <div className="animate-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <FileText className="text-blue-600" /> {slides.pedoman.title}
              </h2>
              <p className="text-slate-600 mb-8">{slides.pedoman.content}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {slides.pedoman.outputs.map((out, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-400 transition-colors">
                    <h3 className="font-bold text-blue-600 mb-2">{out.type}</h3>
                    <p className="text-xs leading-relaxed text-slate-500">{out.structure}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Slide: Siklus & Skill */}
          {activeTab === 'siklus' && (
            <div className="animate-in slide-in-from-right-4 duration-500">
              <h2 className="text-3xl font-bold mb-4">{slides.siklus.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase text-slate-400 mb-4">5 Tahapan Analisis</p>
                  {slides.siklus.steps.map((s, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                      <span className="w-6 h-6 rounded-full bg-slate-800 text-white text-[10px] flex items-center justify-center font-bold">{i+1}</span>
                      <span className="font-medium text-sm">{s}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
                  <div className="absolute -right-10 -bottom-10 opacity-10">
                    <Settings size={200} />
                  </div>
                  <p className="text-xs font-bold uppercase text-slate-400 mb-6">5 Essential Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {slides.siklus.skills.map((skill, i) => (
                      <span key={i} className="px-4 py-2 bg-white/10 rounded-full text-xs border border-white/20">{skill}</span>
                    ))}
                  </div>
                  <p className="mt-10 text-sm text-slate-400 leading-relaxed italic">
                    "Kombinasi proses sistematis dan keahlian teknis menjamin akuntabilitas naskah kebijakan."
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Slide: DPD Context */}
          {activeTab === 'dpd_context' && (
            <div className="animate-in fade-in duration-500">
              <h2 className="text-3xl font-bold mb-4">{slides.dpd_context.title}</h2>
              <div className="bg-emerald-600 text-white p-8 rounded-3xl mb-8 relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-lg opacity-90 mb-6">Implementasi Lampiran V: Standarisasi format untuk kolaborasi lintas jabatan fungsional keahlian.</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {slides.dpd_context.features.map((f, i) => (
                      <div key={i} className="bg-white/10 p-4 rounded-xl border border-white/20">
                        <h4 className="font-bold text-sm mb-1">{f.label}</h4>
                        <p className="text-[10px] opacity-70 leading-normal">{f.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute top-0 right-0 p-4 opacity-20">
                  <ShieldCheck size={120} />
                </div>
              </div>
              <div className="flex gap-4 p-6 bg-white rounded-2xl border border-slate-200">
                <Info className="text-blue-500 flex-shrink-0" />
                <p className="text-sm text-slate-600 italic">"Penyeragaman format menjamin kepastian hukum dan kualitas dukungan keahlian kepada Anggota DPD RI."</p>
              </div>
            </div>
          )}

          {/* Slide: EBP */}
          {activeTab === 'ebp' && (
            <div className="animate-in zoom-in-95 duration-500">
              <h2 className="text-3xl font-bold mb-8">Penerapan Evidence-Based Policy (EBP)</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="p-6 bg-red-50 border border-red-100 rounded-2xl">
                  <h4 className="text-red-700 font-bold mb-2">Opinion-Based</h4>
                  <p className="text-xs text-red-600 leading-relaxed">{slides.ebp.comparison.non}</p>
                </div>
                <div className="p-6 bg-blue-50 border border-blue-200 rounded-2xl">
                  <h4 className="text-blue-700 font-bold mb-2">Evidence-Based</h4>
                  <p className="text-xs text-blue-600 leading-relaxed">{slides.ebp.comparison.ebp}</p>
                </div>
              </div>
              <div className="bg-slate-900 p-8 rounded-3xl text-white">
                <h4 className="text-sm font-bold uppercase text-slate-400 mb-6">Hierarki Bukti Kebijakan</h4>
                <div className="space-y-2">
                  {slides.ebp.hierarchy.map((h, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                      <span className="text-sm">{h}</span>
                      {i === 0 && <span className="text-[10px] bg-emerald-500 px-2 py-0.5 rounded font-bold">GOLD STANDARD</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Slide: History */}
          {activeTab === 'history' && (
            <div className="animate-in slide-in-from-left-4 duration-500">
              <h2 className="text-3xl font-bold mb-4">Transformasi & Utilisasi JFAK</h2>
              <p className="text-slate-500 mb-8 italic">Perjalanan penguatan peran Analis Kebijakan di Setjen DPD RI</p>
              <div className="relative border-l-2 border-slate-200 ml-4 pl-8 space-y-10">
                {slides.history.stats.map((stat, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm"></div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <span className="text-2xl font-black text-slate-300 mb-1 block">{stat.year}</span>
                        <h4 className="font-bold text-slate-800">{stat.count}</h4>
                      </div>
                      <div className="md:max-w-xs">
                        <p className="text-xs text-slate-500 leading-relaxed">{stat.context}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Slide: Closing */}
          {activeTab === 'closing' && (
            <div className="animate-in fade-in duration-500">
              <h2 className="text-3xl font-bold mb-8">Rekomendasi Strategis</h2>
              <div className="space-y-4">
                {slides.closing.points.map((p, i) => (
                  <div key={i} className="flex items-start gap-5 p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
                    <div className="mt-1">
                      <CheckCircle className="text-emerald-500" size={24} />
                    </div>
                    <p className="text-lg font-medium text-slate-700">{p}</p>
                  </div>
                ))}
              </div>
              <div className="mt-16 text-center">
                <p className="text-slate-400 text-sm mb-4 font-bold uppercase tracking-widest">Terima Kasih</p>
                <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;