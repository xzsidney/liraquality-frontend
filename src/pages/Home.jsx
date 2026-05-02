import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface font-body-lg text-on-surface selection:bg-primary-container selection:text-on-primary-container min-h-screen">
      {/* TopAppBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between h-16 px-6 lg:px-12 max-w-screen-2xl mx-auto font-inter antialiased text-slate-900 dark:text-slate-50">
          <div className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-lg">bolt</span>
            </div>
            LiraQuality
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a className="text-blue-600 dark:text-blue-400 font-semibold border-b-2 border-blue-600 transition-all duration-200" href="#">Funcionalidades</a>
            <button onClick={() => navigate('/metodologia')} className="text-slate-600 dark:text-slate-400 font-medium hover:text-blue-600 dark:hover:text-blue-300 transition-all duration-200">Metodologia</button>
            <a className="text-slate-600 dark:text-slate-400 font-medium hover:text-blue-600 dark:hover:text-blue-300 transition-all duration-200" href="#">Soluções</a>
            <a className="text-slate-600 dark:text-slate-400 font-medium hover:text-blue-600 dark:hover:text-blue-300 transition-all duration-200" href="#">Planos</a>
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={() => navigate('/login')} className="text-slate-600 dark:text-slate-400 font-medium px-4 py-2 active:scale-95 transition-transform hover:text-blue-600">Entrar</button>
            <button onClick={() => navigate('/dashboard')} className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold active:scale-95 transition-transform shadow-md hover:bg-blue-700">Iniciar Análise</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 overflow-hidden bg-surface-bright">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <span className="inline-block px-4 py-1.5 mb-6 text-label-sm font-label-sm text-primary bg-primary-container/20 rounded-full">A Evolução do QA: Da Teoria à Prática</span>
            <h1 className="font-h1 text-[48px] md:text-[64px] leading-tight mb-6 text-on-surface tracking-tight">
              Engenharia de Qualidade para o <span className="text-primary italic">Mundo Real</span>
            </h1>
            <p className="text-body-lg text-on-surface-variant mb-10 max-w-xl">
              Aprenda a metodologia que transforma testadores em verdadeiros Engenheiros de Qualidade e aplique seus conhecimentos na prática com o LiraQuality Agent, nossa IA que converte requisitos e protótipos em testes reais.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => navigate('/dashboard')} className="bg-primary text-on-primary px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-primary-container transition-all active:scale-95">Acessar Plataforma IA</button>
              <button onClick={() => navigate('/metodologia')} className="border border-outline px-8 py-4 rounded-xl font-semibold text-lg text-on-surface hover:bg-surface-container-low transition-all">Aprender a Metodologia</button>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-tertiary/20 blur-3xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
            <div className="relative bg-white p-4 rounded-2xl shadow-2xl border border-outline-variant">
              <img className="rounded-lg" alt="LiraQuality Dashboard Preview" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-zMLe4XzTXiT6KHQqHwNajjUwg0zpMT_AWGSIlZTb81sBIuIWZdVKhnxoFjhGvTMsX3aD3-jkRn2CmQmfoBK86SpcnWSmKHnPqMX1HskNUfq2XoE6MeN7PbH9QRKIYQYO9pASxX5rCVsoYBYLkW1k_3hCo1dOdOcqpDhcLXhOxiv4OAuqmgJ7AVDmhpLqRFLPaE-dcIeqdcelv2MdGTGriJQtZmur9mH3-G1yvvtmEwmWhBeZIMNkuG4IGSVnYlgaePueNmripH1O"/>
            </div>
          </div>
        </div>
      </header>

      {/* The Problem Section */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-h2 text-h1 text-on-surface mb-4">O custo da qualidade manual</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">A demora na criação de testes e a falta de cobertura custam caro para o seu negócio.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm">
              <span className="material-symbols-outlined text-error mb-6 text-4xl" data-icon="timer_off">timer_off</span>
              <h3 className="font-h3 text-h2 mb-4">Retrabalho Constante</h3>
              <p className="text-on-surface-variant font-body-md">Horas perdidas reescrevendo cenários de teste que não acompanham a evolução rápida dos requisitos no Jira.</p>
            </div>
            <div className="p-8 bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm">
              <span className="material-symbols-outlined text-error mb-6 text-4xl" data-icon="warning">warning</span>
              <h3 className="font-h3 text-h2 mb-4">Pontos Cegos</h3>
              <p className="text-on-surface-variant font-body-md">Cenários incompletos que resultam em bugs críticos em produção e alto risco para o roadmap do produto.</p>
            </div>
            <div className="p-8 bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm">
              <span className="material-symbols-outlined text-error mb-6 text-4xl" data-icon="groups_2">groups_2</span>
              <h3 className="font-h3 text-h2 mb-4">Desalinhamento</h3>
              <p className="text-on-surface-variant font-body-md">Gap de comunicação entre Negócios, Design e Engenharia sobre o comportamento real da aplicação.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-24 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img className="w-full" alt="LiraQuality AI Agent" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIGNK6yg881ipy_qao82HvQux6gf33-Tyd9ObqosFg-N3I4oD6JrINfvunKkmLb1gCSzy-5q4PVxBdAiDHOklqOzMarZBJTqevZ64H4AcD5CsLqvjylVTJ7jmd_17w-JfEzgNDz5iG08YNSyiJ4rrLMFvVc-Xdw8F2A2NAklsJCHVWgGyNzg4nsXK_39a2F19wilvc3DXS2NpkS5PsleYsD4W9QDrpCTBQ7upDou1W1fH_FOVCqZiJzGlUw4E5vt0AJjRXkH9MWtNK"/>
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-primary/20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-white" data-icon="psychology">psychology</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-primary">LiraQuality Agent</p>
                      <p className="text-sm text-on-surface">Analisando Protótipo Figma + História US-104...</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-h1 text-h1 text-on-surface mb-6">O Agente LiraQuality: Visão + Inteligência</h2>
              <p className="text-body-lg text-on-surface-variant mb-8 leading-relaxed">
                Nossa IA proprietária não apenas lê texto, ela entende interfaces. Ao cruzar as histórias do Jira com as telas do seu protótipo, o LiraQuality mapeia componentes e regras de negócio com precisão humana e velocidade computacional.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary" data-icon="check_circle" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                  <span className="font-semibold">Mapeamento visual de componentes UI</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary" data-icon="check_circle" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                  <span className="font-semibold">Extração automática de Regras de Negócio</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary" data-icon="check_circle" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                  <span className="font-semibold">Sincronização bidirecional com ferramentas ALM</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-h2 text-h1 text-on-surface mb-16">Fluxo de Trabalho em 3 Passos</h2>
          <div className="relative">
            {/* Connector Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-outline-variant -translate-y-1/2 z-0"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
              {/* Step 1 */}
              <div className="group">
                <div className="w-20 h-20 bg-primary text-on-primary rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-4xl" data-icon="input">input</span>
                </div>
                <h3 className="font-h3 text-h2 mb-4">1. Input Integrado</h3>
                <p className="text-on-surface-variant font-body-md">Conecte sua conta Jira e suba o link ou arquivo do seu protótipo de baixa ou alta fidelidade.</p>
              </div>
              {/* Step 2 */}
              <div className="group">
                <div className="w-20 h-20 bg-primary text-on-primary rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-4xl" data-icon="analytics">analytics</span>
                </div>
                <h3 className="font-h3 text-h2 mb-4">2. Análise Inteligente</h3>
                <p className="text-on-surface-variant font-body-md">Nossa IA correlaciona a história do usuário com os elementos da tela, identificando fluxos e exceções.</p>
              </div>
              {/* Step 3 */}
              <div className="group">
                <div className="w-20 h-20 bg-primary text-on-primary rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-4xl" data-icon="terminal">terminal</span>
                </div>
                <h3 className="font-h3 text-h2 mb-4">3. Output Estruturado</h3>
                <p className="text-on-surface-variant font-body-md">Receba cenários em Gherkin prontos, mapeados por regras de negócio e prontos para automação.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Bento Grid */}
      <section className="py-24 bg-surface-container-high">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-h2 text-h1 text-on-surface mb-12 text-center">Resultados de Engenharia Real</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 grid-rows-2 gap-6 h-auto md:h-[600px]">
            <div className="md:col-span-8 bg-white p-8 rounded-2xl border border-outline-variant flex flex-col justify-between overflow-hidden relative">
              <div>
                <span className="text-primary font-bold text-sm uppercase tracking-widest mb-4 block">Shift-Left Testing</span>
                <h3 className="text-3xl font-bold mb-4">Qualidade antes do Código</h3>
                <p className="text-on-surface-variant max-w-md">Antecipe a descoberta de erros lógicos e de design antes mesmo de começar o desenvolvimento. Reduza o custo de correção em até 10x.</p>
              </div>
              <div className="mt-8 bg-surface-container rounded-lg p-4 font-code text-sm text-secondary">
                <div className="flex gap-2 mb-2"><span className="text-error">Feature:</span> Autenticação Segura</div>
                <div className="flex gap-2"><span className="text-primary">Scenario:</span> Login com múltiplos fatores</div>
                <div className="pl-4 opacity-70">Given que o usuário está na tela de login...</div>
              </div>
            </div>
            <div className="md:col-span-4 bg-primary p-8 rounded-2xl flex flex-col justify-center text-on-primary">
              <div className="text-5xl font-extrabold mb-2">90%</div>
              <div className="text-xl font-semibold opacity-90">Redução no Tempo de Escrita</div>
              <p className="mt-4 opacity-70">Automatize a criação de documentos de teste e foque no que realmente importa: a estratégia.</p>
            </div>
            <div className="md:col-span-4 bg-white p-8 rounded-2xl border border-outline-variant flex flex-col items-start">
              <div className="w-12 h-12 bg-tertiary-fixed rounded-lg flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-on-tertiary-fixed" data-icon="hub">hub</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Alinhamento de Time</h3>
              <p className="text-on-surface-variant text-sm">Uma única fonte de verdade para Product Owners, Designers e QA.</p>
            </div>
            <div className="md:col-span-8 bg-white p-8 rounded-2xl border-l-4 border-l-[#00D37F] border-y border-r border-outline-variant flex items-center gap-8">
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2 italic">Insights Gerados por Agente</h3>
                <p className="text-on-surface-variant text-sm">"Detectamos que a regra de negócio para 'Esqueci Senha' na história US-45 não possui um cenário de erro correspondente no protótipo atual."</p>
              </div>
              <div className="hidden sm:block">
                <span className="material-symbols-outlined text-[#00D37F] text-5xl" data-icon="verified_user">verified_user</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-surface text-center px-6">
        <div className="max-w-3xl mx-auto p-12 bg-primary rounded-[32px] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <h2 className="text-h1 font-h1 text-white mb-6">Pronto para elevar sua barra de qualidade?</h2>
            <p className="text-on-primary-container text-lg mb-10 opacity-90">Junte-se a times de engenharia de elite que já utilizam LiraQuality para acelerar seus ciclos de entrega.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => navigate('/login')} className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-on-primary-container transition-colors shadow-lg">Começar Agora Grátis</button>
              <button className="bg-primary-container text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors">Agendar Demo</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-12 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-8 font-inter text-sm text-slate-500 dark:text-slate-400">
          <div className="flex flex-col gap-4">
            <div className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-sm">bolt</span>
              </div>
              LiraQuality
            </div>
            <p className="max-w-xs">© 2024 LiraQuality AI. Projetado para máxima confiabilidade.</p>
          </div>
          <div className="flex flex-wrap md:justify-end gap-6">
            <a className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#">Documentação</a>
            <a className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#">Política de Privacidade</a>
            <a className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#">Termos de Serviço</a>
            <a className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#">Segurança</a>
            <a className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#">Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
