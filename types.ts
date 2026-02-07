
export type DocType = 'recibo' | 'contrato' | 'declaracao' | 'termo' | 'proposta' | 'relatorio_mei' | 'nota_promissoria' | 'autorizacao_imagem';

export interface DocTemplate {
  id: DocType;
  title: string;
  description: string;
  seoText: {
    whatIs: string;
    howToUse: string;
    whoNeeds: string;
    faq: { q: string; a: string; }[];
  };
}

export interface UserProfile {
  nome: string;
  documento: string;
  endereco: string;
  cidade: string;
  logo?: string;
}
