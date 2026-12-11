import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ListaFuncionarios } from './lista-funcionarios';

describe('ListaFuncionarios', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaFuncionarios],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  const colaborador = {
    id: 97, nome: 'adssenac', email: 'adssenac@senac.com', dataNascimento: null,
    rg: null, cpf: null, createdAt: '', updatedAt: '', enderecos: [], contatos: [],
  };

  it('mostra a tabela com a resposta da API', async () => {
    const fixture = TestBed.createComponent(ListaFuncionarios);
    await fixture.whenStable();
    http.expectOne((r) => r.url.endsWith('/usuarios')).flush([colaborador]);
    await fixture.whenStable();
    const texto = (fixture.nativeElement as HTMLElement).textContent;
    expect(texto).toContain('adssenac@senac.com');
    expect(texto).toContain('—');
  });

  it('mostra mensagem quando a lista vem vazia', async () => {
    const fixture = TestBed.createComponent(ListaFuncionarios);
    await fixture.whenStable();
    http.expectOne((r) => r.url.endsWith('/usuarios')).flush([]);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Nenhum colaborador encontrado.');
  });

  it('mostra erro quando a API falha', async () => {
    const fixture = TestBed.createComponent(ListaFuncionarios);
    await fixture.whenStable();
    http.expectOne((r) => r.url.endsWith('/usuarios')).flush('erro', { status: 401, statusText: 'Unauthorized' });
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Não foi possível carregar os colaboradores.');
  });

  it('exclui o colaborador e atualiza a tabela', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const fixture = TestBed.createComponent(ListaFuncionarios);
    await fixture.whenStable();
    http.expectOne((r) => r.method === 'GET').flush([colaborador]);
    await fixture.whenStable();
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('button[aria-label="Excluir"]')!.click();
    http.expectOne((r) => r.method === 'DELETE' && r.url.endsWith('/usuarios/97')).flush(null);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Nenhum colaborador encontrado.');
  });
});
