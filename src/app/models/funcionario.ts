// ATENÇÃO: campos assumidos. Confira o formato real da resposta na Collection do Postman
// (Moodle) e ajuste esta interface.
export interface Funcionario {
  id: number;
  nome: string;
  email?: string;
  cargo?: string;
  departamento?: string;
}
