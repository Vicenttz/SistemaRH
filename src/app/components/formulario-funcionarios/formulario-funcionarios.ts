import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ColaboradoresService } from '../../services/colaboradores';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-formulario-funcionarios',
  styleUrl: './formulario-funcionarios.css',
  templateUrl: './formulario-funcionarios.html',
})
export class FormularioFuncionarios {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly colaboradores = inject(ColaboradoresService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  // Com ?colaborador=ID o formulário edita; sem o parâmetro, cadastra.
  protected readonly colaboradorId = signal<number | null>(null);
  protected readonly carregando = signal(false);
  protected readonly salvando = signal(false);
  protected readonly erro = signal('');

  protected readonly form = this.fb.group({
    nome: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    senha: ['', Validators.required], // só no cadastro
    dataNascimento: [''],
    rg: [''],
    cpf: [''],
  });

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed(inject(DestroyRef))).subscribe((params) => {
      const id = Number(params.get('colaborador')) || null;
      this.colaboradorId.set(id);
      this.erro.set('');
      this.form.reset();

      // Na edição a senha não é alterada aqui, então deixa de ser obrigatória
      const senha = this.form.controls.senha;
      if (id === null) {
        senha.addValidators(Validators.required);
        senha.enable();
      } else {
        senha.removeValidators(Validators.required);
        senha.disable();
        this.carregar(id);
      }
      senha.updateValueAndValidity();
    });
  }

  private carregar(id: number): void {
    this.carregando.set(true);
    this.colaboradores.obter(id).subscribe({
      next: (c) => {
        this.form.patchValue({
          nome: c.nome,
          email: c.email,
          // input type="date" aceita só yyyy-MM-dd; a API devolve data ISO completa
          dataNascimento: c.dataNascimento ? c.dataNascimento.slice(0, 10) : '',
          rg: c.rg ?? '',
          cpf: c.cpf ?? '',
        });
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar o colaborador.');
        this.carregando.set(false);
      },
    });
  }

  protected salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.salvando.set(true);
    this.erro.set('');

    const v = this.form.getRawValue();
    const id = this.colaboradorId();

    const requisicao =
      id === null
        ? this.colaboradores.cadastrar({ nome: v.nome.trim(), email: v.email, senha: v.senha })
        : this.colaboradores.atualizar(id, {
            nome: v.nome.trim(),
            email: v.email,
            dataNascimento: v.dataNascimento || null,
            rg: v.rg.trim() || null,
            cpf: v.cpf.trim() || null,
          });

    requisicao.subscribe({
      next: () => this.router.navigate(['/lista-funcionarios']),
      error: () => {
        this.erro.set(
          id === null
            ? 'Não foi possível cadastrar o colaborador. Verifique os dados e tente novamente.'
            : 'Não foi possível salvar as alterações. Tente novamente.',
        );
        this.salvando.set(false);
      },
    });
  }
}
