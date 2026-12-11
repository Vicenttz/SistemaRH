import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from './app.routes';

describe('rotas', () => {
  let router: Router;

  beforeEach(() => {
    sessionStorage.clear();
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
    router = TestBed.inject(Router);
  });

  afterEach(() => localStorage.clear());

  it.each(['', '/inexistente', '/lista-funcionarios', '/formulario-funcionarios', '/enderecos', '/contatos', '/funcionarios'])(
    'deslogado, %s termina em /login',
    async (url) => {
      await router.navigateByUrl(url);
      expect(router.url).toBe('/login');
    },
  );

  it('/cadastro é público', async () => {
    await router.navigateByUrl('/cadastro');
    expect(router.url).toBe('/cadastro');
  });

  it('logado, abre as telas internas e os caminhos antigos redirecionam', async () => {
    localStorage.setItem('sistemarh_token', 'abc');
    await router.navigateByUrl('/lista-funcionarios');
    expect(router.url).toBe('/lista-funcionarios');
    await router.navigateByUrl('/formulario-funcionarios');
    expect(router.url).toBe('/formulario-funcionarios');
    await router.navigateByUrl('/funcionarios');
    expect(router.url).toBe('/lista-funcionarios');
    await router.navigateByUrl('/funcionarios/novo');
    expect(router.url).toBe('/formulario-funcionarios');
  });
});
