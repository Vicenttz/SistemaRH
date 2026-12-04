import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CadastroRequest } from '../models/cadastro-request';
import { Colaborador } from '../models/colaborador';

@Injectable({ providedIn: 'root' })
export class ColaboradoresService {
  private readonly http = inject(HttpClient);

  listar(): Observable<Colaborador[]> {
    return this.http.get<Colaborador[]>(`${environment.apiUrl}/usuarios`);
  }

  // ATENÇÃO: rota assumida (POST /usuarios). Confira na Collection do Postman.
  cadastrar(dados: CadastroRequest): Observable<unknown> {
    return this.http.post(`${environment.apiUrl}/usuarios`, dados);
  }

  // Exercício 1: DELETE /usuarios/:id (passa pelo mesmo HttpClient e pelo interceptor)
  excluir(id: number): Observable<unknown> {
    return this.http.delete(`${environment.apiUrl}/usuarios/${id}`);
  }
}
