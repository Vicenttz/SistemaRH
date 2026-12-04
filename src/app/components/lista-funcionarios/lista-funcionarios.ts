import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Colaborador } from '../../models/colaborador';
import { ColaboradoresService } from '../../services/colaboradores';

@Component({
  imports: [RouterLink],
  selector: 'app-lista-funcionarios',
  templateUrl: './lista-funcionarios.html',
  styleUrl: './lista-funcionarios.css',
})
export class ListaFuncionarios implements OnInit {
  private readonly colaboradoresService = inject(ColaboradoresService);

  protected readonly colaboradores = signal<Colaborador[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal('');
  protected readonly erroExclusao = signal('');

  ngOnInit(): void {
    this.colaboradoresService.listar().subscribe({
      next: (lista) => {
        this.colaboradores.set(lista);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar os colaboradores.');
        this.carregando.set(false);
      },
    });
  }

  protected excluir(colaborador: Colaborador): void {
    if (!confirm(`Excluir o colaborador "${colaborador.nome}"?`)) return;

    this.erroExclusao.set('');
    this.colaboradoresService.excluir(colaborador.id).subscribe({
      next: () =>
        this.colaboradores.update((lista) => lista.filter((c) => c.id !== colaborador.id)),
      error: () =>
        this.erroExclusao.set(`Não foi possível excluir "${colaborador.nome}". O registro foi mantido.`),
    });
  }
}
