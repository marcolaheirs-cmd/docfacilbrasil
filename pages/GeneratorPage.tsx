import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { DocType } from '../types';
import { AdSlot } from '../components/Layout';

const escreverValorExtenso = (valorNumerico: string): string => {
  const v = valorNumerico.replace(/\./g, '').replace(',', '.');
  let num = parseFloat(v);
  if (isNaN(num) || num <= 0) return "";
  const unidades = ["", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove"];
  const dezena1 = ["dez", "onze", "doze", "treze", "quaturze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"];
  const dezenas = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];
  const centenas = ["", "cem", "duzentos", "trezentos", "quatrocentos", "quinhentos", "seiscentos", "setecentos", "oitocentos", "novecentos"];
  const converterParte = (n: number) => {
    if (n === 0) return "";
    if (n === 100) return "cem";
    let res = "";
    if (n >= 100) {
      res += (n > 100 && n < 200 ? "cento" : centenas[Math.floor(n / 100)]);
      n %= 100;
      if (n > 0) res += " e ";
    }
    if (n >= 10 && n < 20) res += dezena1[n - 10];
    else {
      if (n >= 20) {
        res += dezenas[Math.floor(n / 10)];
        n %= 10;
        if (n > 0) res += " e ";
      }
      if (n > 0) res += unidades[n];
    }
    return res;
  };
  const partes = [];
  const inteiro = Math.floor(num);
  const centavos = Math.round((num - inteiro) * 100);
  if (inteiro > 0) {
    const milhares = Math.floor(inteiro / 1000);
    const restoInteiro = inteiro % 1000;
    let strInteiro = "";
    if (milhares > 0) {
      strInteiro += (milhares === 1 ? "mil" : converterParte(milhares) + " mil");
      if (restoInteiro > 0) strInteiro += (restoInteiro < 100 || restoInteiro % 100 === 0 ? " e " : " ");
    }
    if (restoInteiro > 0 || inteiro < 1000) strInteiro += converterParte(restoInteiro);
    partes.push(strInteiro + (inteiro === 1 ? " real" : " reais"));
  }
  if (centavos > 0) partes.push(converterParte(centavos) + (centavos === 1 ? " centavo" : " centavos"));
  const resultado = partes.join(" e ");
  return resultado ? resultado.charAt(0).toUpperCase() + resultado.slice(1) : "";
};

const TEMPLATES: Record<DocType, any> = {
  recibo: { 
    id: 'recibo', 
    title: 'Recibo de Pagamento', 
    tip: 'Utilizado para dar quitação de uma dívida ou pagamento de serviço prestado.',
    seo: 'O recibo é o documento que comprova que você recebeu um pagamento. No DocFácil, ele é gerado com valor por extenso automático.'
  },
  nota_promissoria: { 
    id: 'nota_promissoria', 
    title: 'Nota Promissória', 
    tip: 'Título de crédito onde o devedor se compromete a pagar um valor em data futura.',
    seo: 'A Nota Promissória tem validade jurídica de título executivo. Ideal para vendas parceladas sem cartão.'
  },
  relatorio_mei: { 
    id: 'relatorio_mei', 
    title: 'Relatório Mensal MEI', 
    tip: 'Obrigatório para todo MEI preencher mensalmente para sua organização fiscal.',
    seo: 'Todo MEI deve preencher este relatório até o dia 20 de cada mês, mantendo as notas fiscais de compra anexadas.'
  },
  contrato: { 
    id: 'contrato', 
    title: 'Contrato de Serviço', 
    tip: 'Formalize os termos do trabalho, prazos e valores para evitar mal-entendidos.',
    seo: 'Contratos simples ajudam freelancers e pequenos prestadores a garantir seus direitos perante o cliente.'
  },
  proposta: { id: 'proposta', title: 'Proposta Comercial' },
  declaracao: { id: 'declaracao', title: 'Declaração Simples' },
  termo: { id: 'termo', title: 'Termo de Responsabilidade' },
  autorizacao_imagem: { id: 'autorizacao_imagem', title: 'Autorização de Imagem' }
};

