import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { FormularioFuncionarios } from './formulario-funcionarios';

describe('FormularioFuncionarios', () => {
  let http: HttpTestingController;
  let navegar: ReturnType<typeof vi.spyOn>;

  function montar(colaborador: string | null) {
    TestBed.configureTestingModule({
      imports: [FormularioFuncionarios],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: { queryParamMap: of(convertToParamMap(colaborador ? { colaborador } : {})) },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    navegar = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    return TestBed.createComponent(FormularioFuncionarios);
  }

  function preencher(el: HTMLElement, valores: Record<string, string>) {
    for (const [id, valor] of Object.entries(valores)) {
      const input = el.querySelector<HTMLInputElement>('#' + id)!;
      input.value = valor;
      input.dispatchEvent(new Event('input'));
    }
  }

  const enviar = (el: HTMLElement) => el.querySelector('form')!.dispatchEvent(new Event('submit'));

  it('cadastra: POST /auth/register e volta para a lista', async () => {
    const fixture = montar(null);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Novo colaborador');

    preencher(el, { nome: 'Ana', email: 'ana@teste.com', senha: '123' });
    enviar(el);

    const req = http.expectOne((r) => r.method === 'POST' && r.url.endsWith('/auth/register'));
    expect(req.request.body).toEqual({ nome: 'Ana', email: 'ana@teste.com', senha: '123' });
    req.flush({});
    expect(navegar).toHaveBeenCalledWith(['/lista-funcionarios']);
  });

  it('não envia com campos obrigatórios vazios', async () => {
    const fixture = montar(null);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    enviar(el);
    await fixture.whenStable();
    http.expectNone(() => true);
    expect(el.textContent).toContain('Informe o nome.');
  });

  it('edita: carrega GET /usuarios/:id e salva com PUT sem exigir senha', async () => {
    const fixture = montar('5');
    await fixture.whenStable();
    http.expectOne((r) => r.method === 'GET' && r.url.endsWith('/usuarios/5')).flush({
      id: 5, nome: 'Ana', email: 'ana@teste.com', dataNascimento: '1990-03-02T00:00:00.000Z',
      rg: null, cpf: '123', createdAt: '', updatedAt: '', enderecos: [], contatos: [],
    });
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Editar colaborador');
    expect(el.querySelector('#senha')).toBeNull();
    expect(el.querySelector<HTMLInputElement>('#nome')!.value).toBe('Ana');
    expect(el.querySelector<HTMLInputElement>('#dataNascimento')!.value).toBe('1990-03-02');

    preencher(el, { nome: 'Ana Maria', rg: '99' });
    enviar(el);

    const put = http.expectOne((r) => r.method === 'PUT' && r.url.endsWith('/usuarios/5'));
    expect(put.request.body).toEqual({
      nome: 'Ana Maria', email: 'ana@teste.com', dataNascimento: '1990-03-02', rg: '99', cpf: '123',
    });
    put.flush({});
    expect(navegar).toHaveBeenCalledWith(['/lista-funcionarios']);
  });

  it('mostra erro quando a API falha ao salvar', async () => {
    const fixture = montar(null);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    preencher(el, { nome: 'Ana', email: 'ana@teste.com', senha: '123' });
    enviar(el);
    http.expectOne((r) => r.url.endsWith('/auth/register')).flush('x', { status: 400, statusText: 'Bad Request' });
    await fixture.whenStable();
    expect(el.textContent).toContain('Não foi possível cadastrar o colaborador.');
    expect(navegar).not.toHaveBeenCalled();
  });
});
