import React from 'react';
import { useNavigate } from 'react-router-dom';

const AulaQA = () => {
  const navigate = useNavigate();

  const scrollToChapter = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-body-lg text-on-surface">
      {/* Top Bar */}
      <nav className="fixed top-0 w-full z-50 bg-white border-b border-slate-200 shadow-sm h-16 flex items-center px-6">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-semibold mr-8">
          <span className="material-symbols-outlined">arrow_back</span>
          Voltar
        </button>
        <div className="font-bold text-lg text-slate-900 flex items-center gap-2">
          <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-sm">school</span>
          </div>
          Lira Academy
        </div>
      </nav>

      <div className="pt-16 max-w-7xl mx-auto flex">
        {/* Sidebar Index */}
        <aside className="w-64 fixed h-[calc(100vh-4rem)] overflow-y-auto border-r border-slate-200 bg-slate-50/50 p-6 hidden md:block">
          <h3 className="font-h3 text-sm text-slate-400 uppercase tracking-widest mb-4">Índice</h3>
          <ul className="space-y-4">
            <li><button onClick={() => scrollToChapter('intro')} className="text-left text-sm font-medium text-slate-600 hover:text-blue-600">Introdução: O Novo Cenário do QA</button></li>
            <li><button onClick={() => scrollToChapter('cap1')} className="text-left text-sm font-medium text-slate-600 hover:text-blue-600">Capítulo 1: Os Três Perfis do QA</button></li>
            <li><button onClick={() => scrollToChapter('cap2')} className="text-left text-sm font-medium text-slate-600 hover:text-blue-600">Capítulo 2: Domínio de Produto</button></li>
            <li><button onClick={() => scrollToChapter('cap3')} className="text-left text-sm font-medium text-slate-600 hover:text-blue-600">Capítulo 3: O Diálogo com o Código</button></li>
            <li><button onClick={() => scrollToChapter('cap4')} className="text-left text-sm font-medium text-slate-600 hover:text-blue-600">Capítulo 4: O Arsenal do QA</button></li>
            <li><button onClick={() => scrollToChapter('cap5')} className="text-left text-sm font-medium text-slate-600 hover:text-blue-600">Capítulo 5: Mão na Massa</button></li>
            <li><button onClick={() => scrollToChapter('cap6')} className="text-left text-sm font-medium text-slate-600 hover:text-blue-600">Capítulo 6: O Checklist</button></li>
            <li><button onClick={() => scrollToChapter('cap7')} className="text-left text-sm font-medium text-slate-600 hover:text-blue-600">Capítulo 7: Exemplo Real</button></li>
            <li><button onClick={() => scrollToChapter('cap8')} className="text-left text-sm font-medium text-slate-600 hover:text-blue-600">Capítulo 8: A Automação</button></li>
            <li><button onClick={() => scrollToChapter('cap9')} className="text-left text-sm font-medium text-slate-600 hover:text-blue-600">Capítulo 9: O Primeiro BUG</button></li>
          </ul>
        </aside>

        {/* Content */}
        <main className="flex-1 md:ml-64 p-8 lg:p-12">
          <div className="max-w-4xl mx-auto bg-white p-8 lg:p-12 rounded-2xl shadow-sm border border-slate-200">
            
            <div className="text-center mb-12 border-b border-slate-200 pb-10">
              <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold text-primary bg-primary-container/20 rounded-full uppercase tracking-wider">E-book Oficial</span>
              <h1 className="font-h1 text-4xl text-slate-900 tracking-tight">Engenharia de Qualidade 4.0</h1>
            </div>

            <section id="intro" className="mb-12">
              <h2 className="font-h2 text-2xl text-slate-800 mb-6 border-l-4 border-primary pl-4">Introdução: O Novo Cenário do QA</h2>
              <h3 className="font-bold text-lg text-slate-700 mt-6 mb-3">O Mito do "Açougueiro de Software"</h3>
              <p className="text-slate-600 leading-relaxed mb-4">Durante muito tempo, o mercado rotulou o profissional de qualidade como aquele que apenas "caça" erros ou executa roteiros engessados após o sistema estar pronto. Essa visão reativa gera gargalos, atrasa entregas e aumenta o custo de desenvolvimento.</p>
              <p className="text-slate-600 leading-relaxed mb-4">Em 2026, a Engenharia de Qualidade vai muito além de encontrar bugs em uma tela.</p>

              <h3 className="font-bold text-lg text-slate-700 mt-6 mb-3">Qualidade é Prevenção</h3>
              <p className="text-slate-600 leading-relaxed mb-4">O verdadeiro papel do especialista em qualidade é prevenir falhas antes que elas cheguem à produção. Ao entender a regra de negócio do produto, você atua de forma proativa na análise dos requisitos, garantindo que o sistema seja desenvolvido da maneira correta desde a primeira linha de código.</p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
                <li><strong>Visão Sistêmica:</strong> Você antecipa cenários de exceção, como falhas de integração ou comportamento incorreto em cálculos críticos.</li>
                <li><strong>Documentação Viva:</strong> Ao estruturar os cenários de teste, você cria um mapa claro que orienta tanto os negócios quanto o desenvolvimento.</li>
                <li><strong>Segurança e Confiabilidade:</strong> Você protege o sistema contra vulnerabilidades, como injeção de scripts, garantindo resiliência e boas práticas.</li>
              </ul>
            </section>

            <section id="cap1" className="mb-12">
              <h2 className="font-h2 text-2xl text-slate-800 mb-6 border-l-4 border-primary pl-4">Capítulo 1: Os Três Perfis do QA – Onde você está?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">No mercado atual, o profissional de qualidade não pode mais ser visto apenas como alguém que "procura erros". A evolução da tecnologia exige que o QA atue como um parceiro estratégico.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-blue-700 mb-2">1. O Testador Manual</h4>
                  <p className="text-sm text-slate-600">O perfil de entrada. Foco na execução de casos de teste escritos por terceiros e na validação visual. Essencial em fases exploratórias, mas o mercado está reduzindo a busca por profissionais que apenas executam.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-blue-700 mb-2">2. O Automatizador</h4>
                  <p className="text-sm text-slate-600">Utiliza linguagens de programação para criar scripts que executam testes repetitivos. A armadilha: criar automação sem estratégia gera código que precisará de manutenção constante.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 bg-blue-50/50 border-blue-200">
                  <h4 className="font-bold text-blue-700 mb-2">3. Engenheiro de Processos</h4>
                  <p className="text-sm text-slate-600">O topo da carreira. Questiona requisitos, analisa riscos técnicos e garante a qualidade em cada etapa (Shift-Left Testing). É o perfil que domina a regra de negócio.</p>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg my-6">
                <p className="text-sm text-yellow-800"><strong>Dica do Especialista:</strong> Não se apegue ao nome do cargo. Se você é um Analista de Testes que entende o fluxo do dinheiro no banco onde trabalha e previne erros na regra de negócio antes do código ser escrito, você já está atuando como um Engenheiro.</p>
              </div>
            </section>

            <section id="cap2" className="mb-12">
              <h2 className="font-h2 text-2xl text-slate-800 mb-6 border-l-4 border-primary pl-4">Capítulo 2: Domínio de Produto – O Diferencial Estratégico</h2>
              <p className="text-slate-600 leading-relaxed mb-4">Muitos profissionais acreditam que ser um bom QA se resume a dominar ferramentas de automação. No entanto, o maior diferencial competitivo de um engenheiro de qualidade é a sua capacidade de entender o produto e as regras de negócio.</p>
              
              <h3 className="font-bold text-lg text-slate-700 mt-6 mb-3">Como mapear a Regra de Negócio</h3>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
                <li><strong>Análise de Requisitos:</strong> Questionar o que acontece nos cenários de exceção, não apenas no "caminho feliz".</li>
                <li><strong>Diálogo com Stakeholders:</strong> Conversar com o Product Owner (PO) para entender a dor que aquela funcionalidade resolve.</li>
                <li><strong>Matriz de Decisão:</strong> Mapear todas as combinações possíveis de entradas e os resultados esperados.</li>
              </ul>
            </section>

            <section id="cap3" className="mb-12">
              <h2 className="font-h2 text-2xl text-slate-800 mb-6 border-l-4 border-primary pl-4">Capítulo 3: O Diálogo com o Código – Entendendo a Lógica</h2>
              <p className="text-slate-600 leading-relaxed mb-4">Para ser um Engenheiro de Qualidade completo, você não precisa ser um desenvolvedor sênior, mas precisa falar a mesma língua que eles. Entender a lógica por trás do que está sendo construído permite que você questione a estrutura do sistema.</p>
              
              <h3 className="font-bold text-lg text-slate-700 mt-6 mb-3">Questionando a Estrutura (White Box Thinking)</h3>
              <p className="text-slate-600 leading-relaxed mb-4">Mesmo sem escrever o código, o QA deve participar de Code Reviews perguntando:</p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
                <li>Como as exceções são tratadas neste método?</li>
                <li>Existe validação para dados nulos ou vazios na entrada dessa função?</li>
                <li>Essa lógica de negócio está no lugar certo ou pode impactar outras partes do sistema?</li>
              </ul>
            </section>

            <section id="cap4" className="mb-12">
              <h2 className="font-h2 text-2xl text-slate-800 mb-6 border-l-4 border-primary pl-4">Capítulo 4: O Arsenal do QA – Ferramentas e Gestão</h2>
              <p className="text-slate-600 leading-relaxed mb-4">Para garantir que a qualidade seja mensurável e repetível, o Engenheiro de Qualidade deve dominar as ferramentas que organizam o caos do desenvolvimento.</p>
              
              <div className="overflow-x-auto my-6">
                <table className="min-w-full text-sm text-left text-slate-600 border border-slate-200 rounded-lg">
                  <thead className="bg-slate-100 text-slate-800">
                    <tr>
                      <th className="px-4 py-3 font-semibold border-b">Elemento</th>
                      <th className="px-4 py-3 font-semibold border-b">Função no Arsenal</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="px-4 py-3 font-medium">Plano de Teste</td>
                      <td className="px-4 py-3">Define o escopo, o que será testado e os critérios de aceitação.</td>
                    </tr>
                    <tr className="border-b">
                      <td className="px-4 py-3 font-medium">Caso de Teste (CT)</td>
                      <td className="px-4 py-3">O passo a passo detalhado para validar uma funcionalidade específica.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium">Suíte de Teste</td>
                      <td className="px-4 py-3">Um agrupamento de casos de teste (ex: Suíte de Regressão).</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="cap5" className="mb-12">
              <h2 className="font-h2 text-2xl text-slate-800 mb-6 border-l-4 border-primary pl-4">Capítulo 5: Mão na Massa – Criando Cenários</h2>
              <p className="text-slate-600 leading-relaxed mb-4">Existem duas formas principais de documentar seus passos de teste. A escolha depende da maturidade do time:</p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
                <li><strong>Step-by-Step (Passo a Passo):</strong> Uma lista numerada de ações. Direto e excelente para testes manuais rápidos.</li>
                <li><strong>BDD / Gherkin (Dado/Quando/Então):</strong> Linguagem natural estruturada que foca no comportamento. É a base para a automação e facilita a comunicação.</li>
              </ul>
            </section>

            <section id="cap6" className="mb-12">
              <h2 className="font-h2 text-2xl text-slate-800 mb-6 border-l-4 border-primary pl-4">Capítulo 6: O Checklist – Guia de Sobrevivência</h2>
              <p className="text-slate-600 leading-relaxed mb-6">Ter um roteiro claro do que validar garante que nenhuma funcionalidade passe despercebida.</p>
              
              <div className="bg-slate-800 text-slate-100 p-6 rounded-xl font-code text-sm">
                <h4 className="text-blue-400 font-bold mb-4 font-sans text-lg">💡 Principais Validações (Resumo)</h4>
                <ul className="space-y-3">
                  <li><span className="text-green-400">✔</span> <strong>CRUD:</strong> Salvar vazio, salvar preenchido, filtros múltiplos, deleção segura.</li>
                  <li><span className="text-green-400">✔</span> <strong>Campos de Texto:</strong> Script Injection, HTML injection, limite máximo de caracteres.</li>
                  <li><span className="text-green-400">✔</span> <strong>Monetários:</strong> Casas decimais corretas, inserção de cifrão e percentual.</li>
                  <li><span className="text-green-400">✔</span> <strong>Datas:</strong> Datas inválidas (ex: 31/02), Copy & Paste, intervalos coerentes.</li>
                </ul>
              </div>
            </section>

            <section id="cap7" className="mb-12">
              <h2 className="font-h2 text-2xl text-slate-800 mb-6 border-l-4 border-primary pl-4">Capítulo 7: Exemplo Real – A Validação Primária</h2>
              <p className="text-slate-600 leading-relaxed mb-4">Abaixo, apresentamos a regra de negócio em formato BDD para a tela de acesso de um Banco Digital:</p>
              
              <div className="bg-[#0A2540] rounded-xl overflow-hidden mb-6">
                <div className="bg-slate-900 px-4 py-2 border-b border-slate-800">
                  <span className="font-code text-xs text-slate-400">login_banco.feature</span>
                </div>
                <div className="p-6">
                  <pre className="font-code text-sm leading-relaxed text-blue-100 whitespace-pre-wrap">
<span className="text-purple-400">Funcionalidade:</span> Autenticação de Usuário no Banco Digital

<span className="text-purple-400">Cenário 1:</span> Login com sucesso (Caminho Feliz)
<span className="text-green-400">  Dado</span> que o usuário está na tela de login do Banco Digital
<span className="text-green-400">  E</span> que possui um CPF e senha eletrônica válidos
<span className="text-green-400">  Quando</span> o usuário preencher o campo "CPF" com um CPF válido
<span className="text-green-400">  E</span> preencher o campo "SENHA" corretamente
<span className="text-green-400">  E</span> clicar no botão "Acessar"
<span className="text-green-400">  Então</span> o sistema deve autenticar o usuário e redirecioná-lo para a Dashboard.
                  </pre>
                </div>
              </div>
            </section>

            <section id="cap8" className="mb-12">
              <h2 className="font-h2 text-2xl text-slate-800 mb-6 border-l-4 border-primary pl-4">Capítulo 8: A Automação dos Cenários</h2>
              <p className="text-slate-600 leading-relaxed mb-4">A automação é apenas mais um passo do processo, onde você utiliza uma ferramenta para validar o sistema no lugar da execução manual. Frameworks como <strong>Selenium</strong> e <strong>Playwright</strong> são líderes de mercado.</p>
              
              <h3 className="font-bold text-lg text-slate-700 mt-6 mb-3">O que todos têm em comum:</h3>
              <ul className="list-decimal pl-6 text-slate-600 space-y-2 mb-6">
                <li>Como pegar o elemento na tela (preferência por seletores CSS e atributos de teste).</li>
                <li>O que fazer com o elemento (Validação de texto, input).</li>
                <li>Validação com Asserções (Asserts).</li>
              </ul>
            </section>

            <section id="cap9" className="mb-12">
              <h2 className="font-h2 text-2xl text-slate-800 mb-6 border-l-4 border-primary pl-4">Capítulo 9: O Primeiro BUG</h2>
              <p className="text-slate-600 leading-relaxed mb-4">A comunicação é a chave do sucesso no relato de defeitos. Um relato mal estruturado gera retrabalho. Divida seu relato em 3 partes essenciais:</p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
                <li><strong>Título (O Resumo Executivo):</strong> Onde e o quê. Ex: "Na tela de login, o sistema apresenta caracteres estranhos no campo login."</li>
                <li><strong>Descrição (Detalhes Técnicos):</strong> Caminho percorrido para reproduzir.</li>
                <li><strong>Evidência:</strong> Prints ou vídeos (sempre mostrando a URL e a Data/Hora da máquina).</li>
              </ul>
              
              <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg mt-8">
                <p className="text-sm text-green-800"><strong>Parabéns!</strong> Ao absorver estes conceitos, você deixou de ser um mero testador para se tornar um verdadeiro Engenheiro de Qualidade, preparado para agregar valor desde a concepção do produto.</p>
              </div>
            </section>

          </div>
        </main>
      </div>
    </div>
  );
};

export default AulaQA;
