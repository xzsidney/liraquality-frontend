import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0c1324] text-[#dce1fb] font-body-lg min-h-screen selection:bg-[#00F0FF] selection:text-[#00363a]">
      
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-[#0c1324]/80 backdrop-blur-xl border-b border-slate-800 shadow-[0_4_20px_rgba(0,240,255,0.1)]">
        <div className="flex justify-between items-center px-8 py-4 max-w-[1440px] mx-auto w-full font-code antialiased tracking-tight">
          <div className="text-2xl font-bold text-[#00F0FF] tracking-tighter flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="material-symbols-outlined text-[#00F0FF]">bolt</span>
            LiraQuality
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a className="text-[#00F0FF] border-b-2 border-[#00F0FF] pb-1 hover:text-[#00F0FF] hover:bg-slate-900/40 transition-all duration-200" href="#">A Tríade</a>
            <button onClick={() => navigate('/metodologia')} className="text-slate-400 font-medium px-4 hover:text-[#00F0FF] hover:bg-slate-900/40 transition-all duration-200">Academia</button>
            <button onClick={() => navigate('/dashboard')} className="text-slate-400 font-medium px-4 hover:text-[#00F0FF] hover:bg-slate-900/40 transition-all duration-200">Laboratório</button>
            <a className="text-slate-400 font-medium px-4 hover:text-[#00F0FF] hover:bg-slate-900/40 transition-all duration-200" href="#">Sobre Nós</a>
          </nav>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/login')} className="material-symbols-outlined text-slate-400 hover:text-[#00F0FF] cursor-pointer">account_circle</button>
            <button onClick={() => navigate('/dashboard')} className="bg-[#00F0FF] text-[#00363a] font-bold px-6 py-2 rounded-lg active:scale-95 transition-transform hover:brightness-110 shadow-[0_0_10px_rgba(0,240,255,0.3)]">Começar Agora</button>
          </div>
        </div>
      </header>

      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative min-h-[819px] flex items-center overflow-hidden px-8">
          <div className="max-w-[1440px] mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="relative z-10">
              <h1 className="font-code text-5xl md:text-[48px] font-bold text-[#dbfcff] mb-6 leading-tight [text-shadow:_0_0_10px_rgba(0,240,255,0.3)]">
                LiraQuality – A Nova Era da Engenharia de Qualidade
              </h1>
              <p className="font-body-lg text-lg text-[#b9cacb] mb-10 max-w-xl leading-relaxed">
                Transforme o profissional de qualidade de um testador reativo a um Engenheiro de Qualidade estratégico com precisão técnica e maestria analítica.
              </p>
              <div className="flex gap-4">
                <button onClick={() => navigate('/dashboard')} className="bg-[#00F0FF] text-[#002022] font-bold px-8 py-4 rounded-xl shadow-[0_4_20px_rgba(0,240,255,0.3)] hover:brightness-110 active:scale-95 transition-all">
                  Começar Agora
                </button>
                <button onClick={() => navigate('/metodologia')} className="border border-[#849495] text-[#dce1fb] px-8 py-4 rounded-xl hover:bg-[#2e3447] transition-colors">
                  Aprender Metodologia
                </button>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#00F0FF]/20 rounded-full blur-[100px]"></div>
              <img alt="Hero Image" className="rounded-2xl border border-slate-800 shadow-2xl relative z-10 object-cover h-[500px] w-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDatcx_hzYaseaoW-V6etMWxRxvne9QyYM4mOXk2FCpvzWlFPsuDtjQzaD2NvNJpcaskXyhh-CV_4Fotal1rstKeGV2NNA2gCp6H5xCbuVCWtnfQRE1P8khLuY1ro61p889ZyJ0EPw45toZg3uIhRPeLUSu-1jNLlMJZtzNuNp2_0yLRccqMgEL0ICsQLRTiBEHewZjyz6PeNN4U5F-ewVqhSoCfYCD-4N_S-o_fUXo7lPkm5I4vUzS9EhdFOpmDodqD7SUUWzBCOj9" />
            </div>
          </div>
        </section>

        {/* A Tríade da Qualidade */}
        <section className="py-20 px-8 bg-[#070d1f]">
          <div className="max-w-[1440px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-code text-3xl font-semibold text-[#dbfcff] mb-4">A Tríade da Qualidade</h2>
              <div className="h-1 w-24 bg-[#00F0FF] mx-auto rounded-full"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-[#1e293b]/40 backdrop-blur-md border border-[#00F0FF]/10 p-10 rounded-2xl flex flex-col items-center text-center group hover:border-[#00F0FF] transition-colors">
                <span className="material-symbols-outlined text-[#00F0FF] text-5xl mb-6" style={{ fontVariationSettings: "'FILL' 1" }}>visibility</span>
                <h3 className="font-code text-2xl font-semibold text-[#dce1fb] mb-3">Observar (A Visão)</h3>
                <p className="font-body-md text-[#b9cacb]">Aprendizado estratégico, arquitetura e visão de negócios desenvolvida para decisões técnicas de alto nível.</p>
              </div>
              {/* Card 2 */}
              <div className="bg-[#1e293b]/40 backdrop-blur-md border border-[#00F0FF]/10 p-10 rounded-2xl flex flex-col items-center text-center group hover:border-[#00F0FF] transition-colors">
                <span className="material-symbols-outlined text-[#00F0FF] text-5xl mb-6" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span>
                <h3 className="font-code text-2xl font-semibold text-[#dce1fb] mb-3">Ler (A Teoria)</h3>
                <p className="font-body-md text-[#b9cacb]">E-books completos, documentação detalhada e princípios fundamentais para uma automação sólida.</p>
              </div>
              {/* Card 3 */}
              <div className="bg-[#1e293b]/40 backdrop-blur-md border border-[#00F0FF]/10 p-10 rounded-2xl flex flex-col items-center text-center group hover:border-[#00F0FF] transition-colors">
                <span className="material-symbols-outlined text-[#00F0FF] text-5xl mb-6" style={{ fontVariationSettings: "'FILL' 1" }}>build</span>
                <h3 className="font-code text-2xl font-semibold text-[#dce1fb] mb-3">Corrigir (A Prática)</h3>
                <p className="font-body-md text-[#b9cacb]">Simulações reais, debug profundo e análise complexa de logs para domínio na resolução de problemas.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Funcionalidades da Plataforma */}
        <section className="py-20 px-8 bg-[#0c1324]">
          <div className="max-w-[1440px] mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="order-2 lg:order-1">
                <img alt="Platform Features" className="rounded-2xl border border-[#3b494b] shadow-lg grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcjxrJ7dU9Rw1_l_vWuugOYT7KQyXy_c7IM6PVI7ZLpqjpN8IlwUxYc3o6PD4ZyPftHaPTZz2sU4kOmCtHx9hpRjI4UOfHu6rfsLlHTIltA7quhFlwyV5j9xw-3GKkV5lE20cXWRmpbWureid0xXOWKk4oL6i79AUgGgCVFh3B4iFAIMCKPOcOo4wYA1JLWPpoDohiKd2JCXF5DlvCX7LQKZkRF88eUxp_hFA7-GFlX1HX1ukBITDeBXXrT6VbZBReoHrqMVu1C52a" />
              </div>
              <div className="order-1 lg:order-2 space-y-8">
                <div className="inline-block px-4 py-1 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[#00F0FF] text-xs font-semibold tracking-widest">ECOSSISTEMA</div>
                <h2 className="font-code text-3xl font-semibold text-[#dbfcff]">Funcionalidades da Plataforma</h2>
                <div className="space-y-4">
                  <div className="p-6 rounded-xl bg-[#191f31] border-l-4 border-[#00F0FF]">
                    <h4 className="font-code text-xl font-semibold text-[#dbfcff] mb-2">Academia LiraQuality</h4>
                    <p className="text-sm text-[#b9cacb]">Treinamento contínuo focado em Shift-Left, princípios de segurança e qualidade interfuncional para QAs, POs e Tech Leads.</p>
                  </div>
                  <div className="p-6 rounded-xl bg-[#191f31] border-l-4 border-[#00F0FF]/40">
                    <h4 className="font-code text-xl font-semibold text-[#dbfcff] mb-2">Laboratório de Testes Automatizados</h4>
                    <p className="text-sm text-[#b9cacb]">Geração dinâmica de cenários usando Gherkin/BDD e integração contínua para entregas rápidas e seguras.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Por que escolher a LiraQuality? */}
        <section className="py-20 px-8 bg-[#0c1324]">
          <div className="max-w-[1440px] mx-auto bg-[#1e293b]/40 backdrop-blur-md rounded-3xl p-16 border border-[#3b494b] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <span className="material-symbols-outlined text-[200px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
            </div>
            <div className="relative z-10 max-w-3xl">
              <h2 className="font-code text-3xl font-semibold text-[#dbfcff] mb-12">Por que escolher a LiraQuality?</h2>
              <ul className="space-y-8">
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-[#00F0FF] text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <div>
                    <strong className="font-code text-xl font-semibold text-[#dce1fb] block mb-1">Validação de Regras de Negócio</strong>
                    <p className="font-body-md text-[#b9cacb]">Não apenas códigos que passam, mas negócios que prosperam através de validações funcionais profundas.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-[#00F0FF] text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>bug_report</span>
                  <div>
                    <strong className="font-code text-xl font-semibold text-[#dce1fb] block mb-1">Relatórios de Bugs Visuais</strong>
                    <p className="font-body-md text-[#b9cacb]">Relatórios visuais inteligentes que eliminam a ambiguidade e aceleram a correção de defeitos.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-[#00F0FF] text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
                  <div>
                    <strong className="font-code text-xl font-semibold text-[#dce1fb] block mb-1">Além do 'Happy Path'</strong>
                    <p className="font-body-md text-[#b9cacb]">Engenharia preparada para exceções, explorando cenários críticos que garantem a resiliência do software sob estresse.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 w-full py-12 mt-12">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6 font-code text-sm">
          <div className="flex flex-col gap-2">
            <span className="text-lg font-semibold text-slate-200 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#00F0FF] text-sm">bolt</span>
              LiraQuality
            </span>
            <p className="text-slate-500">© 2024 LiraQuality. Engenharia de Precisão para a Era Digital.</p>
          </div>
          <div className="flex gap-8">
            <a className="text-slate-500 hover:text-[#00F0FF] transition-colors cursor-pointer" href="#">Política de Privacidade</a>
            <a className="text-slate-500 hover:text-[#00F0FF] transition-colors cursor-pointer" href="#">Termos de Serviço</a>
            <a className="text-slate-500 hover:text-[#00F0FF] transition-colors cursor-pointer" href="#">Documentação</a>
            <a className="text-slate-500 hover:text-[#00F0FF] transition-colors cursor-pointer" href="#">Suporte</a>
          </div>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-slate-500 hover:text-[#00F0FF] cursor-pointer">language</span>
            <span className="material-symbols-outlined text-slate-500 hover:text-[#00F0FF] cursor-pointer">terminal</span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Home;
