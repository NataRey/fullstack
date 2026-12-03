import { TestBed } from '@angular/core/testing';
import { CanActivateFn, Router } from '@angular/router';
import { authGuard } from './auth-guard';
import { vi } from 'vitest';

describe('authGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => authGuard(...guardParameters));

  const routerMock = {
    navigate: vi.fn(),
  };

  beforeEach(() => {
    localStorage.clear();
    routerMock.navigate.mockClear();

    TestBed.configureTestingModule({
      providers:[
        {provide: Router, useValue: routerMock}
      ],
    });
  });

  afterEach(()=>{
    localStorage.clear();
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });

  it('deberia permitir el acceso (true) si exite un token en localStorage', ()=>{
    localStorage.setItem('token', 'token-valido-123');

    const resultado = executeGuard({} as any, {} as any);
    expect(resultado).toBe(true);
    expect(routerMock.navigate).not.toHaveBeenCalled();
  });

  it('deberia bloquear el acceso (false) redirigir al login', ()=>{
    const resultado = executeGuard({} as any, {} as any);
    expect(resultado).toBe(false);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/login']);
  });
});
