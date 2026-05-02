import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const Dashboard = () => {
  const [jiraText, setJiraText] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulação de delay da API
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    navigate('/dashboard/resultados');
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="font-h1 text-h1 text-on-surface">Nova Análise de Qualidade</h2>
            <p className="text-on-surface-variant font-body-md mt-1">Utilize IA para transformar histórias de usuário em cenários de teste automatizados.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <img alt="Team Member" className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAR9PGFGbpjK5ahQHy56-E3tgjgiLdBeNhQA96zEAabwyAYd9Px5iCXDVK6nP7XhR9YVfb1_bA0LIIWYLXnm8ejSmsqj5TfAAqj2Tj7S-7ATlLdiMZ7_6d82SMx6hE894cxTjszjYRNAjPs3uy688ald0EYymcNGTc0eCSZd9-OIMxQJ_jHXlPXcGl0CuNF86qN8EA69z32Bt6VngycY14fvg_sPKhTeNZe-1wooT27EaEVGDEjY_8E5c-xiQHMfCoQC14RFQnv3lO9" />
              <img alt="Team Member" className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJ0v05eS688ICjL4R5DbJw-NWwoelm3S5_D_XvVlMgrVNiWW8FZ2FBoOzyEN1z04afdv6MNIXg8jk-DolIFUcTcLzwzAhVbc0Rn2VvzlGWkAldoGFh5oGL-Wuv6lBTwU20gLtthZjW-Q30zuo7XTFkN92sQz_QtAlnowNYeKRWNjdDoBP2Nj9vbLA8fej4hNMTz3Rh4Gw5ZMKDQNqM87RaQYXzEb2k_JO70fPzeEmLbgOiYdMF6LnIpGtXQf16dp-Vijbf3lsEgsmu" />
              <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold">+4</div>
            </div>
            <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Time de QA Ativo</span>
          </div>
        </div>

        <form onSubmit={handleGenerate}>
          <div className="bento-grid">
            {/* Section 1: User Story */}
            <div className="col-span-12 lg:col-span-7 space-y-6">
              <div className="bg-white rounded-xl border border-[#E6EBF1] shadow-[0px_4px_6px_rgba(10,37,64,0.05)] p-6 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <span className="material-symbols-outlined text-primary">description</span>
                  </div>
                  <h3 className="font-h3 text-h3">História do Usuário</h3>
                </div>
                <label className="font-label-sm text-label-sm text-on-surface-variant mb-2 block uppercase tracking-wider">Cole aqui a história do usuário do Jira</label>
                <textarea 
                  className="w-full h-64 bg-white border border-slate-200 rounded-lg p-4 font-body-md focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors outline-none resize-none placeholder:text-slate-400 shadow-sm" 
                  placeholder="Como um usuário autenticado, eu quero visualizar meu extrato mensal para que eu possa controlar meus gastos..."
                  value={jiraText}
                  onChange={(e) => setJiraText(e.target.value)}
                  required
                />
                <div className="mt-2 flex justify-between items-center text-[11px] text-slate-400 font-medium">
                  <span>Suporta formatos Gherkin e Markdown</span>
                  <span>{jiraText.length} / 2000 caracteres</span>
                </div>
              </div>
              
              {/* Section 2: UI Prototype */}
              <div className="bg-white rounded-xl border border-[#E6EBF1] shadow-[0px_4px_6px_rgba(10,37,64,0.05)] p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <span className="material-symbols-outlined text-primary">image</span>
                  </div>
                  <h3 className="font-h3 text-h3">Protótipo da Interface</h3>
                </div>
                <label className="border-2 border-dashed border-slate-300 rounded-xl py-12 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 hover:border-brand-blue transition-colors cursor-pointer group">
                  <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform text-slate-400 group-hover:text-brand-blue">
                    <span className="material-symbols-outlined text-3xl">cloud_upload</span>
                  </div>
                  <p className="font-body-lg text-slate-700 font-medium">Arraste o print da tela ou clique para fazer upload</p>
                  <p className="text-slate-500 font-label-sm mt-2">Formatos aceitos: PNG, JPG ou Figma Link (máx. 10MB)</p>
                  <input type="file" className="hidden" accept="image/*" />
                </label>
              </div>
            </div>

            {/* Sidebar: Tips & Shifts */}
            <div className="col-span-12 lg:col-span-5 space-y-6">
              <div className="bg-white rounded-xl border border-[#E6EBF1] shadow-[0px_4px_6px_rgba(10,37,64,0.05)] overflow-hidden">
                <div className="bg-primary-container p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-on-primary-container text-xl">tips_and_updates</span>
                    <h4 className="font-h3 text-h3 text-on-primary-container">Shift-Left Testing</h4>
                  </div>
                  <p className="text-on-primary-container/80 text-sm leading-relaxed">
                    Mover os testes para o início do ciclo de desenvolvimento reduz custos e acelera a entrega. O LiraQuality antecipa falhas analisando requisitos antes mesmo da primeira linha de código ser escrita.
                  </p>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex gap-4 p-4 rounded-lg bg-surface-container border border-outline-variant/30">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <div>
                      <p className="font-bold text-sm text-on-surface">Detecção Precoce</p>
                      <p className="text-xs text-on-surface-variant mt-1">Identifique ambiguidades no Jira antes do desenvolvimento.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-lg bg-surface-container border border-outline-variant/30">
                    <span className="material-symbols-outlined text-primary">hub</span>
                    <div>
                      <p className="font-bold text-sm text-on-surface">Alinhamento Técnico</p>
                      <p className="text-xs text-on-surface-variant mt-1">Garanta que o protótipo e a história estão em sintonia total.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Context Card */}
              <div className="bg-white rounded-xl border-l-4 border-[#00D37F] border-y border-r border-[#E6EBF1] shadow-[0px_4px_6px_rgba(10,37,64,0.05)] p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-2 py-1 bg-[#00D37F]/10 text-[#00D37F] font-bold text-[10px] rounded uppercase tracking-widest">AI Status</span>
                  <span className="material-symbols-outlined text-slate-300">more_horiz</span>
                </div>
                <h4 className="font-h3 text-h3 mb-2">Motor Lira v2.4</h4>
                <p className="text-sm text-on-surface-variant">Pronto para processar linguagens naturais e componentes visuais. Latência estimada: &lt; 15s.</p>
              </div>

              <div className="relative rounded-xl overflow-hidden h-48 border border-[#E6EBF1]">
                <img alt="Data Visualization" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDv7dCx2sASzmp6uV__YfzdFshXPcsI-j1cIDq9FQKYYuzIgf7gtVmGunANpYAFpO3y84MfUYUbmpxcGh-BGVcXUhz1fxdey2tEsvrYOAAIRcJOjdEA8gYTnOUxUVCRHpk5n49eogvmUn9FN3AWoWXs3ClEbTvcAIfNXjFIxPDsA-yiiOEh-_cxy8VyvvOWUmnYUk8YMI1tIV-v8kJtJv5iZU2EqaFAgcOGl1nZHJhU0zjpemnkayZrrmmCXILpjrK_VPiEt5MRhoQE" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-4">
                  <p className="text-white text-xs font-medium">98% de precisão nos últimos 500 cenários gerados.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Primary Action */}
          <div className="mt-12 flex flex-col items-center justify-center space-y-4">
            <button type="submit" disabled={loading} className="bg-primary hover:bg-primary-container text-on-primary py-5 px-10 rounded-full font-h2 text-h2 flex items-center gap-4 shadow-xl hover:scale-105 transition-all group">
              <span className="material-symbols-outlined text-3xl group-hover:rotate-12 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              {loading ? 'Processando via AI...' : 'Gerar Cenários de Teste'}
            </button>
            <p className="text-on-surface-variant font-label-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">security</span>
              Seus dados são processados de forma privada e segura.
            </p>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default Dashboard;
