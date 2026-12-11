import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { Contatos } from './contatos';

describe('Contatos', () => {
  let http: HttpTestingController;

  function montar(colaborador: string | null) {
    TestBed.configureTestingModule({
      imports: [Contatos],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: { queryParamMap: of(convertToParamMap(colaborador ? { colaborador } : {})) },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    return TestBed.createComponent(Contatos);
  }

  const texto = (f: { nativeElement: unknown }) => (f.nativeElement as HTMLElement).textContent;

  it('sem colaborador, orienta a escolher na lista e não chama a API', async () => {
    const fixture = montar(null);
    await fixture.whenStable();
    http.expectNone(() => true);
    expect(texto(fixture)).toContain('Nenhum colaborador selecionado');
  });

  it('busca os contatos do colaborador selecionado', async () => {
    const fixture = montar('5');
    await fixture.whenStable();
    http.expectOne((r) => r.method === 'GET' && r.url.endsWith('/usuarios/5')).flush({ id: 5, nome: 'Ana' });
    http
      .expectOne((r) => r.method === 'GET' && r.url.endsWith('/usuarios/5/contatos'))
      .flush([{ id: 1, numeroTelefone: '+55 11 99999-0000' }]);
    await fixture.whenStable();
    expect(texto(fixture)).toContain('+55 11 99999-0000');
    expect(texto(fixture)).toContain('Ana');
  });

  it('cadastra o contato vinculado ao colaborador e atualiza a lista', async () => {
    const fixture = montar('5');
    await fixture.whenStable();
    http.expectOne((r) => r.url.endsWith('/usuarios/5')).flush({ id: 5, nome: 'Ana' });
    http.expectOne((r) => r.url.endsWith('/usuarios/5/contatos')).flush([]);
    await fixture.whenStable();
    expect(texto(fixture)).toContain('Nenhum contato encontrado.');

    const el = fixture.nativeElement as HTMLElement;
    const input = el.querySelector<HTMLInputElement>('#numeroTelefone')!;
    input.value = '21 98888-7777';
    input.dispatchEvent(new Event('input'));
    el.querySelector('form')!.dispatchEvent(new Event('submit'));

    const post = http.expectOne((r) => r.method === 'POST' && r.url.endsWith('/usuarios/5/contatos'));
    expect(post.request.body).toEqual({ numeroTelefone: '21 98888-7777' });
    post.flush({ id: 9, numeroTelefone: '21 98888-7777' });

    // depois da confirmação, a lista é consultada de novo
    http
      .expectOne((r) => r.method === 'GET' && r.url.endsWith('/usuarios/5/contatos'))
      .flush([{ id: 9, numeroTelefone: '21 98888-7777' }]);
    await fixture.whenStable();
    expect(texto(fixture)).toContain('21 98888-7777');
  });

  it('não envia com o campo vazio', async () => {
    const fixture = montar('5');
    await fixture.whenStable();
    http.expectOne((r) => r.url.endsWith('/usuarios/5')).flush({ id: 5, nome: 'Ana' });
    http.expectOne((r) => r.url.endsWith('/usuarios/5/contatos')).flush([]);
    (fixture.nativeElement as HTMLElement).querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    http.expectNone((r) => r.method === 'POST');
    expect(texto(fixture)).toContain('Informe o número de telefone.');
  });

  it('mostra erro quando a API falha ao listar', async () => {
    const fixture = montar('5');
    await fixture.whenStable();
    http.expectOne((r) => r.url.endsWith('/usuarios/5')).flush({ id: 5, nome: 'Ana' });
    http.expectOne((r) => r.url.endsWith('/usuarios/5/contatos')).flush('x', { status: 401, statusText: 'Unauthorized' });
    await fixture.whenStable();
    expect(texto(fixture)).toContain('Não foi possível carregar os contatos.');
  });
});
