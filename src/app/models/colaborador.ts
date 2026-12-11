import { Contato } from './contato';
import { Endereco } from './endereco';

export interface Colaborador {
  id: number;
  nome: string;
  email: string;
  dataNascimento: string | null;
  rg: string | null;
  cpf: string | null;
  createdAt: string;
  updatedAt: string;
  enderecos: Endereco[];
  contatos: Contato[];
}
