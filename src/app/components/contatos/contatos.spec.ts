import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Contatos } from './contatos';

describe('Contatos', () => {
  let http: HttpTestingController;

  const base = { dataNascimento: null, rg: null, cpf: null, createdAt: '', updatedAt: '', enderecos: [], contatos: [] };
  const usuarios = [
    { ...base, id: 97, nome: 'adssenac', email: 'a@a.com', contatos: [{ id: 1, tipo: "celular", valor: "21 99999-0000" }] },
    { ...base, id: 98, nome: 'outro', email: 'b@b.com' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contatos],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  it('lista os itens vindos de GET /usuarios', async () => {
    const fixture = TestBed.createComponent(Contatos);
    await fixture.whenStable();
    http.expectOne((r) => r.url.endsWith('/usuarios')).flush(usuarios);
    await fixture.whenStable();
    const texto = (fixture.nativeElement as HTMLElement).textContent;
    expect(texto).toContain('21 99999-0000');
    expect(texto).toContain('adssenac');
  });

  it('mostra mensagem quando não há itens', async () => {
    const fixture = TestBed.createComponent(Contatos);
    await fixture.whenStable();
    http.expectOne((r) => r.url.endsWith('/usuarios')).flush([]);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Nenhum contato encontrado.');
  });

  it('mostra erro quando a API falha', async () => {
    const fixture = TestBed.createComponent(Contatos);
    await fixture.whenStable();
    http.expectOne((r) => r.url.endsWith('/usuarios')).flush('x', { status: 401, statusText: 'Unauthorized' });
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Não foi possível carregar os contatos.');
  });
});
