// ATENÇÃO: o JSON de exemplo traz "enderecos": [] (vazio), então os campos abaixo são
// suposições. Confira um colaborador com endereços na Collection do Postman e ajuste.
export interface Endereco {
  id: number;
  logradouro?: string | null;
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
