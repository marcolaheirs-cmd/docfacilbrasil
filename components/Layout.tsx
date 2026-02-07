import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const SHOW_ADS = false; // Ativar visualização de espaços de anúncio

const AdSlot: React.FC<{ 
  position: 'top' | 'middle' | 'bottom' | 'sidebar',
  adSlotId?: string 
}> = ({ position, adSlotId = "XXXXXXXXXX" }) => {
  if (!SHOW_ADS) return null;
  
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {}
  }, []);

  const styles = {
    top: "w-full max-w-4xl mx-auto min-h-[90px] mb-8 flex flex-col items-center justify-center bg-white border border-slate-200 rounded-2xl text-[10px] text-slate-400 uppercase tracking-[0.3em] shadow-sm relative",
    middle: "w-full min-h-[280px] my-10 flex flex-col items-center justify-center bg-white border border-slate-200 rounded-2xl text-[10px] text-slate-400 uppercase tracking-[0.3em] shadow-sm relative",
    bottom: "w-full max-w-4xl mx-auto min-h-[120px] mt-16 flex flex-col items-center justify-center bg-white border border-slate-200 rounded-2xl text-[10px] text-slate-400 uppercase tracking-[0.3em] shadow-sm relative",
    sidebar: "hidden lg:flex w-full min-h-[600px] flex-col items-center justify-center bg-white border border-slate-200 rounded-2xl text-[10px] text-slate-400 uppercase tracking-[0.3em] shadow-sm sticky top-24 relative"
  };

  return (
    <div className={`${styles[position]} no-print overflow-hidden group`}>
      <div className="absolute inset-0 bg-slate-50/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none z-0">
        <span className="font-black italic text-slate-200">Publicidade</span>
      </div>
      <ins className="adsbygoogle"
           style={{ display: 'block', width: '100%', height: '100%' }}
           data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" 
           data-ad-slot={adSlotId}
           data-ad-format="auto"
           data-full-width-responsive="false"></ins>
    </div>
  );
};

const LGPDModal: React.FC = () => {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    const consent = localStorage.getItem('docfacil_lgpd_consent');
    if (!consent) {
      setTimeout(() => setVisible(false), 1500);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('docfacil_lgpd_consent', 'false');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 no-print animate-in slide-in-from-bottom duration-500">
      <div className="max-w-5xl mx-auto bg-slate-900 text-white p-6 md:p-8 rounded-[2rem] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10 backdrop-blur-xl bg-slate-900/95">
        <div className="flex-grow text-sm">
            <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                <h5 className="font-black text-indigo-400 uppercase tracking-[0.2em] text-[10px]">Políticas de Privacidade e Cookies</h5>
            </div>
            <p className="text-slate-300 leading-relaxed font-medium">
                Utilizamos cookies e tecnologias semelhantes para melhorar sua experiência e personalizar anúncios. Seus dados de documentos são processados de forma <strong>estritamente local</strong> e não são armazenados em nossos servidores conforme a LGPD.
            </p>
        </div>
        <div className="flex items-center gap-6 flex-shrink-0 w-full md:w-auto">
          <Link to="/privacidade" className="text-xs text-slate-400 font-bold underline hover:text-white transition-colors">Termos Completos</Link>
          <button onClick={accept} className="flex-grow md:flex-grow-0 bg-white text-slate-900 hover:bg-indigo-500 hover:text-white font-black px-10 py-4 rounded-2xl transition-all uppercase text-xs tracking-widest shadow-xl">Aceitar e Continuar</button>
        </div>
      </div>
    </div>
  );
};

const Header: React.FC = () => (
    <header className="bg-white/90 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-50 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-11 h-11 bg-slate-950 rounded-2xl flex items-center justify-center shadow-2xl group-hover:bg-indigo-600 transition-all group-hover:rotate-3">
              <span className="text-white font-black text-xl italic">D</span>
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tighter italic">DocFácil<span className="text-indigo-600">Brasil</span></span>
          </Link>
          <nav className="hidden md:flex space-x-10 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
            <Link to="/" className="hover:text-slate-900 transition-colors">Início</Link>
            <Link to="/sobre" className="hover:text-slate-900 transition-colors">Manifesto</Link>
            <Link to="/contato" className="hover:text-slate-900 transition-colors">Suporte</Link>
          </nav>
        </div>
      </div>
    </header>
);

const Footer: React.FC = () => (
    <footer className="bg-slate-950 text-slate-500 py-24 mt-24 no-print border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <span className="text-white font-bold text-lg italic">D</span>
              </div>
              <span className="text-white font-black text-xl tracking-tighter italic">DocFácil Brasil</span>
            </div>
            <p className="text-sm max-w-sm leading-loose text-slate-400 font-medium">
              Transformando a burocracia em agilidade. A maior plataforma gratuita de geração de documentos para MEIs e autônomos do Brasil.
            </p>
            <div className="flex gap-4">
                <span className="bg-slate-900 px-4 py-2 rounded-lg border border-white/5 text-[10px] font-black uppercase tracking-widest">v2.1.0 Stable</span>
            </div>
          </div>
          <div>
            <h4 className="text-white font-black text-[10px] mb-10 uppercase tracking-[0.4em] text-indigo-400">Documentos</h4>
            <ul className="text-xs space-y-5 font-bold">
              <li><Link to="/recibo" className="hover:text-white transition-colors">Recibo de Pagamento</Link></li>
              <li><Link to="/relatorio_mei" className="hover:text-white transition-colors">Relatório Mensal MEI</Link></li>
              <li><Link to="/nota_promissoria" className="hover:text-white transition-colors">Nota Promissória</Link></li>
              <li><Link to="/contrato" className="hover:text-white transition-colors">Contrato de Serviço</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-black text-[10px] mb-10 uppercase tracking-[0.4em] text-indigo-400">Transparência</h4>
            <ul className="text-xs space-y-5 font-bold">
              <li><Link to="/privacidade" className="hover:text-white transition-colors">Termos de Serviço</Link></li>
              <li><Link to="/privacidade" className="hover:text-white transition-colors">Política de LGPD</Link></li>
              <li><Link to="/contato" className="hover:text-white transition-colors">Central de Ajuda</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 mt-24 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-bold uppercase tracking-widest">© {new Date().getFullYear()} DocFácil Brasil - Tecnologia para a Formalização.</p>
          <div className="flex gap-8 text-[9px] font-black uppercase tracking-widest opacity-40">
            <span>Serverless Architecture</span>
            <span>GDPR / LGPD Compliant</span>
            <span>Secure Client-Side Processing</span>
          </div>
        </div>
      </div>
    </footer>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <AdSlot position="top" />
          {children}
          <AdSlot position="bottom" />
        </div>
      </main>
      <Footer />
      <LGPDModal />
    </div>
);

export default Layout;
export { AdSlot };