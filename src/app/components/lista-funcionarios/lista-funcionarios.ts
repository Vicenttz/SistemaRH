import { Component, inject, OnInit, signal } from '@angular/core';
import { Funcionario } from '../../models/funcionario';
import { FuncionarioService } from '../../services/funcionario';

@Component({
  imports: [],
  selector: 'app-lista-funcionarios',
  styleUrl: './lista-funcionarios.css',
  templateUrl: './lista-funcionarios.html',
})
export class ListaFuncionarios implements OnInit {
  private readonly funcionarioService = inject(FuncionarioService);

  protected readonly funcionarios = signal<Funcionario[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal<string | null>(null);

  ngOnInit(): void {
    this.funcionarioService.listar().subscribe({
      next: (lista) => {
        this.funcionarios.set(lista);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar os funcionários.');
        this.carregando.set(false);
      },
    });
  }
}
