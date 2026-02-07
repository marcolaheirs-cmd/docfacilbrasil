import React from 'react';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-xl font-black text-slate-900 mt-10 mb-4 uppercase tracking-tighter border-b-2 border-indigo-100 pb-2">{children}</h2>
);

const SubTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-sm font-black text-indigo-600 mt-6 mb-2 uppercase tracking-widest">{children}</h3>
);

export const About: React.FC = () => (
  <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 rounded-[2.5rem] border border-slate-200 shadow-xl">
    <h1 className="text-4xl font-black text-slate-900 mb-8 uppercase tracking-tighter italic">Sobre o DocFácil Brasil</h1>
    <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-6">
      <p className="text-lg">
        O <strong>DocFácil Brasil</strong> é uma plataforma de utilidade pública digital dedicada à formalização e produtividade do microempreendedor e do profissional autônomo brasileiro.
      </p>
      <p>
        Entendemos que a burocracia documental é um dos maiores entraves para o crescimento de pequenos negócios. Nossa missão é oferecer ferramentas gratuitas, rápidas e seguras para que qualquer prestador de serviço possa emitir documentos com a mesma seriedade de uma grande corporação.
      </p>
      <div className="grid md:grid-cols-2 gap-8 pt-8">
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
          <SubTitle>Nossa Missão</SubTitle>
          <p className="text-sm">Democratizar o acesso a documentos profissionais e ferramentas de gestão fiscal para o MEI.</p>
        </div>
        <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
          <SubTitle>Tecnologia Segura</SubTitle>
          <p className="text-sm">Utilizamos processamento local (Client-Side) para garantir que seus dados sensíveis nunca saiam do seu dispositivo.</p>
        </div>
      </div>
    </div>
  </div>
);

