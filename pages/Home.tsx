
import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  {
    name: 'Essenciais para MEI',
    description: 'Documentos obrigatórios e ferramentas de gestão diária.',
    tools: [
      {
        id: 'relatorio_mei',
        title: 'Relatório Mensal MEI',
        desc: 'Obrigatório por lei. Controle suas receitas mensais.',
        icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
        color: 'bg-orange-500'
      },
      {
        id: 'recibo',
        title: 'Recibo de Pagamento',
        desc: 'Emita comprovantes profissionais com sua logo.',
        icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
        color: 'bg-blue-600'
      }
    ]
  },
  {
    name: 'Financeiro e Vendas',
    description: 'Formalize negociações e garanta seus recebimentos.',
    tools: [
      {
        id: 'proposta',
        title: 'Proposta Comercial',
        desc: 'Transforme orçamentos em vendas fechadas.',
        icon: 'M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z',
        color: 'bg-purple-600'
      },
      {
        id: 'nota_promissoria',
        title: 'Nota Promissória',
        desc: 'Título de dívida para garantir pagamentos futuros.',
        icon: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z',
        color: 'bg-indigo-600'
      }
    ]
  },
  {
    name: 'Jurídico e Administrativo',
    description: 'Segurança contratual e declarações civis.',
    tools: [
      {
        id: 'contrato',
        title: 'Contrato de Serviço',
        desc: 'Cláusulas claras para evitar problemas jurídicos.',
        icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
        color: 'bg-slate-700'
      },
      {
        id: 'declaracao',
        title: 'Declaração e Termos',
        desc: 'Declarações de residência e responsabilidade.',
        icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
        color: 'bg-emerald-600'
      }
    ]
  }
];

const Home: React.FC = () => {
  const scrollToTools = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('ferramentas');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-16">
      <section className="text-center max-w-4xl mx-auto space-y-6 py-10">
        <div className="inline-block bg-indigo-100 text-indigo-700 text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest mb-4">
            O Portal do Empreendedor Brasileiro
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Documentos <span className="text-indigo-600 underline decoration-indigo-200">Oficiais</span> Prontos em Segundos.
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Simplifique sua gestão. Gere Relatórios MEI, Recibos, Notas Promissórias e Contratos sem complicação e 100% grátis.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button onClick={scrollToTools} className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all">Começar Agora</button>
            <Link to="/sobre" className="bg-white text-slate-600 border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all">Saber Mais</Link>
        </div>
      </section>

      <div id="ferramentas" className="space-y-12">
        {categories.map((cat, idx) => (
            <div key={idx} className="space-y-6">
                <div className="border-l-4 border-indigo-500 pl-4">
                    <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">{cat.name}</h2>
                    <p className="text-slate-500">{cat.description}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
                    {cat.tools.map((tool) => (
                    <Link
                        key={tool.id}
                        to={`/${tool.id}`}
                        className="group flex items-center p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-2xl hover:border-indigo-400 transition-all"
                    >
                        <div className={`${tool.color} w-16 h-16 rounded-xl flex items-center justify-center text-white mr-6 flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg`}>
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tool.icon} />
                        </svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-800 mb-1 group-hover:text-indigo-600 transition-colors">{tool.title}</h3>
                            <p className="text-sm text-slate-500 leading-tight">{tool.desc}</p>
                        </div>
                        <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                             <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                        </div>
                    </Link>
                    ))}
                </div>
            </div>
        ))}
      </div>

      <section className="bg-white border-2 border-indigo-50 rounded-3xl p-10 space-y-8 shadow-sm">
          <div className="text-center space-y-2">
              <h2 className="text-3xl font-black text-slate-900">Por que formalizar seu negócio?</h2>
              <p className="text-slate-500 italic text-sm">Entenda a importância de usar documentos profissionais.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="space-y-3">
                  <div className="text-indigo-600 font-black text-4xl">01</div>
                  <h4 className="font-bold text-slate-800">Credibilidade Instantânea</h4>
                  <p className="text-sm text-slate-600">Um cliente que recebe um contrato ou recibo com sua logo sente que está lidando com uma empresa séria.</p>
              </div>
              <div className="space-y-3">
                  <div className="text-indigo-600 font-black text-4xl">02</div>
                  <h4 className="font-bold text-slate-800">Segurança Jurídica</h4>
                  <p className="text-sm text-slate-600">Em caso de inadimplência, ter uma Nota Promissória ou Contrato assinado acelera qualquer processo de cobrança.</p>
              </div>
              <div className="space-y-3">
                  <div className="text-indigo-600 font-black text-4xl">03</div>
                  <h4 className="font-bold text-slate-800">Organização Fiscal</h4>
                  <p className="text-sm text-slate-600">Estar em dia com o Relatório Mensal do MEI evita multas e problemas no momento da sua Declaração Anual (DASN-SIMEI).</p>
              </div>
          </div>
      </section>

      <section className="bg-indigo-900 text-white p-12 rounded-3xl relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-10 opacity-10">
              <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
          </div>
          <div className="max-w-2xl relative z-10 space-y-6">
              <h2 className="text-3xl font-bold">Privacidade Absoluta</h2>
              <p className="text-indigo-100 text-lg">Ao contrário de outros sites, o DocFácil **não envia seus dados para nenhum servidor**. Tudo o que você digita fica guardado apenas na memória temporária do seu navegador. Segurança total para suas informações sensíveis.</p>
              <div className="pt-4">
                  <Link to="/privacidade" className="underline font-bold hover:text-white transition-colors">Ler nossa política de transparência →</Link>
              </div>
          </div>
      </section>
    </div>
  );
};

export default Home;
