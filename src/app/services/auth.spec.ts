import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AuthService } from './auth';

const CHAVE = 'sistemarh_token';

function limparArmazenamento() {
  sessionStorage.clear();
  localStorage.clear();
  document.cookie = `${CHAVE}=; path=/; max-age=0`;
}

describe('AuthService', () => {
  beforeEach(() => {
    limparArmazenamento();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  afterEach(limparArmazenamento);

  it('começa deslogado quando não há token guardado', () => {
    const auth = TestBed.inject(AuthService);
    expect(auth.token()).toBeNull();
    expect(auth.estaLogado()).toBe(false);
  });

  it('recupera o token guardado ao ser criado (F5)', () => {
    localStorage.setItem(CHAVE, 'abc');
    const auth = TestBed.inject(AuthService);
    expect(auth.token()).toBe('abc');
    expect(auth.estaLogado()).toBe(true);
  });

  it('login envia POST /auth/login e guarda o token nos três lugares', () => {
    const auth = TestBed.inject(AuthService);
    const http = TestBed.inject(HttpTestingController);

    auth.login({ email: 'a@a.com', senha: '1' }).subscribe();
    const req = http.expectOne((r) => r.method === 'POST' && r.url.endsWith('/auth/login'));
    expect(req.request.body).toEqual({ email: 'a@a.com', senha: '1' });
    req.flush({ token: 'tok123' });

    expect(auth.token()).toBe('tok123');
    expect(auth.estaLogado()).toBe(true);
    expect(sessionStorage.getItem(CHAVE)).toBe('tok123');
    expect(localStorage.getItem(CHAVE)).toBe('tok123');
    expect(document.cookie).toContain(`${CHAVE}=tok123`);
  });

  it('logout limpa memória, storages e cookie e vai para /login', () => {
    sessionStorage.setItem(CHAVE, 'x');
    localStorage.setItem(CHAVE, 'x');
    const auth = TestBed.inject(AuthService);
    const navegar = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);

    auth.logout();

    expect(auth.token()).toBeNull();
    expect(sessionStorage.getItem(CHAVE)).toBeNull();
    expect(localStorage.getItem(CHAVE)).toBeNull();
    expect(document.cookie).not.toContain(CHAVE);
    expect(navegar).toHaveBeenCalledWith(['/login']);
  });
});
