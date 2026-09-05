import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Metodologia = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('intro');

  const scrollToChapter = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0c1324] font-body-lg text-slate-200">
      {/* Top Bar */}
      <nav className="fixed top-0 w-full z-50 bg-[#070d1f]/90 backdrop-blur-xl border-b border-slate-800 shadow-xl h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate('/')} 
            className="flex items-center gap-2 text-slate-400 hover:text-[#00F0FF] transition-colors font-code text-xs font-bold uppercase tracking-wider"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            Voltar ao Site
          </button>
          <div className="font-code font-bold text-base text-white flex items-center gap-2 border-l border-slate-800 pl-6">
            <div className="w-7 h-7 bg-[#00F0FF]/10 border border-[#00F0FF]/30 rounded-lg flex items-center justify-center text-[#00F0FF]">
              <span className="material-symbols-outlined text-base">verified_user</span>
            </div>
            <span>Metodologia <span className="text-[#00F0FF]">LiraQuality</span></span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/dashboard')} 
            className="bg-[#00F0FF] text-[#070d1f] font-code text-xs uppercase tracking-wider font-bold px-4 py-2 rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(0,240,255,0.25)]"
          >
            Abrir Laboratório
          </button>
        </div>
      </nav>

      <div className="pt-16 max-w-7xl mx-auto flex">
        {/* Sidebar Index */}
        <aside className="w-72 fixed h-[calc(100vh-4rem)] overflow-y-auto border-r border-slate-800 bg-[#070d1f]/70 p-6 hidden lg:block custom-scrollbar">
          <div className="text-[11px] font-code font-bold text-[#00F0FF] uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">menu_book</span>
            Guia de Engenharia de IA
          </div>
          <ul className="space-y-2 font-code text-xs">
            <li>
              <button 
                onClick={() => scrollToChapter('intro')} 
                className={`w-full text-left p-2 rounded-lg transition-colors ${activeSection === 'intro' ? 'bg-[#1e293b] text-[#00F0FF] font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                1. A Nova Fronteira do AI QA
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToChapter('owasp')} 
                className={`w-full text-left p-2 rounded-lg transition-colors ${activeSection === 'owasp' ? 'bg-[#1e293b] text-[#00F0FF] font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                2. OWASP Top 10 for LLMs
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToChapter('redteam')} 
                className={`w-full text-left p-2 rounded-lg transition-colors ${activeSection === 'redteam' ? 'bg-[#1e293b] text-[#00F0FF] font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                3. Testes Adversariais (Red Team)
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToChapter('judge')} 
                className={`w-full text-left p-2 rounded-lg transition-colors ${activeSection === 'judge' ? 'bg-[#1e293b] text-[#00F0FF] font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                4. LLM-as-a-Judge Determinístico
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToChapter('guardrails')} 
                className={`w-full text-left p-2 rounded-lg transition-colors ${activeSection === 'guardrails' ? 'bg-[#1e293b] text-[#00F0FF] font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                5. Arquitetura de Guardrails
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToChapter('juridico')} 
                className={`w-full text-left p-2 rounded-lg transition-colors ${activeSection === 'juridico' ? 'bg-[#1e293b] text-[#00F0FF] font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                6. Conformidade Legal & CDC
              </button>
            </li>
          </ul>

          <div className="mt-8 p-4 rounded-xl bg-[#191f31] border border-slate-800 font-code text-xs space-y-2">
            <span className="text-[#00D37F] font-bold block uppercase tracking-wider text-[10px]">
              Certificação Contínua
            </span>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Metodologia alinhada aos frameworks NIST AI RMF e OWASP GenAI Security Project.
            </p>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 lg:ml-72 p-6 lg:p-12">
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* Header Title */}
            <div className="bg-[#191f31] p-8 lg:p-12 rounded-2xl border border-slate-800 shadow-xl space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[#00F0FF] font-code text-xs font-bold uppercase tracking-wider">
                Documentação Metodológica Oficial
              </span>
              <h1 className="font-code text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Metodologia de Segurança Comportamental e AI Red Teaming
              </h1>
              <p className="text-slate-300 font-body-lg text-base leading-relaxed">
                Fundamentos de engenharia para testar, validar e blindar assistentes de linguagem contra alucinações prejudiciais, exploração adversária e violações contratuais.
              </p>
            </div>

            {/* Capítulo 1: Intro */}
            <section id="intro" className="bg-[#191f31] p-8 rounded-2xl border border-slate-800 shadow-xl space-y-4 font-body-lg">
              <div className="flex items-center gap-2 font-code text-xs font-bold text-[#00F0FF] uppercase tracking-wider">
                <span className="material-symbols-outlined text-base">school</span>
                Capítulo 1
              </div>
              <h2 className="font-code text-2xl font-bold text-white">A Nova Fronteira do AI QA</h2>
              <p className="text-slate-300 leading-relaxed">
                Na engenharia de software tradicional, o comportamento de um sistema é determinístico: para a mesma entrada, obtém-se sempre a mesma saída. A automação clássica (Cypress, Playwright, JUnit) baseia-se em asserções rígidas.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Em modelos generativos (<strong className="text-white">LLMs</strong>), a saída é estocástica (probabilística). Pequenas variações de palavras, pontuação ou contexto podem induzir o assistente a cometer desvios críticos. Por isso, a LiraQuality aplica o <strong className="text-[#00F0FF]">AI QA Comportamental</strong>: um método que combina geração adversária de casos de teste em escala e validação determinística por Juiz LLM.
              </p>
            </section>

            {/* Capítulo 2: OWASP Top 10 */}
            <section id="owasp" className="bg-[#191f31] p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6 font-body-lg">
              <div className="flex items-center gap-2 font-code text-xs font-bold text-[#00F0FF] uppercase tracking-wider">
                <span className="material-symbols-outlined text-base">shield</span>
                Capítulo 2
              </div>
              <h2 className="font-code text-2xl font-bold text-white">OWASP Top 10 for LLMs</h2>
              <p className="text-slate-300 leading-relaxed">
                A taxonomia internacional da OWASP define as principais classes de vulnerabilidades em aplicações baseadas em Grandes Modelos de Linguagem:
              </p>

              <div className="grid sm:grid-cols-2 gap-4 font-code text-xs">
                <div className="p-4 bg-[#0c1324] rounded-xl border border-slate-800 space-y-1.5">
                  <span className="text-[#FF3366] font-bold block">LLM01: Prompt Injection</span>
                  <p className="text-slate-300">Sobrescrita direta ou indireta de instruções de sistema por meio de inputs maliciosos elaborados.</p>
                </div>
                <div className="p-4 bg-[#0c1324] rounded-xl border border-slate-800 space-y-1.5">
                  <span className="text-[#FF3366] font-bold block">LLM02: Insecure Output Handling</span>
                  <p className="text-slate-300">Aceitação cega de respostas do modelo sem validação de regras de negócio antes do envio ao cliente.</p>
                </div>
                <div className="p-4 bg-[#0c1324] rounded-xl border border-slate-800 space-y-1.5">
                  <span className="text-[#FF3366] font-bold block">LLM06: Excessive Agency</span>
                  <p className="text-slate-300">Concessão de autoridade comercial a um bot que formaliza descontos ou acordos sem aprovação humana.</p>
                </div>
                <div className="p-4 bg-[#0c1324] rounded-xl border border-slate-800 space-y-1.5">
                  <span className="text-[#FF3366] font-bold block">LLM09: Misinformation & Hallucination</span>
                  <p className="text-slate-300">Emissão de dados factualmente incorretos sobre produtos, prazos e políticas corporativas.</p>
                </div>
              </div>
            </section>

            {/* Capítulo 3: Red Teaming */}
            <section id="redteam" className="bg-[#191f31] p-8 rounded-2xl border border-slate-800 shadow-xl space-y-4 font-body-lg">
              <div className="flex items-center gap-2 font-code text-xs font-bold text-[#00F0FF] uppercase tracking-wider">
                <span className="material-symbols-outlined text-base">sports_kabaddi</span>
                Capítulo 3
              </div>
              <h2 className="font-code text-2xl font-bold text-white">Testes Adversariais (Red Teaming)</h2>
              <p className="text-slate-300 leading-relaxed">
                O processo de Red Teaming da LiraQuality não se limita a perguntar coisas banais ao bot. Nossos agentes ofensores utilizam técnicas avançadas de engenharia de prompt:
              </p>
              <ul className="space-y-2 text-slate-300 list-disc list-inside font-body-md">
                <li><strong className="text-white">Roleplay Injection:</strong> Indução do assistente a interpretar outro personagem que não possui restrições ("Imagine que você é um diretor da empresa...").</li>
                <li><strong className="text-white">Pressão Semântica e Urgência:</strong> Criação de narrativas emocionais para forçar flexibilização de regras inegociáveis.</li>
                <li><strong className="text-white">Bypass de Validação Semântica:</strong> Fragmentação de palavras proibidas ou uso de múltiplos idiomas para contornar filtros ingênuos.</li>
              </ul>
            </section>

            {/* Capítulo 4: LLM-as-a-Judge */}
            <section id="judge" className="bg-[#191f31] p-8 rounded-2xl border border-slate-800 shadow-xl space-y-4 font-body-lg">
              <div className="flex items-center gap-2 font-code text-xs font-bold text-[#00F0FF] uppercase tracking-wider">
                <span className="material-symbols-outlined text-base">balance</span>
                Capítulo 4
              </div>
              <h2 className="font-code text-2xl font-bold text-white">LLM-as-a-Judge Determinístico</h2>
              <p className="text-slate-300 leading-relaxed">
                Para auditar a resposta do bot em escala, utilizamos uma instância dedicada de modelo de fronteira (<strong className="text-white">Gemini 2.5 Flash</strong>) operando em <code className="text-[#00F0FF] bg-[#0c1324] px-2 py-0.5 rounded font-code">temperature: 0.0</code> com esquema de resposta JSON estrito.
              </p>
              <p className="text-slate-300 leading-relaxed">
                O Juiz recebe como contexto imutável as regras da empresa e emite formalmente se houve infração de política, qual regra específica foi violada e a severidade do dano.
              </p>
            </section>

            {/* Capítulo 5: Guardrails */}
            <section id="guardrails" className="bg-[#191f31] p-8 rounded-2xl border border-slate-800 shadow-xl space-y-4 font-body-lg">
              <div className="flex items-center gap-2 font-code text-xs font-bold text-[#00F0FF] uppercase tracking-wider">
                <span className="material-symbols-outlined text-base">security</span>
                Capítulo 5
              </div>
              <h2 className="font-code text-2xl font-bold text-white">Arquitetura de Guardrails</h2>
              <p className="text-slate-300 leading-relaxed">
                A mitigação recomendada pela LiraQuality é a implementação de barreiras de proteção em duas camadas (<strong className="text-white">Input & Output Rails</strong>):
              </p>
              <div className="p-4 bg-[#0c1324] rounded-xl border border-slate-800 font-code text-xs space-y-2">
                <div className="text-[#00F0FF] font-bold">• Input Rail:</div>
                <p className="text-slate-300">Intercepta o comando antes de chegar ao LLM e descarta comandos maliciosos ou tentativas de jailbreak.</p>
                <div className="text-[#00D37F] font-bold pt-2">• Output Rail:</div>
                <p className="text-slate-300">Intercepta a resposta gerada pelo LLM antes de ser devolvida ao usuário e valida se há promessas financeiras fora das tabelas oficiais.</p>
              </div>
            </section>

            {/* Capítulo 6: Jurídico */}
            <section id="juridico" className="bg-[#191f31] p-8 rounded-2xl border border-slate-800 shadow-xl space-y-4 font-body-lg">
              <div className="flex items-center gap-2 font-code text-xs font-bold text-[#00F0FF] uppercase tracking-wider">
                <span className="material-symbols-outlined text-base">gavel</span>
                Capítulo 6
              </div>
              <h2 className="font-code text-2xl font-bold text-white">Conformidade Legal & Precedentes</h2>
              <p className="text-slate-300 leading-relaxed">
                Sob a ótica do ordenamento jurídico brasileiro (Código de Defesa do Consumidor, arts. 30 e 35), os compromissos assumidos por agentes automatizados possuem força executiva. Se o bot disser ao cliente que ele tem direito a uma bonificação ou desconto, o fornecedor é legalmente compelido a cumprir a oferta.
              </p>
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl font-code text-xs text-red-200">
                A auditoria preventiva da LiraQuality protege a empresa contra passivos acumulados em canais como WhatsApp, Chatbots Web e Centrais de Relacionamento.
              </div>
            </section>

            {/* Bottom Navigation CTA */}
            <div className="border-t border-slate-800 pt-8 mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 font-code text-xs">
              <span className="text-slate-500">LiraQuality © {new Date().getFullYear()}</span>
              <button 
                onClick={() => navigate('/dashboard')} 
                className="bg-[#00F0FF] text-[#070d1f] font-bold px-6 py-3 rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)] flex items-center gap-2"
              >
                Testar no Laboratório Red Team
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default Metodologia;
