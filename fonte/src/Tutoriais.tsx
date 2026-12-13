import { useState, type ReactNode } from 'react'

const NAVY = '#595A94'
const ACCENT = '#CD5E2A'
const BORDER = '#DDE2F2'
const MUTED = '#6B6F99'
const TEXT = '#2D2E52'

type Topic = { id: string; icon: string; title: string; summary: string; body: ReactNode }

const Steps = ({ items }: { items: ReactNode[] }) => (
  <ol style={{ margin: '0 0 12px', paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8 }}>
    {items.map((it, i) => (
      <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <span style={{ flexShrink: 0, width: 22, height: 22, borderRadius: 9999, backgroundColor: '#EEF1FB', color: NAVY, fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>{i + 1}</span>
        <span>{it}</span>
      </li>
    ))}
  </ol>
)

const Tip = ({ children }: { children: ReactNode }) => (
  <div style={{ backgroundColor: '#FCF0E4', borderLeft: `3px solid ${ACCENT}`, borderRadius: 8, padding: '9px 12px', fontSize: 13, color: '#6B3A12', margin: '4px 0 10px' }}>{children}</div>
)

const B = ({ children }: { children: ReactNode }) => <b style={{ color: NAVY, fontWeight: 600 }}>{children}</b>

const TOPICS: Topic[] = [
  {
    id: 'inicio', icon: '👋', title: 'Primeiros passos', summary: 'Criar seu acesso de professor e abrir o app no celular',
    body: <>
      <Steps items={[
        <>Na primeira abertura, preencha <B>Nome do professor</B>, <B>Usuário</B> e <B>Senha</B> e toque em <B>Criar professor e entrar</B>.</>,
        <>Nas próximas vezes, entre com o mesmo usuário e senha. Outro professor pode criar o próprio acesso em <B>Cadastrar outro professor neste aparelho</B>; cada um vê só os seus dados.</>,
        <>No celular, use <B>Adicionar à tela inicial</B> (menu do navegador) para abrir o MedEval como um app.</>,
      ]} />
      <Tip>Os dados ficam guardados só neste aparelho e neste navegador. Não há recuperação de senha: anote a sua. Faça cópias de segurança (veja "Conta e cópia de segurança").</Tip>
    </>,
  },
  {
    id: 'alunos', icon: '🎓', title: 'Cadastrar turmas e alunos', summary: 'Adicionar alunos à mão ou importar uma planilha',
    body: <>
      <Steps items={[
        <>Abra o menu (☰ na aba Avaliar) e toque em <B>Configurações</B> → <B>Alunos</B>.</>,
        <>Toque em <B>+ Adicionar Aluno</B> e informe nome, e-mail, turma e grupo. A turma e o grupo organizam a lista (turma → grupo → ordem alfabética).</>,
        <>Para cadastrar muitos de uma vez, use <B>Importar XLSX</B>. A planilha precisa de uma coluna <B>Nome</B>; opcionais: <B>Email</B>, <B>Turma</B>, <B>Grupo</B>, <B>Observações</B> e uma coluna por critério com notas de 1 a 5.</>,
        <>Use <B>Editar</B> ou <B>Remover</B> ao lado de cada aluno para corrigir ou excluir.</>,
      ]} />
      <Tip>Ao importar, alunos com o mesmo nome não são duplicados: recebem as notas e o e-mail da planilha. Células vazias não apagam nada.</Tip>
    </>,
  },
  {
    id: 'criterios', icon: '📋', title: 'Critérios de avaliação', summary: 'Definir o que será avaliado (ex.: Anamnese, Exame Físico)',
    body: <>
      <Steps items={[
        <>Em <B>Configurações</B> → <B>Critérios</B>, veja a lista atual (o app já vem com 6 critérios de exemplo).</>,
        <>Toque em <B>+ Adicionar Critério</B> para criar um, com nome e descrição curta. Edite ou remova os que não usar.</>,
        <>Use <B>Importar critérios XLSX</B> e <B>Exportar critérios XLSX</B> para trazer ou levar a lista por planilha (colunas <B>Critério</B> e <B>Descrição</B>).</>,
      ]} />
    </>,
  },
  {
    id: 'avaliar', icon: '✍️', title: 'Avaliar um aluno', summary: 'Presença, notas de 1 a 5, observações e salvar',
    body: <>
      <Steps items={[
        <>Na aba <B>Avaliar</B>, toque em ☰ (ou <B>Selecionar aluno</B>), abra a turma, o grupo e toque no nome do aluno.</>,
        <><B>Presença:</B> escolha a data e toque em <B>Presente</B> ou <B>Ausente</B>. Tocar de novo no mesmo botão desfaz.</>,
        <>Para cada critério, toque na nota: <B>1</B> Insatisfatório · <B>2</B> Em desenvolvimento · <B>3</B> Competente · <B>4</B> Proficiente · <B>5</B> Excelente.</>,
        <>Escreva em <B>Observações e Feedback</B> e toque em <B>Salvar Avaliação</B>.</>,
        <>Deslize o dedo para o lado (ou use ‹ ›) para ir ao aluno anterior ou ao próximo do mesmo grupo. O rascunho não se perde.</>,
      ]} />
      <Tip>A média e as notas calculadas aparecem na própria ficha depois de salvar.</Tip>
    </>,
  },
  {
    id: 'notas', icon: '🧮', title: 'Notas calculadas', summary: 'Nota Formativa, Internato ou uma nota personalizada',
    body: <>
      <Steps items={[
        <>Em <B>Configurações</B> → <B>Notas</B>, crie <B>Nota Formativa</B> (5 campos), <B>Nota Formativa Internato</B> (7 campos) ou <B>+ Nota personalizada</B>.</>,
        <>Os critérios são distribuídos igualmente entre os campos. Toque nas etiquetas dos critérios para movê-los de campo, ou use <B>Redistribuir igualmente</B>.</>,
        <>Escolha a escala (0–5 ou 0–10). Nota do campo = média dos critérios avaliados; nota final = média dos campos.</>,
      ]} />
      <Tip>A nota calculada aparece na ficha, no relatório, no PDF, no e-mail e na planilha exportada. "Parcial" indica que ainda faltam critérios.</Tip>
    </>,
  },
  {
    id: 'relatorio', icon: '📊', title: 'Relatório, PDF e e-mail', summary: 'Ver resultados, frequência e enviar ao aluno',
    body: <>
      <Steps items={[
        <>Abra a aba <B>Relatório</B>. Em <B>Período da frequência</B>, escolha as datas <B>De</B> e <B>Até</B>.</>,
        <>Toque em uma turma e depois no grupo para ver cada aluno com notas, média e frequência (%).</>,
        <><B>Enviar e-mail</B> abre o app de e-mail já com destinatário, assunto e relatório no corpo (o aluno precisa ter e-mail cadastrado).</>,
        <><B>Compartilhar PDF</B> gera o relatório em PDF. No celular, abre o menu de compartilhar (Gmail, WhatsApp…); no computador, o PDF é baixado.</>,
      ]} />
    </>,
  },
  {
    id: 'atividades', icon: '✅', title: 'Atividades', summary: 'Acompanhar quais grupos já fizeram cada atividade',
    body: <>
      <Steps items={[
        <>Na aba <B>Atividades</B>, toque em <B>Nova atividade</B>, dê um nome e toque em <B>Adicionar</B>.</>,
        <>Toque no título da atividade para abrir a lista de grupos e marque os que já concluíram.</>,
        <>A barra de progresso mostra quantos grupos já concluíram.</>,
      ]} />
    </>,
  },
  {
    id: 'email', icon: '✉️', title: 'Modelo de e-mail', summary: 'Personalizar o texto enviado aos alunos',
    body: <>
      <Steps items={[
        <>Em <B>Configurações</B> → <B>E-mail</B>, edite o <B>Assunto</B> e a <B>Mensagem</B>.</>,
        <>Use os campos entre chaves, que são trocados pelos dados de cada aluno: {'{nome}'}, {'{primeiro_nome}'}, {'{turma}'}, {'{grupo}'}, {'{notas}'}, {'{media}'}, {'{notas_calculadas}'}, {'{frequencia}'}, {'{observacoes}'}, {'{professor}'}.</>,
        <>Toque em <B>Salvar modelo</B>.</>,
      ]} />
    </>,
  },
  {
    id: 'conta', icon: '🔐', title: 'Conta e cópia de segurança', summary: 'Senha, troca de professor e backup dos dados',
    body: <>
      <Steps items={[
        <>Em <B>Configurações</B> → <B>Conta</B>, use <B>Alterar senha</B> ou <B>Sair / trocar de professor</B>.</>,
        <>Para ter uma cópia dos dados, vá em <B>Configurações</B> → <B>Alunos</B> → <B>Exportar XLSX</B>. A planilha traz alunos, notas, observações e critérios e pode ser importada de volta, inclusive em outro aparelho.</>,
      ]} />
      <Tip>Limpar os dados do navegador apaga as avaliações deste aparelho. Exporte a planilha com frequência.</Tip>
    </>,
  },
]

export default function Tutoriais({ isMobile }: { isMobile: boolean }) {
  const [open, setOpen] = useState<string | null>('inicio')
  return (
    <div style={{ padding: isMobile ? '24px 14px 80px' : '40px 40px 80px' }}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: isMobile ? 24 : 30, color: NAVY, fontWeight: 400, marginBottom: 6 }}>Tutoriais</h2>
        <p style={{ fontSize: 13, color: MUTED, marginBottom: 22 }}>Como usar o MedEval, passo a passo. Toque em um tema para abrir.</p>
        <div style={{ display: 'grid', gap: 10 }}>
          {TOPICS.map(t => {
            const isOpen = open === t.id
            return (
              <section key={t.id} style={{ backgroundColor: '#FFFFFF', border: `1.5px solid ${isOpen ? NAVY : BORDER}`, borderRadius: 14, overflow: 'hidden' }}>
                <button onClick={() => setOpen(isOpen ? null : t.id)} aria-expanded={isOpen} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                  <span style={{ fontSize: 22, lineHeight: 1, flexShrink: 0 }} aria-hidden="true">{t.icon}</span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: 'block', fontSize: 15, fontWeight: 600, color: NAVY }}>{t.title}</span>
                    <span style={{ display: 'block', fontSize: 12, color: MUTED, marginTop: 2 }}>{t.summary}</span>
                  </span>
                  <span style={{ color: NAVY, fontSize: 16, transform: isOpen ? 'rotate(90deg)' : 'none', transition: 'transform .15s' }} aria-hidden="true">›</span>
                </button>
                {isOpen && (
                  <div style={{ padding: '2px 16px 12px', fontSize: 14, lineHeight: 1.55, color: TEXT }}>{t.body}</div>
                )}
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
