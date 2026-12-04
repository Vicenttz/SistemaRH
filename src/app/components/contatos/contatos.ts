import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ContatoDoColaborador } from '../../models/contato';
import { ContatosService } from '../../services/contatos';

@Component({
  imports: [RouterLink],
  selector: 'app-contatos',
  templateUrl: './contatos.html',
  styleUrl: './contatos.css',
})
export class Contatos implements OnInit {
  private readonly contatosService = inject(ContatosService);
  private readonly route = inject(ActivatedRoute);

  protected readonly contatos = signal<ContatoDoColaborador[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal('');

  // /contatos?colaborador=97 mostra só os contatos do colaborador 97
  private readonly colaboradorId = toSignal(
    this.route.queryParamMap.pipe(map((p) => Number(p.get('colaborador')) || null)),
    { initialValue: null },
  );

  protected readonly visiveis = computed(() => {
    const id = this.colaboradorId();
    return id === null ? this.contatos() : this.contatos().filter((c) => c.colaboradorId === id);
  });
  protected readonly filtrando = computed(() => this.colaboradorId() !== null);

  ngOnInit(): void {
    this.contatosService.listar().subscribe({
      next: (lista) => {
        this.contatos.set(lista);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar os contatos.');
        this.carregando.set(false);
      },
    });
  }
}