const LegalDisclaimer: React.FC = () => (
  <div className="bg-amber-50 border-2 border-amber-200 p-6 rounded-3xl mb-8">
    <div className="flex items-start gap-4">
        <div className="p-2 bg-amber-200 rounded-xl text-amber-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        </div>
        <div className="space-y-2">
            <h4 className="font-black text-amber-900 uppercase text-xs tracking-widest leading-none">Aviso de Isenção de Responsabilidade</h4>
            <p className="text-[10px] text-amber-800 leading-relaxed font-medium">
                Este site fornece modelos de documentos para fins de produtividade e organização. 
                <strong> Não somos um escritório de advocacia e não fornecemos aconselhamento jurídico.</strong> 
                A validade deste documento perante terceiros depende das leis vigentes e da assinatura das partes. 
                Em caso de dúvidas sobre direitos e deveres, consulte um advogado.
            </p>
        </div>
    </div>
  </div>
);

const GeneratorPage: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const docType = (type as DocType) || 'recibo';
  const template = TEMPLATES[docType];
  if (!template) return <Navigate to="/" replace />;

  const [isGenerated, setIsGenerated] = useState(false);
  const [logo, setLogo] = useState<string | null>(() => localStorage.getItem('docfacil_logo'));
  
  const [formData, setFormData] = useState<any>(() => {
    let saved = {};
    try {
        const s = localStorage.getItem('docfacil_user_profile');
        if (s) saved = JSON.parse(s);
    } catch (e) {}
    return {
      cidade: '',
      data: new Date().toLocaleDateString('pt-BR'),
      recebedor: '',
      docRecebedor: '',
      valor: '',
      valorExtenso: '',
      pagador: '',
      docPagador: '',
      referenteA: '',
      prazo: '',
      rev_sem_nf: '0,00',
      rev_com_nf: '0,00',
      serv_sem_nf: '0,00',
      serv_com_nf: '0,00',
      mesRelatorio: 'Janeiro',
      anoRelatorio: new Date().getFullYear().toString(),
      ...saved
    };
  });

  useEffect(() => {
    const profile = {
        recebedor: formData.recebedor,
        docRecebedor: formData.docRecebedor,
        cidade: formData.cidade
    };
    localStorage.setItem('docfacil_user_profile', JSON.stringify(profile));
  }, [formData.recebedor, formData.docRecebedor, formData.cidade]);

  const formatCurrency = (value: string) => {
    let v = value.replace(/\D/g, '');
    return new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(parseFloat(v || '0') / 100);
  };

  const formatDocument = (value: string) => {
    const v = value.replace(/\D/g, '');
    if (v.length <= 11) return v.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4").substring(0, 14);
    return v.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5").substring(0, 18);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let finalValue = value;

    if (name === 'valor' || name.includes('_nf')) {
      finalValue = formatCurrency(value);
      if (name === 'valor') {
        const extenso = escreverValorExtenso(finalValue);
        setFormData((prev: any) => ({ ...prev, valor: finalValue, valorExtenso: extenso }));
        return;
      }
    }
    if (name === 'docPagador' || name === 'docRecebedor') finalValue = formatDocument(value);
    setFormData((prev: any) => ({ ...prev, [name]: finalValue }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setLogo(base64);
        localStorage.setItem('docfacil_logo', base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const parseCurrency = (v: string) => parseFloat(v.replace(/\./g, '').replace(',', '.')) || 0;
  const totalRelatorio = parseCurrency(formData.rev_sem_nf) + parseCurrency(formData.rev_com_nf) + parseCurrency(formData.serv_sem_nf) + parseCurrency(formData.serv_com_nf);

  const inputClass = "w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all text-sm font-medium shadow-sm";
  const Label = ({ children }: { children: React.ReactNode }) => (
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">{children}</label>
  );

  return (
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 pb-24">
      <div className="flex-grow space-y-8 w-full no-print">
        <div className="flex items-center space-x-4">
            <Link to="/" className="p-3.5 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all text-indigo-600 shadow-sm group">
                <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
            </Link>
            <div>
                <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic leading-none">{template.title}</h1>
                <p className="text-xs text-slate-500 mt-1 font-bold">{template.tip}</p>
            </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setIsGenerated(true); }} className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-2xl space-y-8 relative overflow-hidden">
          <LegalDisclaimer />

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-slate-50 p-6 rounded-3xl border border-slate-100">
            <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-white rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden shadow-inner">
                    {logo ? <img src={logo} className="w-full h-full object-contain" /> : <svg className="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                </div>
                <div>
                    <input type="file" id="logo-up" className="hidden" onChange={handleLogoUpload} />
                    <button type="button" onClick={() => document.getElementById('logo-up')?.click()} className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-800">Carregar Marca d'água</button>
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Sua logo aparecerá no PDF</p>
                </div>
            </div>
            <div className="flex items-center bg-indigo-100 px-4 py-2 rounded-xl border border-indigo-200">
                <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest">Perfil Ativo: {formData.recebedor ? 'Sim' : 'Pendente'}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {docType === 'relatorio_mei' ? (
                <>
                    <div><Label>Período (Mês)</Label><select name="mesRelatorio" value={formData.mesRelatorio} onChange={handleInputChange} className={inputClass}><option>Janeiro</option><option>Fevereiro</option><option>Março</option><option>Abril</option><option>Maio</option><option>Junho</option><option>Julho</option><option>Agosto</option><option>Setembro</option><option>Outubro</option><option>Novembro</option><option>Dezembro</option></select></div>
                    <div><Label>Ano</Label><input name="anoRelatorio" value={formData.anoRelatorio} onChange={handleInputChange} className={inputClass} /></div>
                    <div className="md:col-span-2 border-l-4 border-orange-500 pl-4 bg-orange-50 py-2 font-black text-[10px] text-orange-700 uppercase tracking-widest">Faturamento: Revenda (Comércio)</div>
                    <div><Label>Vendas sem Nota</Label><input name="rev_sem_nf" value={formData.rev_sem_nf} onChange={handleInputChange} className={inputClass} /></div>
                    <div><Label>Vendas com Nota</Label><input name="rev_com_nf" value={formData.rev_com_nf} onChange={handleInputChange} className={inputClass} /></div>
                    <div className="md:col-span-2 border-l-4 border-indigo-500 pl-4 bg-indigo-50 py-2 font-black text-[10px] text-indigo-700 uppercase tracking-widest">Faturamento: Serviços</div>
                    <div><Label>Serviços sem Nota</Label><input name="serv_sem_nf" value={formData.serv_sem_nf} onChange={handleInputChange} className={inputClass} /></div>
                    <div><Label>Serviços com Nota</Label><input name="serv_com_nf" value={formData.serv_com_nf} onChange={handleInputChange} className={inputClass} /></div>
                </>
            ) : (
                <>
                    <div className="md:col-span-2">
                        <Label>Valor do Documento R$</Label>
                        <input name="valor" value={formData.valor} onChange={handleInputChange} required className="w-full px-8 py-5 bg-indigo-900 text-white rounded-3xl outline-none focus:ring-8 focus:ring-indigo-100 text-3xl font-black transition-all placeholder:text-indigo-400" placeholder="0,00" />
                        {formData.valorExtenso && <p className="mt-3 text-[10px] text-slate-400 font-bold uppercase tracking-widest px-2 italic">Por extenso: {formData.valorExtenso}</p>}
                    </div>
                    <div><Label>Cliente / Pagador</Label><input name="pagador" value={formData.pagador} onChange={handleInputChange} required className={inputClass} placeholder="Nome Completo ou Empresa" /></div>
                    <div><Label>CPF ou CNPJ do Cliente</Label><input name="docPagador" value={formData.docPagador} onChange={handleInputChange} required className={inputClass} placeholder="000.000.000-00" /></div>
                    <div className="md:col-span-2"><Label>Referente a (Objeto)</Label><textarea name="referenteA" value={formData.referenteA} onChange={handleInputChange} required className={inputClass} rows={3} placeholder="Descreva o serviço ou produto com detalhes..." /></div>
                    {['nota_promissoria', 'contrato', 'proposta'].includes(docType) && <div><Label>Vencimento ou Prazo</Label><input name="prazo" value={formData.prazo} onChange={handleInputChange} className={inputClass} placeholder="Ex: 15/05/2024" /></div>}
                </>
            )}
            
            <div className="md:col-span-2 border-t pt-8 flex items-center space-x-2">
                <span className="text-[10px] font-black text-slate-900 uppercase tracking-[0.3em]">Meus Dados Profissionais</span>
                <div className="flex-grow border-t border-slate-100"></div>
            </div>
            <div><Label>Meu Nome ou Empresa</Label><input name="recebedor" value={formData.recebedor} onChange={handleInputChange} required className={inputClass} /></div>
            <div><Label>Meu CPF ou CNPJ</Label><input name="docRecebedor" value={formData.docRecebedor} onChange={handleInputChange} required className={inputClass} /></div>
            <div><Label>Cidade</Label><input name="cidade" value={formData.cidade} onChange={handleInputChange} required className={inputClass} /></div>
            <div><Label>Data de Emissão</Label><input name="data" value={formData.data} onChange={handleInputChange} required className={inputClass} /></div>
          </div>
          
          <div className="pt-6">
            <button type="submit" className="w-full bg-slate-950 text-white font-black py-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] uppercase tracking-[0.3em] hover:bg-indigo-700 hover:scale-[1.01] active:scale-[0.99] transition-all text-lg flex items-center justify-center space-x-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                <span>Visualizar Documento</span>
            </button>
          </div>
        </form>

        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 space-y-8">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter italic border-b pb-4">Por que este documento é importante?</h2>
            <div className="prose prose-slate max-w-none text-sm text-slate-600 leading-relaxed">
                <p>{template.seo}</p>
                <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 text-indigo-900 italic font-medium">
                    "Lembre-se: O DocFácil Brasil não armazena seus dados. Sua privacidade é garantida por processamento local."
                </div>
            </div>
        </div>
      </div>

      <div className="w-full lg:w-[480px] space-y-6">
        <div className="flex justify-between items-center no-print bg-slate-900 p-5 rounded-3xl shadow-xl border border-slate-800">
          <div className="flex flex-col">
            <h3 className="font-black text-white text-[10px] uppercase tracking-widest leading-none mb-1">Preview A4</h3>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Escala 1:1</span>
          </div>
          <button onClick={() => window.print()} disabled={!isGenerated} className={`text-[11px] font-black py-4 px-10 rounded-2xl shadow-2xl transition-all flex items-center space-x-2 ${isGenerated ? 'bg-indigo-600 text-white hover:bg-indigo-500 scale-105 active:scale-95' : 'bg-slate-800 text-slate-600 cursor-not-allowed'}`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 00-2 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
            <span>IMPRIMIR PDF</span>
          </button>
        </div>

        <div className={`transition-all duration-700 ${!isGenerated ? 'opacity-20 blur-xl pointer-events-none scale-95 origin-top' : 'opacity-100'}`}>
          <div className="bg-white p-12 shadow-[0_50px_100px_rgba(0,0,0,0.1)] document-preview flex flex-col text-slate-800 min-h-[842px] border border-slate-100 rounded-sm">
            <div className="flex justify-between items-start mb-16 border-b-4 border-slate-900 pb-10">
                <div className="w-24 h-24 flex items-center justify-center">
                    {logo && <img src={logo} className="max-w-full max-h-full object-contain" />}
                </div>
                <div className="text-right">
                    <h2 className="text-3xl font-black uppercase text-slate-900 tracking-tighter leading-none mb-2 italic">{template.title}</h2>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">{formData.cidade}, {formData.data}</p>
                </div>
            </div>

            <div className="flex-grow space-y-12">
                {docType === 'relatorio_mei' ? (
                   <div className="space-y-8 text-[12px]">
                      <div className="bg-slate-50 p-6 border border-slate-200 uppercase font-black space-y-2 rounded-2xl">
                        <p className="flex justify-between"><span>MEI:</span> <span className="text-slate-500">{formData.recebedor}</span></p>
                        <p className="flex justify-between"><span>CNPJ:</span> <span className="text-slate-500">{formData.docRecebedor}</span></p>
                        <p className="flex justify-between italic text-indigo-600"><span>Referência:</span> <span>{formData.mesRelatorio} / {formData.anoRelatorio}</span></p>
                      </div>
                      <table className="w-full border-collapse">
                        <thead className="bg-slate-950 text-white font-black uppercase text-[10px]">
                          <tr><th className="p-4 border border-slate-900 text-left">Natureza da Receita</th><th className="p-4 border border-slate-900 text-right">Valor Bruto R$</th></tr>
                        </thead>
                        <tbody className="font-bold">
                          <tr><td className="p-4 border border-slate-900">Revenda de mercadorias sem nota fiscal</td><td className="p-4 border border-slate-900 text-right">{formData.rev_sem_nf}</td></tr>
                          <tr><td className="p-4 border border-slate-900">Revenda de mercadorias com nota fiscal</td><td className="p-4 border border-slate-900 text-right">{formData.rev_com_nf}</td></tr>
                          <tr className="bg-slate-100"><td className="p-4 border border-slate-900 uppercase">Subtotal Revenda</td><td className="p-4 border border-slate-900 text-right">R$ {formatCurrency((parseCurrency(formData.rev_sem_nf) + parseCurrency(formData.rev_com_nf)).toString().replace('.', ''))}</td></tr>
                          <tr><td className="p-4 border border-slate-900">Prestação de serviços sem nota fiscal</td><td className="p-4 border border-slate-900 text-right">{formData.serv_sem_nf}</td></tr>
                          <tr><td className="p-4 border border-slate-900">Prestação de serviços com nota fiscal</td><td className="p-4 border border-slate-900 text-right">{formData.serv_com_nf}</td></tr>
                          <tr className="bg-slate-100"><td className="p-4 border border-slate-900 uppercase">Subtotal Serviços</td><td className="p-4 border border-slate-900 text-right">R$ {formatCurrency((parseCurrency(formData.serv_sem_nf) + parseCurrency(formData.serv_com_nf)).toString().replace('.', ''))}</td></tr>
                          <tr className="bg-slate-900 text-white text-xl"><td className="p-6 border border-slate-900 uppercase font-black italic">Total das Receitas</td><td className="p-6 border border-slate-900 text-right font-black italic">R$ {formatCurrency(totalRelatorio.toString().replace('.', ''))}</td></tr>
                        </tbody>
                      </table>
                      <div className="pt-4 italic text-slate-400 text-[10px] text-center uppercase font-bold tracking-widest leading-loose">
                        Este relatório deve ser mantido pelo MEI pelo prazo de 05 (cinco) anos.
                      </div>
                   </div>
                ) : (
                    <>
                        <div className="bg-slate-50 p-10 border-l-[16px] border-slate-900 flex justify-between items-center rounded-3xl">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-2">Valor Total do Documento</span>
                                <span className="text-5xl font-black text-slate-900 tracking-tighter italic">R$ {formData.valor || '0,00'}</span>
                            </div>
                            {formData.valorExtenso && <div className="text-right italic text-slate-400 text-sm max-w-[180px] font-bold leading-tight underline decoration-indigo-200">({formData.valorExtenso})</div>}
                        </div>
                        <div className="text-2xl leading-[2] text-slate-800 text-justify font-medium">
                            {docType === 'recibo' && (
                                <p>Recebi(emos) de <span className="font-black italic underline decoration-4 decoration-indigo-200">{formData.pagador || '__________________'}</span>, CPF/CNPJ nº <span className="font-black">{formData.docPagador || '__________________'}</span>, a quantia descrita acima, referente a <span className="font-black text-slate-950">"{formData.referenteA || '________________________'}"</span>, para o que firmo este presente.</p>
                            )}
                            {docType === 'nota_promissoria' && (
                                <p>No dia <span className="font-black italic underline">{formData.prazo || '____/____/____'}</span> pagarei por esta única via de NOTA PROMISSÓRIA a <span className="font-black underline decoration-indigo-200">{formData.recebedor}</span>, CPF/CNPJ {formData.docRecebedor}, a quantia de R$ {formData.valor} em moeda corrente deste país.</p>
                            )}
                            {['contrato', 'proposta', 'declaracao', 'termo', 'autorizacao_imagem'].includes(docType) && (
                                <div className="space-y-8">
                                    <p className="text-center font-black uppercase text-xl underline underline-offset-8 decoration-4 decoration-slate-900">{template.title}</p>
                                    <p className="whitespace-pre-wrap">{formData.referenteA}</p>
                                    {formData.prazo && <p className="font-black uppercase text-sm italic">Prazo/Vencimento: {formData.prazo}</p>}
                                </div>
                             )}
                        </div>
                    </>
                )}
            </div>

            <div className="mt-auto pt-20 flex flex-col items-center">
                <div className="w-80 border-t-4 border-slate-900 pt-4 text-center">
                    <p className="font-black uppercase text-lg text-slate-900 leading-none italic">{formData.recebedor || 'Assinatura'}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.4em] mt-2">{formData.docRecebedor || 'CPF / CNPJ'}</p>
                </div>
                <div className="mt-16 flex items-center space-x-3 opacity-20">
                    <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-black text-xs italic">D</div>
                    <span className="text-[10px] text-slate-900 uppercase font-black tracking-[0.5em]">DocFácil Brasil</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneratorPage;