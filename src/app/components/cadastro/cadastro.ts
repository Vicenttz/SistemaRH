import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ColaboradoresService } from '../../services/colaboradores';

function senhasIguais(grupo: AbstractControl): ValidationErrors | null {
  return grupo.get('senha')?.value === grupo.get('confirmarSenha')?.value
    ? null
    : { senhasDiferentes: true };
}

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-cadastro',
  styleUrl: './cadastro.css',
  templateUrl: './cadastro.html',
})
export class Cadastro {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly colaboradores = inject(ColaboradoresService);
  private readonly router = inject(Router);

  protected readonly carregando = signal(false);
  protected readonly erro = signal('');

  protected readonly form = this.fb.group(
    {
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', Validators.required],
      confirmarSenha: ['', Validators.required],
    },
    { validators: senhasIguais },
  );

  protected cadastrar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.carregando.set(true);
    this.erro.set('');

    const { nome, email, senha } = this.form.getRawValue();
    this.colaboradores.cadastrar({ nome, email, senha }).subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => {
        this.erro.set('Não foi possível criar a conta. Verifique os dados e tente novamente.');
        this.carregando.set(false);
      },
    });
  }
}
