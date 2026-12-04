import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Cadastro } from './cadastro';

describe('Cadastro', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cadastro],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  function preencher(el: HTMLElement, valores: Record<string, string>) {
    for (const [id, valor] of Object.entries(valores)) {
      const input = el.querySelector<HTMLInputElement>('#' + id)!;
      input.value = valor;
      input.dispatchEvent(new Event('input'));
    }
  }

  it('não envia quando as senhas são diferentes', async () => {
    const fixture = TestBed.createComponent(Cadastro);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    preencher(el, { nome: 'Ana', email: 'ana@teste.com', senha: '123', 'confirmar-senha': '456' });
    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    http.expectNone((r) => r.method === 'POST');
    expect(el.textContent).toContain('As senhas não conferem.');
  });

  it('envia POST /auth/register e vai para o login', async () => {
    const fixture = TestBed.createComponent(Cadastro);
    const navegar = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    preencher(el, { nome: 'Ana', email: 'ana@teste.com', senha: '123', 'confirmar-senha': '123' });
    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    const req = http.expectOne((r) => r.method === 'POST' && r.url.endsWith('/auth/register'));
    expect(req.request.body).toEqual({ nome: 'Ana', email: 'ana@teste.com', senha: '123' });
    req.flush({});
    expect(navegar).toHaveBeenCalledWith(['/login']);
  });
});
