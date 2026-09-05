import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Layout = ({ children, title = '' }) => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen font-body-md text-slate-200 bg-[#0c1324]">
      {/* Cyber SideNavBar */}
      <aside className="fixed left-0 top-0 h-full flex flex-col z-40 bg-[#070d1f] border-r border-slate-800/80 w-64 shadow-2xl">
        <div className="p-6 border-b border-slate-800/60">
          <div 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.25)] group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
            </div>
            <div>
              <div className="text-lg font-bold font-code text-white tracking-tight flex items-center gap-1.5">
                Lira<span className="text-[#00F0FF]">Quality</span>
              </div>
              <p className="text-[10px] text-slate-400 font-code uppercase tracking-wider">AI Security & QA</p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-6 space-y-1.5 overflow-y-auto custom-scrollbar">
          <div className="px-3 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest font-code">
            Plataforma de Auditoria
          </div>

          <Link 
            to="/dashboard" 
            className={`flex items-center gap-3 px-3.5 py-3 rounded-lg font-code text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
              location.pathname === '/dashboard'
                ? 'bg-[#1e293b] text-[#00F0FF] border border-[#00F0FF]/30 shadow-[0_0_12px_rgba(0,240,255,0.15)]' 
                : 'text-slate-400 hover:bg-[#131b31] hover:text-slate-200'
            }`}
          >
            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: location.pathname === '/dashboard' ? "'FILL' 1" : "'FILL' 0" }}>terminal</span>
            <span>Laboratório Adversarial</span>
          </Link>

          <Link 
            to="/dashboard/resultados" 
            className={`flex items-center gap-3 px-3.5 py-3 rounded-lg font-code text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
              location.pathname === '/dashboard/resultados'
                ? 'bg-[#1e293b] text-[#00F0FF] border border-[#00F0FF]/30 shadow-[0_0_12px_rgba(0,240,255,0.15)]' 
                : 'text-slate-400 hover:bg-[#131b31] hover:text-slate-200'
            }`}
          >
            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: location.pathname === '/dashboard/resultados' ? "'FILL' 1" : "'FILL' 0" }}>verified_user</span>
            <span>Laudo Técnico Executivo</span>
          </Link>

          <Link 
            to="/metodologia" 
            className={`flex items-center gap-3 px-3.5 py-3 rounded-lg font-code text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
              location.pathname === '/metodologia'
                ? 'bg-[#1e293b] text-[#00F0FF] border border-[#00F0FF]/30 shadow-[0_0_12px_rgba(0,240,255,0.15)]' 
                : 'text-slate-400 hover:bg-[#131b31] hover:text-slate-200'
            }`}
          >
            <span className="material-symbols-outlined text-lg">menu_book</span>
            <span>Metodologia OWASP</span>
          </Link>

          <div className="pt-6 px-3 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest font-code">
            Navegação Institucional
          </div>

          <Link 
            to="/" 
            className="flex items-center gap-3 px-3.5 py-3 rounded-lg font-code text-xs font-semibold uppercase tracking-wider text-slate-400 hover:bg-[#131b31] hover:text-[#00F0FF] transition-colors"
          >
            <span className="material-symbols-outlined text-lg">home</span>
            <span>Página Principal (Site)</span>
          </Link>
        </nav>

        {/* Sidebar Footer CTA */}
        <div className="p-4 border-t border-slate-800/80 bg-[#0c1324]/50">
          <Link 
            to="/dashboard" 
            className="w-full flex items-center justify-center gap-2 bg-[#00F0FF] text-[#0c1324] py-2.5 px-4 rounded-lg font-bold font-code text-xs uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(0,240,255,0.25)]"
          >
            <span className="material-symbols-outlined text-sm font-bold">bolt</span>
            Novo Teste Red Team
          </Link>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 font-code px-1">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#00D37F] animate-pulse"></span>
              Padrão OWASP LLM
            </span>
            <span>v2.0</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 flex flex-col min-h-screen bg-[#0c1324]">
        {/* TopAppBar */}
        <header className="sticky top-0 z-30 bg-[#0c1324]/90 backdrop-blur-md border-b border-slate-800/80 h-16 flex justify-between items-center px-8 w-full shadow-lg">
          <div className="flex items-center gap-6">
            {title && (
              <h1 className="text-lg font-bold font-code tracking-tight text-white flex items-center gap-2">
                <span className="text-[#00F0FF]">/</span> {title}
              </h1>
            )}
            <nav className="hidden lg:flex items-center gap-6 h-full font-code text-xs">
              <Link 
                to="/dashboard" 
                className={`transition-colors ${location.pathname === '/dashboard' ? 'text-[#00F0FF] font-bold' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Laboratório
              </Link>
              <Link 
                to="/dashboard/resultados" 
                className={`transition-colors ${location.pathname === '/dashboard/resultados' ? 'text-[#00F0FF] font-bold' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Laudo Técnico
              </Link>
              <Link 
                to="/metodologia" 
                className={`transition-colors ${location.pathname === '/metodologia' ? 'text-[#00F0FF] font-bold' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Normas & Guardrails
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {/* Engine Status Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#1e293b] border border-[#00F0FF]/30 text-xs font-code">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-ping"></span>
              <span className="text-slate-300">Motor de Avaliação:</span>
              <span className="text-[#00F0FF] font-bold">LLM-as-a-Judge</span>
            </div>

            <button 
              onClick={() => navigate('/')} 
              className="p-2 text-slate-400 hover:text-[#00F0FF] hover:bg-[#1e293b] transition-colors rounded-lg"
              title="Ir para o Site"
            >
              <span className="material-symbols-outlined text-xl">open_in_new</span>
            </button>
          </div>
        </header>

        {/* Canvas */}
        <div className="flex-1 p-8 bg-[#0c1324]">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