export const Privacy: React.FC = () => (
  <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 rounded-[2.5rem] border border-slate-200 shadow-xl">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic">Privacidade e Termos Legais</h1>
        <span className="text-[10px] font-black bg-indigo-600 text-white px-4 py-2 rounded-full uppercase tracking-widest">Versão 2.1 - Março 2024</span>
    </div>

    <div className="text-sm text-slate-600 leading-relaxed space-y-6">
      <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 text-indigo-900">
        <h4 className="font-black uppercase text-xs mb-2">Resumo de Proteção ao Usuário</h4>
        <p className="italic">
          O DocFácil Brasil foi construído sob o princípio de <strong>"Zero Data Storage"</strong>. 
          Não coletamos, não armazenamos e não vendemos os dados que você insere em seus documentos. 
          Toda a geração do PDF ocorre em tempo real no seu navegador.
        </p>
      </div>

      <SectionTitle>1. Termos de Serviço e Uso</SectionTitle>
      <p>Ao utilizar este website, você concorda expressamente com os seguintes pontos:</p>
      <ul className="list-disc pl-5 space-y-3">
        <li><strong>Finalidade Educativa e de Apoio:</strong> Os modelos de documentos são disponibilizados para fins de produtividade. O uso destas informações é de sua inteira responsabilidade.</li>
        <li><strong>Inexistência de Vínculo Profissional:</strong> O uso do site não estabelece relação advogado-cliente ou consultoria contábil. Recomendamos que casos complexos sejam acompanhados por profissionais da OAB ou CRC.</li>
        <li><strong>Modificações:</strong> Reservamos o direito de atualizar ferramentas e termos sem aviso prévio para refletir mudanças na legislação brasileira.</li>
      </ul>

      <SectionTitle>2. Política de Privacidade (LGPD)</SectionTitle>
      <p>
        Nossa política é pautada na <strong>Lei Geral de Proteção de Dados (Lei nº 13.709/2018)</strong>. 
        Como não possuímos banco de dados para os documentos, você é o controlador único de suas informações.
      </p>
      
      <SubTitle>Processamento Client-Side</SubTitle>
      <p>
        Diferente de sistemas de nuvem, o DocFácil usa o poder de processamento do seu próprio navegador. 
        Quando você insere um CPF ou CNPJ, esses caracteres ficam apenas na memória RAM do seu dispositivo. 
        Ao fechar a aba, os dados sensíveis são destruídos automaticamente.
      </p>

      <SubTitle>Cookies e Identificadores de Terceiros</SubTitle>
      <p>
        Para manter o serviço gratuito, utilizamos o <strong>Google AdSense</strong>. O Google usa cookies para exibir anúncios com base em visitas anteriores. 
        O uso de cookies de publicidade permite que o Google e seus parceiros exibam anúncios com base no seu comportamento de navegação. 
        Você pode optar por não receber anúncios personalizados acessando as <a href="https://www.google.com/settings/ads" target="_blank" className="text-indigo-600 underline">Configurações de Anúncios do Google</a>.
      </p>

      <SectionTitle>3. Isenção de Responsabilidade (Disclaimer)</SectionTitle>
      <p>
        O DocFácil Brasil não garante a aceitação incondicional dos documentos gerados por órgãos públicos ou instituições bancárias, 
        uma vez que cada entidade possui exigências próprias. 
      </p>
      <p>
        Não nos responsabilizamos por:
      </p>
      <ul className="list-disc pl-5 space-y-2 font-medium">
        <li>Erros de preenchimento realizados pelo usuário;</li>
        <li>Nulidade de contratos por falta de testemunhas ou reconhecimento de firma;</li>
        <li>Multas aplicadas por órgãos fazendários por erros no Relatório Mensal MEI;</li>
        <li>Danos indiretos decorrentes do uso da ferramenta.</li>
      </ul>

      <SectionTitle>4. Propriedade Intelectual</SectionTitle>
      <p>
        O design, código-fonte e marca "DocFácil Brasil" são propriedades intelectuais protegidas. 
        É permitida a geração de documentos para uso próprio ou comercial, mas é vedada a reprodução total do código ou do site para fins de concorrência comercial.
      </p>

      <div className="mt-12 p-8 bg-slate-900 rounded-[2rem] text-white space-y-4">
        <h4 className="font-black uppercase tracking-widest text-xs text-indigo-400">Dúvidas sobre seus direitos?</h4>
        <p className="text-xs opacity-70 leading-loose">
          Para qualquer esclarecimento sobre como tratamos a privacidade, ou se você acredita que algum conteúdo infringe direitos autorais, entre em contato via nossa página de Suporte.
        </p>
      </div>
    </div>
  </div>
);

export const Contact: React.FC = () => (
  <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 rounded-[2.5rem] border border-slate-200 shadow-xl">
    <h1 className="text-3xl font-black text-slate-900 mb-4 uppercase tracking-tighter italic">Suporte e Contato</h1>
    <p className="text-slate-500 mb-10 font-medium">Tem alguma dúvida jurídica sobre os modelos ou encontrou um erro? Fale conosco.</p>
    
    <form className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Nome Completo</label>
            <input type="text" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-indigo-500 transition-all shadow-sm" placeholder="Seu nome" />
        </div>
        <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">E-mail</label>
            <input type="email" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-indigo-500 transition-all shadow-sm" placeholder="seu@email.com" />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Finalidade do Contato</label>
        <select className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-indigo-500 transition-all shadow-sm appearance-none">
          <option>Dúvida sobre documento</option>
          <option>Reportar erro no site</option>
          <option>Sugestão de novo modelo</option>
          <option>Direitos de Privacidade (LGPD)</option>
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Sua Mensagem</label>
        <textarea rows={5} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-indigo-500 transition-all shadow-sm" placeholder="Escreva aqui..."></textarea>
      </div>
      <button className="w-full md:w-auto bg-slate-950 text-white font-black py-5 px-16 rounded-2xl shadow-xl hover:bg-indigo-600 transition-all uppercase text-sm tracking-widest">Enviar Solicitação</button>
    </form>
  </div>
);