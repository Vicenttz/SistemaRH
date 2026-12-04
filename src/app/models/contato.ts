// Formato conforme a Collection AgendaContatos (POST/GET /usuarios/:id/contatos).
export interface Contato {
  id: number;
  numeroTelefone: string;
  usuarioId?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface NovoContato {
  numeroTelefone: string;
}
