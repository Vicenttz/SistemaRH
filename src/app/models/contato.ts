// ATENÇÃO: o JSON de exemplo traz "contatos": [] (vazio), então os campos abaixo são
// suposições. Confira um colaborador com contatos na Collection do Postman e ajuste.
export interface Contato {
  id: number;
  tipo?: string | null;
  valor?: string | null;
  telefone?: string | null;
  email?: string | null;
}

// Contato acompanhado do colaborador a quem pertence (usado na tabela)
export interface ContatoDoColaborador extends Contato {
  colaboradorId: number;
  colaboradorNome: string;
}
