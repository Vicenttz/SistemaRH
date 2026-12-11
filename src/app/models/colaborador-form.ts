// Dados enviados ao editar um colaborador (PUT /usuarios/:id).
export interface ColaboradorAtualizacao {
  nome: string;
  email: string;
  dataNascimento: string | null;
  rg: string | null;
  cpf: string | null;
}
