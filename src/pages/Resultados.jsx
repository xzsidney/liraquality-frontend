import React from 'react';
import Layout from '../components/Layout';

const Resultados = () => {
  return (
    <Layout title="Resultados da Análise Inteligente">
      <div className="max-w-7xl mx-auto w-full space-y-8">
        {/* Status Summary Section */}
        <section className="flex justify-between items-center bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#00D37F]/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-[#00D37F]" data-icon="check_circle">check_circle</span>
            </div>
            <div>
              <h2 className="font-h2 text-h2 text-on-surface">Análise concluída com 98% de cobertura</h2>
              <p className="font-body-md text-body-md text-slate-500">O agente Lira AI processou 12 requisitos de negócio e gerou 8 cenários Gherkin otimizados.</p>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 rounded-full bg-[#00D37F]/10 text-[#00D37F] font-label-sm text-label-sm">Sucesso</span>
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-600 font-label-sm text-label-sm">Certificado por IA</span>
          </div>
        </section>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-12 gap-gutter">
          {/* Gherkin Box (Left Column) */}
          <div className="col-span-12 lg:col-span-8 space-y-4">
            <div className="bg-[#0A2540] rounded-xl shadow-lg overflow-hidden border border-slate-800 flex flex-col h-full">
              <div className="bg-slate-900 px-6 py-3 border-b border-slate-800 flex justify-between items-center">
                <span className="font-code text-code text-slate-400">test_login_workflow.feature</span>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                </div>
              </div>
              <div className="p-8 flex-1">
                <pre className="font-code text-code leading-relaxed text-blue-100">
<span className="text-purple-400">Funcionalidade:</span> Login do Usuário{"\n"}
<span className="text-purple-400">  Cenário:</span> Login com sucesso{"\n"}
<span className="text-green-400">    Dado</span> que o usuário está na tela de login{"\n"}
<span className="text-green-400">    E</span> preenche o campo "email" com "usuario@lira.ai"{"\n"}
<span className="text-green-400">    E</span> preenche o campo "senha" com "S3cur3P@ssw0rd!"{"\n"}
<span className="text-green-400">    Quando</span> clica no botão "Entrar"{"\n"}
<span className="text-green-400">    Então</span> deve ser redirecionado para o dashboard principal{"\n"}
<span className="text-green-400">    E</span> deve visualizar a mensagem de boas-vindas{"\n\n"}
<span className="text-purple-400">  Cenário:</span> Falha no login por senha inválida{"\n"}
<span className="text-green-400">    Dado</span> que o usuário está na tela de login{"\n"}
<span className="text-green-400">    Quando</span> tenta logar com credenciais inválidas{"\n"}
<span className="text-green-400">    Então</span> o sistema deve exibir o alerta "Credenciais incorretas"
                </pre>
              </div>
            </div>
          </div>

          {/* Business Rules Validation (Right Column) */}
          <div className="col-span-12 lg:col-span-4 space-y-gutter">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm success-accent h-full">
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-blue-600" data-icon="fact_check">fact_check</span>
                <h3 className="font-h3 text-h3 text-on-surface">Regras de Negócio</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex flex-col gap-1 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="font-label-sm text-label-sm text-blue-600">BR-001</span>
                  <span className="font-body-md text-body-md font-semibold text-on-surface">Campo Nome: Apenas alfanuméricos</span>
                  <p className="text-xs text-slate-500">Validação via regex no front-end e back-end.</p>
                </li>
                <li className="flex flex-col gap-1 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="font-label-sm text-label-sm text-blue-600">BR-002</span>
                  <span className="font-body-md text-body-md font-semibold text-on-surface">Limite de caracteres: 50</span>
                  <p className="text-xs text-slate-500">Truncamento automático no banco de dados.</p>
                </li>
                <li className="flex flex-col gap-1 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="font-label-sm text-label-sm text-blue-600">BR-003</span>
                  <span className="font-body-md text-body-md font-semibold text-on-surface">Sessão: Time-out de 30 min</span>
                  <p className="text-xs text-slate-500">Invalidação de token JWT após inatividade.</p>
                </li>
                <li className="flex flex-col gap-1 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="font-label-sm text-label-sm text-blue-600">BR-004</span>
                  <span className="font-body-md text-body-md font-semibold text-on-surface">Password: Mínimo 8 caracteres</span>
                  <p className="text-xs text-slate-500">Exige letras maiúsculas, minúsculas e números.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <footer className="flex justify-between items-center bg-white p-6 rounded-xl border border-slate-200 shadow-sm mt-xl">
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-[#E6EBF1] text-[#0A2540] rounded-lg font-semibold hover:bg-slate-50 transition-colors">
              <span className="material-symbols-outlined text-sm" data-icon="content_copy">content_copy</span>
              Copiar Gherkin
            </button>
            <button onClick={() => window.location.href='/dashboard'} className="flex items-center gap-2 px-6 py-2.5 bg-white border border-[#E6EBF1] text-[#0A2540] rounded-lg font-semibold hover:bg-slate-50 transition-colors">
              <span className="material-symbols-outlined text-sm" data-icon="refresh">refresh</span>
              Nova Análise
            </button>
          </div>
          <button className="flex items-center gap-2 px-8 py-2.5 bg-[#0061FF] text-white rounded-lg font-semibold shadow-lg hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-sm" data-icon="rocket_launch" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
            Exportar para Jira/Xray
          </button>
        </footer>

        {/* Background Aesthetic Image (Decorative) */}
        <div className="mt-xl h-64 rounded-2xl overflow-hidden relative group">
          <img 
            className="w-full h-full object-cover grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
            alt="Dashboard Background" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqr0Hrb8NRW66V21o0Tza303wkhZU0FDocvdwZe7Gk-PCwCirjITOI24Htz-VUEM38UtCbntbYYB13SmCPdNwmxwosanU8XQ7UCuvhRY_mJ4OlxW_Ggq3wDF-2qcEzVGzO1g41HdAbGwePFEN__QIKRvHVahswlBOVFMNJ9zVV9j7mSRcAIz81cD16PUvO3ZwVn_HAK_ziLJBZgrc4BXjyn_rsTbyi-IS3kM5LaOTjhzZ6Vzj6RgNMv0BF_TYNWiWFJRTFR6sbrTZ-" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-8">
            <div className="text-white">
              <p className="font-h3 text-h3">Insights Inteligentes Lira</p>
              <p className="font-body-md text-body-md opacity-80">Nosso agente de IA monitora continuamente seus requisitos de negócio para garantir a máxima cobertura de testes.</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Resultados;
