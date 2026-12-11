import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Contato, NovoContato } from '../models/contato';

@Injectable({ providedIn: 'root' })
export class ContatosService {
  private readonly http = inject(HttpClient);

  // GET /usuarios/:id/contatos
  listar(usuarioId: number): Observable<Contato[]> {
    return this.http.get<Contato[]>(`${environment.apiUrl}/usuarios/${usuarioId}/contatos`);
  }

  // POST /usuarios/:id/contatos  (body: { numeroTelefone })
  criar(usuarioId: number, dados: NovoContato): Observable<Contato> {
    return this.http.post<Contato>(`${environment.apiUrl}/usuarios/${usuarioId}/contatos`, dados);
  }
}
