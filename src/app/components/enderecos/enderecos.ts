import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { EnderecoDoColaborador } from '../../models/endereco';
import { EnderecosService } from '../../services/enderecos';

@Component({
  imports: [RouterLink],
  selector: 'app-enderecos',
  templateUrl: './enderecos.html',
  styleUrl: './enderecos.css',
})
export class Enderecos implements OnInit {
  private readonly enderecosService = inject(EnderecosService);
  private readonly route = inject(ActivatedRoute);

  protected readonly enderecos = signal<EnderecoDoColaborador[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal('');

  // /enderecos?colaborador=97 mostra só os endereços do colaborador 97
  private readonly colaboradorId = toSignal(
    this.route.queryParamMap.pipe(map((p) => Number(p.get('colaborador')) || null)),
    { initialValue: null },
  );

  protected readonly visiveis = computed(() => {
    const id = this.colaboradorId();
    return id === null ? this.enderecos() : this.enderecos().filter((e) => e.colaboradorId === id);
  });
  protected readonly filtrando = computed(() => this.colaboradorId() !== null);

  ngOnInit(): void {
    this.enderecosService.listar().subscribe({
      next: (lista) => {
        this.enderecos.set(lista);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar os endereços.');
        this.carregando.set(false);
      },
    });
  }
}
