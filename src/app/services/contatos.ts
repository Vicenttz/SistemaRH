import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ContatoDoColaborador } from '../models/contato';
import { ColaboradoresService } from './colaboradores';

@Injectable({ providedIn: 'root' })
export class ContatosService {
  private readonly colaboradores = inject(ColaboradoresService);

  // Cada colaborador devolvido por GET /usuarios já traz a lista "contatos".
  listar(): Observable<ContatoDoColaborador[]> {
    return this.colaboradores.listar().pipe(
      map((lista) =>
        lista.flatMap((c) =>
          (c.contatos ?? []).map((t) => ({ ...t, colaboradorId: c.id, colaboradorNome: c.nome })),
        ),
      ),
    );
  }
}
