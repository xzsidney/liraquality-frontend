import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children, title = '' }) => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen font-body-md text-on-surface bg-slate-50">
      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-full flex flex-col z-40 bg-slate-50 border-r border-slate-200 w-64">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-lg">bolt</span>
            </div>
            <div>
              <h1 className="text-lg font-black text-blue-600 leading-none">LiraQuality</h1>
              <p className="text-[10px] text-slate-500 font-code mt-1">v1.0.4-stable</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-2 space-y-1">
          <Link 
            to="/dashboard" 
            className={`flex items-center gap-3 px-4 py-3 transition-all duration-200 ease-in-out ${
              location.pathname === '/dashboard' || location.pathname === '/dashboard/resultados'
                ? 'bg-white text-blue-600 border-r-4 border-blue-600 shadow-sm' 
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <span className="material-symbols-outlined" data-icon="terminal">terminal</span>
            <span className="font-sans text-xs font-semibold uppercase tracking-wider">Área de Trabalho</span>
          </Link>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 ease-in-out" href="#">
            <span className="material-symbols-outlined" data-icon="account_tree">account_tree</span>
            <span className="font-sans text-xs font-semibold uppercase tracking-wider">Suítes de Teste</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 ease-in-out" href="#">
            <span className="material-symbols-outlined" data-icon="settings_input_component">settings_input_component</span>
            <span className="font-sans text-xs font-semibold uppercase tracking-wider">Config. do Agente</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 ease-in-out" href="#">
            <span className="material-symbols-outlined" data-icon="analytics">analytics</span>
            <span className="font-sans text-xs font-semibold uppercase tracking-wider">Métricas</span>
          </a>
        </nav>
        <div className="p-4 border-t border-slate-200">
          <Link to="/dashboard" className="w-full flex items-center justify-center gap-2 bg-brand-blue text-white py-2.5 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity shadow-sm">
            <span className="material-symbols-outlined text-sm">add_circle</span>
            Nova Análise
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 flex flex-col min-h-screen">
        {/* TopAppBar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm h-16 flex justify-between items-center px-6 w-full">
          <div className="flex items-center gap-8 h-full">
            {title && <h1 className="text-xl font-bold tracking-tight text-slate-900">{title}</h1>}
            <nav className="hidden md:flex items-center gap-6 h-full">
              <Link to="/dashboard" className="text-blue-600 border-b-2 border-blue-600 h-full flex items-center font-sans text-sm font-medium tracking-tight">Painel Principal</Link>
              <a className="text-slate-500 hover:text-slate-900 font-sans text-sm font-medium tracking-tight" href="#">Biblioteca de Testes</a>
              <a className="text-slate-500 hover:text-slate-900 font-sans text-sm font-medium tracking-tight" href="#">Logs de Execução</a>
              <a className="text-slate-500 hover:text-slate-900 font-sans text-sm font-medium tracking-tight" href="#">Documentação</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-50 transition-colors rounded-full">
              <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 transition-colors rounded-full">
              <span className="material-symbols-outlined" data-icon="help_outline">help_outline</span>
            </button>
            <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 cursor-pointer" onClick={() => {
              localStorage.removeItem('token');
              window.location.href = '/login';
            }}>
              <img 
                alt="QE Engineer Profile" 
                title="Sair"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAL_btyba-yavwMeFjREKfNda0c7SvYO-j8QIvgII5pcP_MXndQKfuoIwd0hR0Ut4GgEGddID3v2LCjRbMJw4NeC9Z7WhJ4uvzRslWEH6M1x_tq6djXIsWdOpmcpLaEmAr11wxZY_4fmHvZ0R1Gu01MClqV7NuFJw25OvkKk9TEiQNqZhm7qXrquz7lWLxsHMiXlgLObvNEBCxZdi8qkD1Snf97qJ9w9r1ptbrJ5kZLyYyhCnjotQULjldBH-SCRZBMlOH9EOAsAvbX"
              />
            </div>
          </div>
        </header>

        {/* Canvas */}
        <div className="flex-1 p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
