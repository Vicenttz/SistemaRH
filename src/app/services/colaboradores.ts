import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CadastroRequest } from '../models/cadastro-request';
import { Colaborador } from '../models/colaborador';
import { ColaboradorAtualizacao } from '../models/colaborador-form';

@Injectable({ providedIn: 'root' })
export class ColaboradoresService {
  private readonly http = inject(HttpClient);

  listar(): Observable<Colaborador[]> {
    return this.http.get<Colaborador[]>(`${environment.apiUrl}/usuarios`);
  }

  // GET /usuarios/:id
  obter(id: number): Observable<Colaborador> {
    return this.http.get<Colaborador>(`${environment.apiUrl}/usuarios/${id}`);
  }

  // POST /auth/register (body: { nome, email, senha })
  cadastrar(dados: CadastroRequest): Observable<unknown> {
    return this.http.post(`${environment.apiUrl}/auth/register`, dados);
  }

  // PUT /usuarios/:id (body: { nome, email, dataNascimento, rg, cpf })
  atualizar(id: number, dados: ColaboradorAtualizacao): Observable<unknown> {
    return this.http.put(`${environment.apiUrl}/usuarios/${id}`, dados);
  }

  // Exercício 1: DELETE /usuarios/:id (passa pelo mesmo HttpClient e pelo interceptor)
  excluir(id: number): Observable<unknown> {
    return this.http.delete(`${environment.apiUrl}/usuarios/${id}`);
  }
}
