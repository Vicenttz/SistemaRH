import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Contato } from '../../models/contato';
import { ColaboradoresService } from '../../services/colaboradores';
import { ContatosService } from '../../services/contatos';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-contatos',
  templateUrl: './contatos.html',
  styleUrl: './contatos.css',
})
export class Contatos {
  private readonly contatosService = inject(ContatosService);
  private readonly colaboradoresService = inject(ColaboradoresService);
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly route = inject(ActivatedRoute);

  // Identificador do colaborador, vindo de /contatos?colaborador=ID
  protected readonly colaboradorId = signal<number | null>(null);
  protected readonly colaboradorNome = signal('');

  protected readonly contatos = signal<Contato[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal('');

  protected readonly salvando = signal(false);
  protected readonly erroCadastro = signal('');

  protected readonly form = this.fb.group({
    numeroTelefone: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed(inject(DestroyRef))).subscribe((params) => {
      const id = Number(params.get('colaborador')) || null;
      this.colaboradorId.set(id);
      this.contatos.set([]);
      this.colaboradorNome.set('');
      this.erro.set('');
      this.erroCadastro.set('');
      this.form.reset();

      if (id === null) {
        this.carregando.set(false);
        return;
      }
      this.carregar(id);
      this.colaboradoresService.obter(id).subscribe({
        next: (c) => this.colaboradorNome.set(c.nome),
        error: () => this.colaboradorNome.set(''),
      });
    });
  }

  private carregar(id: number): void {
    this.carregando.set(true);
    this.contatosService.listar(id).subscribe({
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

  protected cadastrar(): void {
    const id = this.colaboradorId();
    if (id === null) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.salvando.set(true);
    this.erroCadastro.set('');

    const numeroTelefone = this.form.controls.numeroTelefone.value.trim();
    this.contatosService.criar(id, { numeroTelefone }).subscribe({
      next: () => {
        // Após a confirmação da API, limpa o formulário e atualiza a lista
        this.form.reset();
        this.salvando.set(false);
        this.carregar(id);
      },
      error: () => {
        this.erroCadastro.set('Não foi possível cadastrar o contato. Tente novamente.');
        this.salvando.set(false);
      },
    });
  }
}
