import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { EnderecoDoColaborador } from '../models/endereco';
import { ColaboradoresService } from './colaboradores';

@Injectable({ providedIn: 'root' })
export class EnderecosService {
  private readonly colaboradores = inject(ColaboradoresService);

  // Cada colaborador devolvido por GET /usuarios já traz a lista "enderecos".
  // Aqui juntamos todas em uma só, guardando de quem é cada endereço.
  listar(): Observable<EnderecoDoColaborador[]> {
    return this.colaboradores.listar().pipe(
      map((lista) =>
        lista.flatMap((c) =>
          (c.enderecos ?? []).map((e) => ({ ...e, colaboradorId: c.id, colaboradorNome: c.nome })),
        ),
      ),
    );
  }
}
