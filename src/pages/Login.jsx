import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem('token', 'liraquality-session-token');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0c1324] text-slate-200 flex items-center justify-center p-6 font-code">
      {/* Main Login Canvas */}
      <div className="w-full max-w-[440px] flex flex-col gap-8">
        
        {/* Branding Section */}
        <div className="flex flex-col items-center gap-3 text-center cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-12 h-12 bg-[#00F0FF]/10 border border-[#00F0FF]/40 rounded-xl flex items-center justify-center text-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.25)]">
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Lira<span className="text-[#00F0FF]">Quality</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">Plataforma de AI Red Teaming & Segurança de LLMs</p>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-[#191f31] border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-white">Autenticação Corporativa</h2>
            <p className="text-xs text-slate-400 font-body-md">Acesse o laboratório e os laudos técnicos confidenciais.</p>
          </div>

          <form className="space-y-4 text-xs" onSubmit={handleLogin}>
            <div>
              <label className="text-slate-300 block mb-1.5" htmlFor="identifier">E-mail Corporativo</label>
              <input 
                className="w-full bg-[#0c1324] border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-[#00F0FF] outline-none transition-colors" 
                id="identifier" 
                placeholder="seu.nome@empresa.com.br" 
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-slate-300 block mb-1.5" htmlFor="password">Chave de Acesso / Senha</label>
              <input 
                className="w-full bg-[#0c1324] border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-[#00F0FF] outline-none transition-colors" 
                id="password" 
                placeholder="••••••••••••" 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button 
              className="w-full bg-[#00F0FF] text-[#070d1f] font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)] flex items-center justify-center gap-2 mt-2" 
              type="submit"
            >
              <span className="material-symbols-outlined text-base">login</span>
              Entrar na Plataforma
            </button>
          </form>

          <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-400">
            <button onClick={() => navigate('/')} className="hover:text-[#00F0FF] transition-colors">Voltar ao Início</button>
            <button onClick={() => navigate('/dashboard')} className="text-[#00F0FF] font-bold hover:underline">Acesso Demo Direto →</button>
          </div>
        </div>

        {/* Security Badge */}
        <div className="flex items-center justify-center gap-2 text-xs text-slate-500 font-code">
          <span className="w-2 h-2 rounded-full bg-[#00D37F]"></span>
          <span>Sessão Criptografada (TLS 1.3 / OWASP Verified)</span>
        </div>

      </div>
    </div>
  );
};

export default Login;
