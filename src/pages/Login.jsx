import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { identifier, password });
    localStorage.setItem('token', 'fake-jwt-token');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-md">
      {/* Main Login Canvas */}
      <div className="w-full max-w-[440px] flex flex-col gap-lg">
        {/* Branding Section */}
        <div className="flex flex-col items-center gap-base">
          <div className="flex items-center gap-sm">
            <div className="bg-brand-blue rounded-lg p-2 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[28px]" data-icon="terminal">terminal</span>
            </div>
            <h1 className="font-h1 text-h1 text-slate-dark tracking-tight">LiraQuality</h1>
          </div>
          <p className="font-body-md text-body-md text-outline">Plataforma Inteligente de Engenharia de Qualidade</p>
        </div>
        {/* Login Card */}
        <div className="bg-white border border-slate-border rounded-xl p-lg shadow-soft">
          <div className="flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <h2 className="font-h2 text-h2 text-slate-dark">Bem-vindo</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">Acesse sua conta para gerenciar testes e automações.</p>
            </div>
            <form className="flex flex-col gap-md" onSubmit={handleLogin}>
              {/* Email/Username Field */}
              <div className="flex flex-col gap-xs">
                <label className="font-label-sm text-label-sm text-slate-dark" htmlFor="identifier">Email ou Username</label>
                <input 
                  className="w-full bg-white border border-slate-border rounded-lg px-4 py-3 font-body-md text-body-md focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-colors" 
                  id="identifier" 
                  name="identifier" 
                  placeholder="ex@empresa.com" 
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />
              </div>
              {/* Password Field */}
              <div className="flex flex-col gap-xs">
                <div className="flex justify-between items-center">
                  <label className="font-label-sm text-label-sm text-slate-dark" htmlFor="password">Senha</label>
                </div>
                <div className="relative">
                  <input 
                    className="w-full bg-white border border-slate-border rounded-lg pl-4 pr-10 py-3 font-body-md text-body-md focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-colors" 
                    id="password" 
                    name="password" 
                    placeholder="••••••••" 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors" type="button">
                    <span className="material-symbols-outlined text-[20px]" data-icon="visibility">visibility</span>
                  </button>
                </div>
              </div>
              {/* Primary Action */}
              <button className="w-full bg-brand-blue text-white font-body-lg text-body-lg font-semibold py-3 rounded-lg hover:bg-blue-700 active:opacity-80 transition-all shadow-sm flex items-center justify-center gap-2" type="submit">
                Acessar LiraQuality
                <span className="material-symbols-outlined text-[18px]" data-icon="login">login</span>
              </button>
            </form>
            {/* Divider */}
            <div className="flex items-center gap-md py-xs">
              <div className="h-[1px] flex-grow bg-slate-border"></div>
              <span className="font-label-sm text-label-sm text-outline uppercase tracking-widest">Suporte</span>
              <div className="h-[1px] flex-grow bg-slate-border"></div>
            </div>
            {/* Secondary Links */}
            <div className="flex flex-col gap-sm items-center">
              <a className="font-body-md text-body-md text-brand-blue hover:underline" href="#">Esqueci minha senha</a>
              <div className="flex gap-xs items-center">
                <span className="font-body-md text-body-md text-on-surface-variant">Não possui uma conta?</span>
                <a className="font-body-md text-body-md text-brand-blue font-semibold hover:underline" href="#">Criar nova conta</a>
              </div>
            </div>
          </div>
        </div>
        {/* System Status Placeholder Image */}
        <div className="rounded-xl overflow-hidden border border-slate-border shadow-soft relative group">
          <img 
            className="w-full h-24 object-cover" 
            alt="System Status" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg4o22bNGJLOnh_CXEDvyxH5fZaj1ub67bBxly2uE2xVlu1qhcl7oatej2giS33bDg2UG07I_s747-aeOKm-Erb3krpd2LTuA-AuRgxSiiTzgcXkJKpkOrpDtZNzySh1uLhkUkXZcykuLsGWGofJyFDRL6Nhg3kVm-UUkkWdM5yZegOhy9gn_zqTlT8jfTTTLsT0t5Br8dk0DlMMRyHu_5gXNc6RpnTYGwyqCQiF5szyusUB8KGCAjSp3lmIt5w949ad1xKAAJ2J6x"
          />
          <div className="absolute inset-0 bg-slate-dark/60 backdrop-blur-[2px] flex items-center justify-center px-md">
            <div className="flex items-center gap-base">
              <div className="w-2 h-2 rounded-full bg-[#00D37F]"></div>
              <span className="font-label-sm text-label-sm text-white uppercase tracking-wider">Todos os sistemas operantes: LiraQuality v1.0.4</span>
            </div>
          </div>
        </div>
        {/* Footer */}
        <footer className="flex justify-center gap-md">
          <a className="font-label-sm text-label-sm text-outline hover:text-slate-dark transition-colors" href="#">Privacidade</a>
          <a className="font-label-sm text-label-sm text-outline hover:text-slate-dark transition-colors" href="#">Termos</a>
          <a className="font-label-sm text-label-sm text-outline hover:text-slate-dark transition-colors" href="#">Documentação</a>
        </footer>
      </div>
    </div>
  );
};

export default Login;
