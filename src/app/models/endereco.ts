// Campos conforme a Collection AgendaContatos (POST /usuarios/:id/enderecos).
export interface Endereco {
  id: number;
  rua?: string | null;
  numero?: string | null;
  complemento?: string | null;
  bairro?: string | null;
  cidade?: string | null;
  estado?: string | null;
  cep?: string | null;
}

// Endereço acompanhado do colaborador a quem pertence (usado na tabela)
export interface EnderecoDoColaborador extends Endereco {
  colaboradorId: number;
  colaboradorNome: string;
}
